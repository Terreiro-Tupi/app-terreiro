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
    <section id="textos" className="py-24 lg:py-32">
      <div className="moldura flex flex-col gap-10">
        <h2 className="font-heading text-section font-bold tracking-display">Últimos textos</h2>
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {textos.data.map((t) => (
            <li key={t.id} className="flex flex-col gap-2 border-t border-rule pt-6">
              <p className="text-sm text-ink-3">
                {t.categoria?.nome} · {dataCurta(t.criado_em)}
              </p>
              <h3 className="font-heading text-title font-bold wrap-break-word">
                <Link to={`/saberes/${t.id}`} className="underline-offset-4 hover:underline">
                  {t.titulo}
                </Link>
              </h3>
              {(t.resumo || t.corpo_texto) && (
                <p className="max-w-[60ch] text-ink-2 wrap-break-word">{t.resumo || trecho(t.corpo_texto!)}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
