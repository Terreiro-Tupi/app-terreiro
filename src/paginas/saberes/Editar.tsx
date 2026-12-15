import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { JSONContent } from '@tiptap/react'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import type { Json } from '@/lib/database.types'
import { usePerfil } from '@/lib/sessao'
import { camposPorCategoria, nomeDoNivel, useCategorias, useConteudo } from '@/lib/saberes'
import { traduzirErroDados } from '@/lib/erros'
import { EditorTexto } from '@/componentes/Editor'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Valores = {
  categoria: string // slug; vazio enquanto a pessoa não escolhe
  titulo: string
  resumo: string
  nivel: number | null // null enquanto a pessoa não escolhe
  publicar: boolean
  campos: Record<string, string>
  corpo: JSONContent | null
  corpo_texto: string
}

const PUBLICO = [' para todos, inclusive visitantes', ' para os filhos', ' para a hierarquia']

const estiloSelect = 'h-8 rounded-lg border border-input bg-transparent px-2 text-sm'

export default function Editar() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const existente = useConteudo(id, true)

  if (id) {
    if (existente.isError)
      return (
        <div className="p-4">
          <ErroAoBuscar tentarDeNovo={() => existente.refetch()} />
        </div>
      )
    // Espera a versão atual do banco: editar em cima de uma cópia antiga apagaria a mudança de outra pessoa.
    if (!existente.isFetchedAfterMount) return <Carregando />
    if (!existente.data) return <p className="p-6">Item não encontrado.</p>
  }

  const c = existente.data
  const inicial: Valores = {
    categoria: c?.categoria?.slug ?? params.get('categoria') ?? '',
    titulo: c?.titulo ?? '',
    resumo: c?.resumo ?? '',
    nivel: c?.nivel ?? null,
    publicar: c?.status === 'publicado',
    campos: (c?.campos ?? {}) as Record<string, string>,
    corpo: (c?.corpo ?? null) as JSONContent | null,
    corpo_texto: c?.corpo_texto ?? '',
  }
  return <Formulario key={id ?? 'novo'} id={id} inicial={inicial} />
}

function Formulario({ id, inicial }: { id?: string; inicial: Valores }) {
  const navegar = useNavigate()
  const qc = useQueryClient()
  const { data: perfil } = usePerfil()
  const ehAdmin = !!perfil?.cargo?.eh_admin
  const nivelMaximo = perfil?.cargo?.nivel ?? 1
  const categorias = useCategorias()

  const [v, setV] = useState(inicial)
  const [alterado, setAlterado] = useState(false)
  function mudar(parte: Partial<Valores>) {
    setV((atual) => ({ ...atual, ...parte }))
    setAlterado(true)
  }

  // Fechar ou recarregar a aba com mudanças: o navegador pergunta antes.
  useEffect(() => {
    if (!alterado) return
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', avisar)
    return () => window.removeEventListener('beforeunload', avisar)
  }, [alterado])

  const categoria = categorias.data?.find((c) => c.slug === v.categoria)
  const campos = camposPorCategoria[v.categoria] ?? []

  const salvar = useMutation({
    mutationFn: async () => {
      const dados = {
        categoria_id: categoria!.id,
        titulo: v.titulo.trim(),
        resumo: v.resumo.trim() || null,
        nivel: v.nivel!,
        // Só a ficha da categoria escolhida: ao trocar de categoria, os campos da anterior não ficam escondidos no banco.
        campos: Object.fromEntries(
          campos.map((f) => [f.chave, (v.campos[f.chave] ?? '').trim()]).filter(([, valor]) => valor),
        ) as NonNullable<Json>,
        corpo: (v.corpo_texto.trim() ? v.corpo : null) as Json,
        corpo_texto: v.corpo_texto.trim() || null,
        status: ehAdmin && v.publicar ? 'publicado' : 'rascunho',
      }
      const { data, error } = id
        ? await supabase.from('conteudos').update(dados).eq('id', id).select('id').single()
        : await supabase.from('conteudos').insert(dados).select('id').single()
      if (error) throw error
      return data.id
    },
    onSuccess: async (idSalvo) => {
      toast.success(ehAdmin && v.publicar ? 'Publicado' : 'Rascunho salvo')
      qc.invalidateQueries({ queryKey: ['conteudos'] })
      await qc.invalidateQueries({ queryKey: ['conteudo', idSalvo] })
      navegar(`/saberes/${idSalvo}`, { replace: true })
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  function enviar(e: FormEvent) {
    e.preventDefault()
    salvar.mutate()
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">{id ? 'Editar item' : 'Novo item de Saberes'}</h1>
      {!ehAdmin && inicial.publicar && (
        <p role="note" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
          Este item está publicado. Ao salvar, ele volta a ser rascunho e sai do site até o pai de santo publicar
          de novo.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="categoria">Categoria</Label>
          <select
            id="categoria"
            required
            className={estiloSelect}
            value={categoria ? v.categoria : ''}
            onChange={(e) => mudar({ categoria: e.target.value })}
          >
            <option value="" disabled>
              {categorias.isPending ? 'Carregando…' : 'Escolha'}
            </option>
            {categorias.data?.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.nome}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="nivel">Quem pode ver</Label>
          <select
            id="nivel"
            required
            className={estiloSelect}
            value={v.nivel ?? ''}
            onChange={(e) => mudar({ nivel: Number(e.target.value) })}
          >
            {/* Sem valor pronto: abrir um texto para o público tem de ser uma escolha, e não um esquecimento. */}
            <option value="" disabled>
              Escolha
            </option>
            {Array.from({ length: nivelMaximo + 1 }, (_, n) => n).map((n) => (
              <option key={n} value={n}>
                {nomeDoNivel(n)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="titulo">Título</Label>
        <Input id="titulo" required value={v.titulo} onChange={(e) => mudar({ titulo: e.target.value })} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="resumo">Resumo (aparece na lista)</Label>
        <Input id="resumo" value={v.resumo} onChange={(e) => mudar({ resumo: e.target.value })} />
      </div>
      {campos.map((f) => (
        <div key={f.chave} className="grid gap-1.5">
          <Label htmlFor={f.chave}>{f.rotulo}</Label>
          <Textarea
            id={f.chave}
            value={v.campos[f.chave] ?? ''}
            onChange={(e) => mudar({ campos: { ...v.campos, [f.chave]: e.target.value } })}
          />
        </div>
      ))}
      <div className="grid gap-1.5">
        <span id="rotulo-texto" className="text-sm font-medium">
          Texto
        </span>
        <EditorTexto
          rotuloId="rotulo-texto"
          inicial={inicial.corpo}
          aoMudar={(corpo, corpo_texto) => mudar({ corpo, corpo_texto })}
        />
      </div>
      {ehAdmin ? (
        <div className="flex items-center gap-2">
          <Checkbox id="publicar" checked={v.publicar} onCheckedChange={(x) => mudar({ publicar: x === true })} />
          <Label htmlFor="publicar">Publicar{v.nivel !== null && PUBLICO[v.nivel]}</Label>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">O item fica como rascunho até o pai de santo publicar.</p>
      )}
      <div className="flex gap-2">
        <Button type="submit" disabled={salvar.isPending || !categoria || v.nivel === null || !v.titulo.trim()}>
          {salvar.isPending ? 'Salvando…' : 'Salvar'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            if (!alterado || window.confirm('Descartar as mudanças?')) navegar(id ? `/saberes/${id}` : '/saberes')
          }}
        >
          Cancelar
        </Button>
      </div>
    </form>
  )
}
