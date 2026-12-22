import { Link } from 'react-router'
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
      {/* Primeira tela: o nome da casa, quando são as giras e o selo grande. No computador ela ocupa a tela
          inteira abaixo do cabeçalho; no celular, só o necessário. */}
      <section id="topo" className="bg-paper-2">
        <div className="moldura grid items-center gap-x-8 gap-y-8 py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:py-16">
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* O nome quebra por frase, como no anel do selo. Se mudar o nome em lib/casa.ts, mude aqui também. */}
            <h1 aria-label={CASA.nome} className="font-heading text-display font-bold tracking-display">
              <span className="block">Terreiro de</span>
              <span className="block">Umbanda</span>
              <span className="block">Filhos de</span>
              <span className="block">Tupinambá</span>
            </h1>
            {/* Espaço que não quebra entre "às" e a hora. */}
            <p className="max-w-[34ch] text-lead text-ink-2">
              As giras acontecem às quartas e sextas, às{'\u00a0'}19:30, e aos sábados, às{'\u00a0'}16:00.
            </p>
            <p className="flex flex-wrap gap-x-8 gap-y-3 text-lg font-bold">
              <Link to="/#agenda" className="underline decoration-2 underline-offset-[6px] hover:decoration-primary active:text-ink-2">
                Agenda do mês
              </Link>
              <Link to="/#mapa" className="underline decoration-2 underline-offset-[6px] hover:decoration-primary active:text-ink-2">
                Como chegar
              </Link>
            </p>
          </div>
          <img
            src={selo}
            width={562}
            height={562}
            alt="Selo da casa: arco e flecha, duas espadas cruzadas e sete estrelas"
            fetchPriority="high"
            className="order-first w-56 justify-self-start sm:w-72 lg:order-none lg:col-span-6 lg:w-full lg:max-w-[34rem] lg:justify-self-end"
          />
        </div>
      </section>
      <Sobre />
      <AgendaDoMes />
      <UltimosTextos />
      <Mapa />
    </>
  )
}
