import InformacoesDaCasa from '@/componentes/InformacoesDaCasa'
import { CASA } from '@/lib/casa'

export default function Sobre() {
  return (
    <div className="flex flex-col gap-12 px-4 py-12">
      <h1 className="text-center text-4xl font-bold">Sobre</h1>
      <p className="text-xl leading-relaxed">
        O {CASA.nome} fica na Rua Santa Fé, 80, no CIC, em Curitiba. A casa é dirigida por Pai Edson de Oxóssi, Mãe
        Mariana de Iansã e Pai Rafa de Oxum. As giras acontecem às quartas e sextas, às 19:30, e aos sábados, às 16:00.
      </p>
      <section className="flex flex-col gap-4">
        <h2 className="border-b-2 border-primary pb-2 text-2xl font-bold">Nossa história</h2>
        <p className="text-muted-foreground">Em preparação.</p>
      </section>
      <InformacoesDaCasa className="grid grid-cols-3 gap-10" />
    </div>
  )
}
