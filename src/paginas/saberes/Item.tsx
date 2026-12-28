import { Link, useNavigate, useParams } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { JSONContent } from '@tiptap/react'
import { toast } from 'sonner'
import { ChevronRightIcon } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useEhAdmin, usePodePublicar } from '@/lib/sessao'
import { desenhoDe, fundoDe, seloDoNivel, useConteudo } from '@/lib/saberes'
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
  const desenho = desenhoDe(c.campos)
  const fundo = fundoDe(c.campos)
  // Textos longos sem desenho (os pontos, por exemplo) ganham ao lado um índice das partes.
  const partes = desenho ? [] : partesDo(c.corpo as JSONContent | null)

  return (
    <div className="relative isolate">
      {fundo && (
        // O desenho fica atrás do texto, clarinho, e acompanha a leitura enquanto a página rola.
        // As colunas são as mesmas do artigo abaixo: o centro do desenho é o centro do texto, não o da página.
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="moldura h-full gap-x-8 lg:grid lg:grid-cols-12">
            <div className="h-full lg:col-span-8 lg:max-w-[68ch]">
              <img src={fundo} alt="" decoding="async" className="sticky top-20 h-[calc(100svh-6rem)] w-full object-contain opacity-15" />
            </div>
          </div>
        </div>
      )}
      <div className="moldura flex flex-col gap-8 py-10 lg:py-14">
        <nav aria-label="Caminho" className="flex flex-wrap items-center gap-1.5 text-ink-3">
          <Link to="/saberes" className="underline-offset-4 hover:text-ink hover:underline">
            Saberes
          </Link>
          {c.categoria && (
            <>
              <ChevronRightIcon aria-hidden className="size-4" />
              <Link
                to={`/saberes?divisao=${c.categoria.slug}`}
                className="underline-offset-4 hover:text-ink hover:underline"
              >
                {c.categoria.nome}
              </Link>
            </>
          )}
        </nav>

        {/* No computador o desenho fica ao lado do texto e acompanha a leitura; no celular, entre o resumo e o texto. */}
        <article className="grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <header className="flex min-w-0 flex-col gap-5 lg:col-span-8">
            <h1 className="font-heading text-display-s font-bold tracking-display wrap-break-word">{c.titulo}</h1>
            {(c.status === 'rascunho' || c.nivel > 0) && (
              <div className="flex gap-2">
                {c.status === 'rascunho' && <Badge variant="secondary">Rascunho</Badge>}
                {c.nivel > 0 && <Badge variant="outline">{seloDoNivel(c.nivel)}</Badge>}
              </div>
            )}
            {c.resumo && <p className="max-w-[48ch] text-lead text-ink-2">{c.resumo}</p>}
          </header>
          {desenho && (
            <figure className="flex justify-center lg:col-span-4 lg:col-start-9 lg:row-span-2">
              {/* Altura fixa: o texto não pula quando o desenho chega. */}
              <img
                src={desenho}
                alt={`Desenho de ${c.titulo}`}
                className="h-72 max-w-full object-contain lg:sticky lg:top-28 lg:h-[min(36rem,70svh)]"
              />
            </figure>
          )}
          {partes.length >= 3 && <Indice partes={partes} />}
          <div id="leitura" className="flex min-w-0 flex-col gap-10 lg:col-span-8 lg:max-w-[68ch] [&_h2]:scroll-mt-24">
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
          </div>
        </article>
      </div>
    </div>
  )
}

/** Os títulos de parte (h2) do texto, na ordem em que aparecem. */
function partesDo(corpo: JSONContent | null) {
  const texto = (n: JSONContent): string => n.text ?? (n.content ?? []).map(texto).join('')
  return (corpo?.content ?? [])
    .filter((n) => n.type === 'heading' && n.attrs?.level === 2)
    .map(texto)
    .filter(Boolean)
}

/** Índice fixo ao lado do texto, só no computador: cada nome leva à sua parte. */
function Indice({ partes }: { partes: string[] }) {
  const irPara = (i: number) => {
    const titulo = document.querySelectorAll<HTMLElement>('#leitura h2')[i]
    if (!titulo) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    titulo.scrollIntoView({ behavior: suave ? 'smooth' : 'instant', block: 'start' })
    titulo.tabIndex = -1
    titulo.focus({ preventScroll: true })
  }
  return (
    <nav
      aria-labelledby="indice-titulo"
      className="hidden lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:block"
    >
      <div className="sticky top-28 flex max-h-[calc(100svh-9rem)] flex-col gap-3 overflow-y-auto border-l border-rule pl-6">
        <p id="indice-titulo" className="font-heading text-title font-bold">
          Neste texto
        </p>
        <ol className="flex flex-col gap-1">
          {partes.map((nome, i) => (
            <li key={`${i}-${nome}`}>
              <button
                type="button"
                onClick={() => irPara(i)}
                className="py-1 text-left text-ink-2 underline-offset-4 hover:text-ink hover:underline active:text-ink"
              >
                {nome}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
