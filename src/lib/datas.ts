export const dataCurta = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

const diaCompleto = (d: Date) => d.toLocaleDateString('pt-BR', { dateStyle: 'full' })
const hora = (d: Date) => d.toLocaleTimeString('pt-BR', { timeStyle: 'short' })

/** "19:30" */
export const horaCurta = (iso: string) => hora(new Date(iso))

/** "sexta-feira, 18 de dezembro de 2026, das 20:00 às 23:00" */
export function periodo(inicio: string, fim: string | null) {
  const i = new Date(inicio)
  if (!fim) return `${diaCompleto(i)}, às ${hora(i)}`
  const f = new Date(fim)
  // Gira que passa da meia-noite continua sendo do mesmo dia: só mostra a segunda data se durar mais de 24 h.
  if (f.getTime() - i.getTime() <= 24 * 60 * 60 * 1000) return `${diaCompleto(i)}, das ${hora(i)} às ${hora(f)}`
  return `${diaCompleto(i)}, às ${hora(i)}, até ${diaCompleto(f)}, às ${hora(f)}`
}

/** Data do banco (UTC) no formato do campo datetime-local, no fuso do aparelho: "2026-12-18T20:00". */
export function paraCampo(iso: string | null) {
  if (!iso) return ''
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

/** O contrário: do campo datetime-local (fuso do aparelho) para UTC, como o banco guarda. */
export const doCampo = (valor: string) => new Date(valor).toISOString()
