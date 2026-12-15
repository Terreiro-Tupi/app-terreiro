import { Link, useNavigate, useParams } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { JSONContent } from '@tiptap/react'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { useEhAdmin, usePodePublicar } from '@/lib/sessao'
import { camposPorCategoria, seloDoNivel, useConteudo } from '@/lib/saberes'
import { traduzirErroDados } from '@/lib/erros'
import { TextoLeitura } from '@/componentes/Editor'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function Item() {
  const { id } = useParams()
  const navegar = useNavigate()
  const qc = useQueryClient()
  const podePublicar = usePodePublicar()
  const ehAdmin = useEhAdmin()
  const item = useConteudo(id)

  const apagar = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('conteudos').delete().eq('id', id!).select('id').single()
      if (error) throw error
    },
    onSuccess: () => {
      toast.success('Item apagado')
      qc.invalidateQueries({ queryKey: ['conteudos'] })
      navegar('/saberes', { replace: true })
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  if (item.isPending) return <Carregando />
  if (item.isError)
    return (
      <div className="p-4">
        <ErroAoBuscar tentarDeNovo={() => item.refetch()} />
      </div>
    )
  if (!item.data)
    return (
      <div className="flex flex-col gap-2 p-6">
        <p>Item não encontrado.</p>
        <Link to="/saberes" className="underline">
          Voltar a Saberes
        </Link>
      </div>
    )

  const c = item.data
  const valores = c.campos as Record<string, string>
  const ficha = (camposPorCategoria[c.categoria?.slug ?? ''] ?? []).filter((f) => valores[f.chave])

  return (
    <article className="flex flex-col gap-4 p-4">
      <Link
        to="/saberes"
        className="self-start text-sm text-muted-foreground hover:underline"
      >
        ← Saberes
      </Link>
      <h1 className="text-3xl font-semibold wrap-anywhere">{c.titulo}</h1>
      {(c.status === 'rascunho' || c.nivel > 0) && (
        <div className="flex gap-2">
          {c.status === 'rascunho' && <Badge variant="secondary">Rascunho</Badge>}
          {c.nivel > 0 && <Badge variant="outline">{seloDoNivel(c.nivel)}</Badge>}
        </div>
      )}
      {c.resumo && <p className="text-lg">{c.resumo}</p>}
      {ficha.length > 0 && (
        <dl className="grid gap-x-4 gap-y-1 rounded-lg border p-3 sm:grid-cols-[12rem_1fr] sm:gap-y-2">
          {ficha.map((f) => (
            <div key={f.chave} className="contents">
              <dt className="font-medium">{f.rotulo}</dt>
              <dd className="mb-2 wrap-anywhere whitespace-pre-line sm:mb-0">{valores[f.chave]}</dd>
            </div>
          ))}
        </dl>
      )}
      {/* A key troca quando o item é salvo: sem ela, o leitor continuaria mostrando o texto antigo. */}
      {c.corpo && <TextoLeitura key={c.atualizado_em} conteudo={c.corpo as JSONContent} />}
      {podePublicar && (
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to={`/saberes/${c.id}/editar`}>Editar</Link>
          </Button>
          {ehAdmin && (
            <Button
              variant="ghost"
              disabled={apagar.isPending}
              onClick={() => {
                if (window.confirm(`Apagar "${c.titulo}" de Saberes? Não dá para desfazer.`)) apagar.mutate()
              }}
            >
              Apagar
            </Button>
          )}
        </div>
      )}
    </article>
  )
}
