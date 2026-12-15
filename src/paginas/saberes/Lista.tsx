import { Link, useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { cn } from 'cn'
import { supabase } from '@/lib/supabase'
import { usePodePublicar } from '@/lib/sessao'
import { seloDoNivel, useCategorias } from '@/lib/saberes'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import emblema from '@/assets/emblema.webp'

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
        .select('id, titulo, resumo, status, nivel, categoria_id')
      if (error) throw error
      return data.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'))
    },
  })

  return (
    <div className="flex flex-col gap-12 px-4 py-12">
      <h1 className="text-center text-4xl font-bold">Saberes</h1>

      {categorias.data && (
        <div role="group" aria-label="Divisões" className="flex border-b-2 border-primary">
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

      {itens.data &&
        (escolhida ? [escolhida] : (categorias.data ?? [])).map((c) => {
          const textos = itens.data.filter((i) => i.categoria_id === c.id)
          return (
            <section key={c.id} className="flex flex-col gap-6">
              <h2 className="border-b-2 border-primary pb-2 text-2xl font-bold">{c.nome}</h2>
              {textos.length === 0 && <p className="text-muted-foreground">Em preparação.</p>}
              <ul className="grid grid-cols-2 gap-6">
                {textos.map((i) => (
                  <li key={i.id}>
                    <Link
                      to={`/saberes/${i.id}`}
                      className="flex h-full items-center gap-4 bg-primary p-3 text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring"
                    >
                      {/* O emblema ocupa o lugar da foto enquanto os textos não têm foto própria. */}
                      <img
                        src={emblema}
                        width={176}
                        height={176}
                        alt=""
                        className="size-24 shrink-0 rounded-full border-4 border-white/30"
                      />
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="font-heading text-lg leading-snug font-bold wrap-anywhere uppercase">{i.titulo}</span>
                        {i.resumo && <span className="text-sm wrap-anywhere italic">{i.resumo}</span>}
                        {(i.status === 'rascunho' || i.nivel > 0) && (
                          <span className="flex gap-2">
                            {i.status === 'rascunho' && <Badge variant="secondary">Rascunho</Badge>}
                            {i.nivel > 0 && <Badge variant="secondary">{seloDoNivel(i.nivel)}</Badge>}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
    </div>
  )
}

function Divisao({ nome, ativa, aoClicar }: { nome: string; ativa: boolean; aoClicar: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={aoClicar}
      className={cn(
        'min-h-12 flex-1 px-2 font-bold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring',
        ativa ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10',
      )}
    >
      {nome}
    </button>
  )
}
