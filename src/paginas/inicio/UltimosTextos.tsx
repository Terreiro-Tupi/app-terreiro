import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { dataCurta } from '@/lib/datas'

const trecho = (texto: string) => (texto.length > 280 ? `${texto.slice(0, 280).trimEnd()}…` : texto)

/** Os três textos mais novos de Saberes. Some enquanto não há nenhum. Fica depois do calendário porque chega
 * do banco com a página já aberta: acima, empurraria as partes para onde as âncoras levam. */
export default function UltimosTextos() {
  const textos = useQuery({
    queryKey: ['conteudos', 'ultimos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('conteudos')
        .select('id, titulo, resumo, corpo_texto, criado_em, categoria:categorias(nome)')
        .eq('status', 'publicado')
        .order('criado_em', { ascending: false })
        .limit(3)
      if (error) throw error
      return data
    },
  })

  if (!textos.data?.length) return null

  return (
    <section id="textos" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-10 text-center text-4xl font-bold">Últimos textos</h2>
      <div className="flex flex-col divide-y">
        {textos.data.map((t) => (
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
  )
}
