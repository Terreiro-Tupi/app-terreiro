import { CASA } from '@/lib/casa'
import AgendaDoMes from '@/componentes/AgendaDoMes'
import selo from '@/assets/selo.webp'
import Sobre from './Sobre'
import UltimosTextos from './UltimosTextos'
import Mapa from './Mapa'

/** Página única: Início, Sobre, agenda de giras do mês e mapa. Cada parte tem um id, usado pelas âncoras do menu
 * (lib/rolagem.ts) e para marcar no menu a parte que está na tela (Cabecalho). */
export default function Inicio() {
  return (
    <>
      <section id="topo" className="bg-primary/10">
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
      <Sobre />
      <AgendaDoMes />
      <UltimosTextos />
      <Mapa />
    </>
  )
}
