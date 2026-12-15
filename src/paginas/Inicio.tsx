import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { CASA } from '@/lib/casa'
import { dataCurta } from '@/lib/datas'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import InformacoesDaCasa from '@/componentes/InformacoesDaCasa'
import selo from '@/assets/selo.webp'

const trecho = (texto: string) => (texto.length > 280 ? `${texto.slice(0, 280).trimEnd()}…` : texto)

export default function Inicio() {
  const textos = useQuery({
    queryKey: ['conteudos', 'ultimos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('conteudos')
        .select('id, titulo, resumo, corpo_texto, criado_em, categoria:categorias(nome)')
        .eq('status', 'publicado')
        .order('criado_em', { ascending: false })
        .limit(6)
      if (error) throw error
      return data
    },
  })

  return (
    <>
      <section className="bg-primary/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-12 text-center">
          <img
            src={selo}
            width={562}
            height={562}
            alt="Selo da casa: arco e flecha, duas espadas cruzadas e sete estrelas"
            className="size-80"
          />
          <h1 className="text-4xl font-bold text-balance">{CASA.nome}</h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl grid-cols-[1fr_17rem] gap-16 px-4 py-12">
        <section>
          <h2 className="mb-6 text-2xl font-bold">Últimos textos</h2>
          {textos.isPending && <Carregando />}
          {textos.isError && <ErroAoBuscar tentarDeNovo={() => textos.refetch()} />}
          {textos.data?.length === 0 && (
            <p className="text-muted-foreground">Os primeiros textos estão sendo preparados.</p>
          )}
          <div className="flex flex-col divide-y">
            {textos.data?.map((t) => (
              <article key={t.id} className="flex flex-col gap-2 py-8 first:pt-0">
                <p className="text-sm text-muted-foreground">
                  {t.categoria?.nome} · {dataCurta(t.criado_em)}
                </p>
                <h3 className="text-2xl leading-snug font-bold wrap-anywhere">
                  <Link to={`/saberes/${t.id}`} className="hover:underline">
                    {t.titulo}
                  </Link>
                </h3>
                {(t.resumo || t.corpo_texto) && (
                  <p className="leading-relaxed wrap-anywhere">{t.resumo || trecho(t.corpo_texto!)}</p>
                )}
              </article>
            ))}
          </div>
        </section>
        <aside>
          <InformacoesDaCasa className="flex flex-col gap-8" />
        </aside>
      </div>
    </>
  )
}
