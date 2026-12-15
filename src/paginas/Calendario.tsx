import AgendaDoMes from '@/componentes/AgendaDoMes'

/** O mesmo cartaz da página principal, com os dias dos orixás e das linhas escritos junto das giras. */
export default function Calendario() {
  return (
    <>
      <h1 className="sr-only">Calendário</h1>
      <AgendaDoMes comDiasSagrados />
    </>
  )
}
