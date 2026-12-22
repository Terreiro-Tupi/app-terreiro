import { Link, useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { cn } from 'cn'
import { supabase } from '@/lib/supabase'
import { usePodePublicar } from '@/lib/sessao'
import { desenhoDe, seloDoNivel, useCategorias } from '@/lib/saberes'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

/** Os textos separados por divisão. O mini menu mostra todas ou só uma delas. */
export default function Lista() {
  const podePublicar = usePodePublicar()
  const categorias = useCategorias()
  // A divisão escolhida fica no endereço: ao voltar de um texto, a página continua como estava.
  const [params, setParams] = useSearchParams()
  const escolhida = categorias.data?.find((c) => c.slug === params.get('divisao'))
  const itens = useQuery({
    queryKey: ['conteudos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('conteudos')
        .select('id, titulo, resumo, status, nivel, categoria_id, campos')
      if (error) throw error
      return data.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'))
    },
  })

  return (
    <div className="moldura flex flex-col gap-10 py-12 lg:py-16">
      <h1 className="font-heading text-display-s font-bold tracking-display">Saberes</h1>

      {categorias.data && (
        // Em tela estreita a faixa rola para o lado, em vez de quebrar a página.
        <div className="-mx-4 overflow-x-auto px-4">
          <div role="group" aria-label="Divisões" className="flex min-w-max gap-7 border-b border-rule">
            <Divisao nome="Todos" ativa={!escolhida} aoClicar={() => setParams({}, { replace: true })} />
            {categorias.data.map((c) => (
              <Divisao
                key={c.id}
                nome={c.nome}
                ativa={c === escolhida}
                aoClicar={() => setParams({ divisao: c.slug }, { replace: true })}
              />
            ))}
          </div>
        </div>
      )}

      {podePublicar && (
        <Button asChild className="self-end">
          <Link to="/saberes/novo">Novo item</Link>
        </Button>
      )}

      {(categorias.isPending || itens.isPending) && <Carregando />}
      {(categorias.isError || itens.isError) && (
        <ErroAoBuscar
          tentarDeNovo={() => {
            categorias.refetch()
            itens.refetch()
          }}
        />
      )}

      {itens.data && (
        <div className="flex flex-col gap-16 lg:gap-24">
          {divisoesNaOrdem(escolhida ? [escolhida] : (categorias.data ?? []), itens.data).map((c) => {
            const textos = itens.data
              .filter((i) => i.categoria_id === c.id)
              .map((i) => ({ ...i, imagem: desenhoDe(i.campos) }))
            // Os textos com desenho próprio (as ervas) aparecem em grade com o desenho; os outros, em lista. O desenho de
            // fundo dos itãs aparece só na página do texto, não aqui.
            const comDesenho = textos.filter((i) => i.imagem)
            const semDesenho = textos.filter((i) => !i.imagem)

            if (textos.length === 0)
              return (
                <section key={c.id} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-rule pt-5">
                  <h2 className="font-heading text-section font-bold tracking-display">{c.nome}</h2>
                  <p className="text-ink-3">Em preparação.</p>
                </section>
              )

            return (
              <section key={c.id} className="flex flex-col gap-8 border-t border-rule pt-5">
                <h2 className="font-heading text-section font-bold tracking-display">{c.nome}</h2>
                {semDesenho.length > 0 && (
                  <ul className={cn('grid gap-x-8 border-b border-rule', semDesenho.length > 1 && 'sm:grid-cols-2')}>
                    {semDesenho.map((i) => (
                      <li key={i.id} className="border-t border-rule">
                        <Link to={`/saberes/${i.id}`} className="group flex h-full flex-col gap-1 py-4">
                          <span className="font-heading text-title font-bold wrap-break-word underline-offset-4 group-hover:underline">
                            {i.titulo}
                          </span>
                          {i.resumo && <span className="text-ink-3 wrap-break-word">{i.resumo}</span>}
                          <Selos status={i.status} nivel={i.nivel} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {comDesenho.length > 0 && (
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
                    {comDesenho.map((i) => (
                      <li key={i.id}>
                        <Link to={`/saberes/${i.id}`} className="group flex h-full flex-col gap-3">
                          <span className="relative block aspect-[4/5] rounded-card bg-paper-2">
                            <img
                              src={i.imagem!}
                              width={400}
                              height={500}
                              alt=""
                              loading="lazy"
                              className="absolute inset-0 size-full object-contain p-5"
                            />
                          </span>
                          <span className="font-heading text-title font-bold wrap-break-word underline-offset-4 group-hover:underline">
                            {i.titulo}
                          </span>
                          {i.resumo && <span className="-mt-2 text-sm text-ink-3 wrap-break-word">{i.resumo}</span>}
                          <Selos status={i.status} nivel={i.nivel} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** Rascunho e nível do texto, que só quem entrou chega a ver. */
function Selos({ status, nivel }: { status: string; nivel: number }) {
  if (status !== 'rascunho' && nivel === 0) return null
  return (
    <span className="flex gap-2">
      {status === 'rascunho' && <Badge variant="secondary">Rascunho</Badge>}
      {nivel > 0 && <Badge variant="secondary">{seloDoNivel(nivel)}</Badge>}
    </span>
  )
}

function Divisao({ nome, ativa, aoClicar }: { nome: string; ativa: boolean; aoClicar: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={aoClicar}
      className={cn(
        '-mb-px min-h-12 border-b-2 font-bold whitespace-nowrap transition-colors',
        ativa ? 'border-primary text-ink' : 'border-transparent text-ink-3 hover:text-ink',
      )}
    >
      {nome}
    </button>
  )
}

/** Em "Todos", as divisões que ainda não têm texto vão para o fim, para a página começar pelo que já existe.
 * A faixa de divisões, no alto, continua na ordem da casa. */
function divisoesNaOrdem<C extends { id: number }>(divisoes: C[], itens: { categoria_id: number }[]) {
  const temTexto = (c: C) => itens.some((i) => i.categoria_id === c.id)
  return [...divisoes.filter(temTexto), ...divisoes.filter((c) => !temTexto(c))]
}
