import '@fontsource/glacial-indifference/400.css'
import '@fontsource/glacial-indifference/700.css'
import '@fontsource-variable/open-sans'
import type { Tables } from '@/lib/database.types'
import { CASA, DIAS, HORARIOS } from '@/lib/casa'
import { horaCurta } from '@/lib/datas'
import { DIAS_SAGRADOS } from '@/lib/dias'
import selo from '@/assets/selo.webp'

type Evento = Tables<'eventos'>

/** Hora a mostrar na célula. No cartaz o horário fica no dia da semana; só aparece aqui quando é diferente.
 * Meia-noite significa "horário não informado". */
function horaDiferente(e: Evento) {
  const hora = horaCurta(e.inicio)
  return hora === '00:00' || hora === HORARIOS[new Date(e.inicio).getDay()] ? null : hora
}

/** A agenda do mês com o desenho do cartaz da casa. As medidas são em cqw (1% da largura do cartaz, que no
 * original tem 1600 px), para as proporções ficarem iguais em qualquer largura. */
export default function CartazDoMes({
  ano,
  mes,
  eventos,
  comDiasSagrados,
  tituloDeParte = false,
  aoAbrir,
}: {
  ano: number
  mes: number // 0 = janeiro
  eventos: Evento[]
  comDiasSagrados: boolean
  tituloDeParte?: boolean // no Início, o título da lista é o título da parte
  aoAbrir?: (evento: Evento) => void // só para quem publica
}) {
  const nomeDoMes = new Date(ano, mes).toLocaleDateString('pt-BR', { month: 'long' })
  const vazios = new Date(ano, mes, 1).getDay()
  const dias = new Date(ano, mes + 1, 0).getDate()
  const semanas = Array.from({ length: Math.ceil((vazios + dias) / 7) }, (_, s) =>
    Array.from({ length: 7 }, (_, d) => s * 7 + d - vazios + 1).map((dia) => (dia >= 1 && dia <= dias ? dia : null)),
  )
  const comDetalhes = eventos.filter((e) => e.local || e.descricao)

  return (
    <section className="@container">
      {/* Em tela pequena o cartaz ficaria ilegível: a mesma agenda aparece em lista. */}
      <AgendaEmLista
        ano={ano}
        mes={mes}
        eventos={eventos}
        comDiasSagrados={comDiasSagrados}
        tituloDeParte={tituloDeParte}
        aoAbrir={aoAbrir}
      />
      <div className="relative isolate hidden overflow-hidden bg-cartaz-papel @3xl:block px-[3.3cqw] pt-[2cqw] pb-[2cqw] font-cartaz text-cartaz-tinta">
        <img
          src={selo}
          alt=""
          className="absolute top-1/2 left-[48%] -z-10 size-[56cqw] max-w-none -translate-1/2 opacity-[.17]"
        />
        <p className="text-center text-[3.26cqw] leading-[1.02] font-bold tracking-[.045em] whitespace-nowrap text-cartaz-verde uppercase">
          {CASA.nome}
        </p>
        <h3 className="mt-[1.1cqw] [font-family:inherit] text-center text-[2.53cqw] leading-[1.02] font-bold tracking-[.055em] whitespace-nowrap uppercase">
          Agenda de giras {nomeDoMes} {ano}
        </h3>
        <div className="mt-[1.6cqw] flex items-center justify-between text-[1.7cqw] leading-[1.45] whitespace-nowrap">
          <div>
            <p className="font-bold uppercase">Dirigentes:</p>
            {CASA.dirigentes.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <div className="text-right">
            <p className="uppercase">{CASA.endereco}</p>
            <a
              href={`https://www.instagram.com/${CASA.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[.5cqw] inline-flex items-center gap-[.6cqw] hover:underline"
            >
              <IconeInstagram />@{CASA.instagram}
            </a>
          </div>
        </div>

        <table className="mx-auto mt-[2.2cqw] w-[82cqw] table-fixed border-collapse">
          <thead>
            <tr>
              {DIAS.map((dia, d) => (
                <th
                  key={dia}
                  scope="col"
                  className="h-[5.2cqw] border-l-[.375cqw] border-cartaz-grade pb-[.4cqw] align-middle text-[1.35cqw] leading-[1.45] font-bold tracking-[.14em] uppercase first:border-l-0"
                >
                  {dia}
                  {HORARIOS[d] && <span className="block">{HORARIOS[d]}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-cartaz-grade">
            {semanas.map((semana, s) => (
              <tr key={s} className="border-t-[.375cqw] border-cartaz-grade">
                {semana.map((dia, d) => (
                  <td
                    key={d}
                    className="relative h-[7.9cqw] border-l-[.375cqw] border-cartaz-grade px-[.4cqw] pt-[1.6cqw] text-center align-middle text-balance text-[1.5cqw] leading-[1.35] font-bold text-cartaz-texto first:border-l-0"
                  >
                    {dia && (
                      <span className="absolute top-[.3cqw] left-[.6cqw] text-[1.7cqw] leading-none font-extrabold text-cartaz-dia">
                        {dia}
                      </span>
                    )}
                    {comDiasSagrados &&
                      DIAS_SAGRADOS.filter((s) => s.dia === dia && s.mes === mes + 1).map((s) => (
                        // No verde do título, para não se misturar com a gira do mesmo dia.
                        <p key={s.nome} className="mb-[.3cqw] text-cartaz-verde">
                          {s.nome}
                        </p>
                      ))}
                    {dia &&
                      eventos
                        .filter((e) => new Date(e.inicio).getDate() === dia)
                        .map((e) => {
                          const hora = horaDiferente(e)
                          const texto = (
                            <>
                              {e.titulo}
                              {hora && <span className="block text-[1.2cqw] font-semibold">{hora}</span>}
                            </>
                          )
                          return aoAbrir ? (
                            <button
                              key={e.id}
                              type="button"
                              onClick={() => aoAbrir(e)}
                              className="block w-full cursor-pointer wrap-anywhere hover:underline"
                            >
                              {texto}
                            </button>
                          ) : (
                            <p key={e.id} className="wrap-anywhere">
                              {texto}
                            </p>
                          )
                        })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* O que não cabe no cartaz: endereço de gira externa, recados. */}
      {comDetalhes.length > 0 && (
        <ul className="mt-6 flex flex-col gap-3">
          {comDetalhes.map((e) => (
            <li key={e.id}>
              <p className="font-bold">
                Dia {new Date(e.inicio).getDate()}: {e.titulo}
              </p>
              {e.local && <p>Local: {e.local}</p>}
              {e.descricao && <p className="wrap-anywhere whitespace-pre-line">{e.descricao}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** A agenda do mês em lista, para telas estreitas: só os dias que têm gira, evento ou dia de orixá. Como no
 * cartaz, o horário de costume fica no alto e cada evento mostra a própria hora só quando é diferente. */
function AgendaEmLista({
  ano,
  mes,
  eventos,
  comDiasSagrados,
  tituloDeParte,
  aoAbrir,
}: {
  ano: number
  mes: number
  eventos: Evento[]
  comDiasSagrados: boolean
  tituloDeParte: boolean
  aoAbrir?: (evento: Evento) => void
}) {
  const nomeDoMes = new Date(ano, mes).toLocaleDateString('pt-BR', { month: 'long' })
  const dias = new Date(ano, mes + 1, 0).getDate()
  const linhas = Array.from({ length: dias }, (_, i) => i + 1)
    .map((dia) => ({
      dia,
      sagrados: comDiasSagrados ? DIAS_SAGRADOS.filter((s) => s.dia === dia && s.mes === mes + 1) : [],
      doDia: eventos.filter((e) => new Date(e.inicio).getDate() === dia),
    }))
    .filter((l) => l.sagrados.length > 0 || l.doDia.length > 0)
  const costume = Object.entries(HORARIOS)
    .map(([d, h]) => `${DIAS[Number(d)].toLowerCase()} ${h}`)
    .join(', ')

  return (
    <div className="flex flex-col gap-3 @3xl:hidden">
      <h3 className={tituloDeParte ? 'font-heading text-section font-bold tracking-display' : 'font-heading text-title font-bold'}>
        Agenda de giras de {nomeDoMes} de {ano}
      </h3>
      <p className="text-sm text-ink-3">Horários de costume: {costume}.</p>
      {linhas.length === 0 ? (
        <p className="border-t border-rule pt-4 text-ink-2">Ainda não há giras marcadas neste mês.</p>
      ) : (
        <ol className="border-b border-rule">
          {linhas.map(({ dia, sagrados, doDia }) => (
            <li key={dia} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-rule py-3">
              <p className="flex flex-col leading-tight">
                <span className="font-heading text-2xl font-bold tabular-nums">{dia}</span>
                <span className="text-sm text-ink-3">{DIAS[new Date(ano, mes, dia).getDay()].slice(0, 3)}</span>
              </p>
              <div className="flex flex-col justify-center gap-1">
                {sagrados.map((s) => (
                  <p key={s.nome} className="font-bold text-primary">
                    {s.nome}
                  </p>
                ))}
                {doDia.map((e) => {
                  const hora = horaDiferente(e)
                  const texto = (
                    <>
                      <span className="font-bold">{e.titulo}</span>
                      {hora && <span className="text-ink-2">, às {hora}</span>}
                    </>
                  )
                  return aoAbrir ? (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => aoAbrir(e)}
                      className="text-left wrap-break-word hover:underline"
                    >
                      {texto}
                    </button>
                  ) : (
                    <p key={e.id} className="wrap-break-word">
                      {texto}
                    </p>
                  )
                })}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

function IconeInstagram() {
  return (
    <svg viewBox="0 0 34 34" className="size-[2.1cqw]" aria-hidden>
      <circle cx="17" cy="17" r="17" className="fill-cartaz-texto" />
      <g className="fill-none stroke-cartaz-papel" strokeWidth="2">
        <rect x="9" y="9" width="16" height="16" rx="4.5" />
        <circle cx="17" cy="17" r="3.8" />
      </g>
      <circle cx="21.6" cy="12.4" r="1.1" className="fill-cartaz-papel" />
    </svg>
  )
}
