import type { ReactNode } from 'react'
import { CASA, DIAS, HORARIOS } from '@/lib/casa'

export default function Sobre() {
  return (
    <section
      id="sobre"
      tabIndex={-1}
      className="mx-auto flex max-w-5xl scroll-mt-16 flex-col gap-12 px-4 py-16 outline-none"
    >
      <h2 className="text-center text-4xl font-bold">Sobre</h2>
      <p className="text-xl leading-relaxed">
        O {CASA.nome} fica na Rua Santa Fé, 80, no CIC, em Curitiba. A casa é dirigida por Pai Edson de Oxóssi, Mãe
        Mariana de Iansã e Pai Rafa de Oxum. As giras acontecem às quartas e sextas, às 19:30, e aos sábados, às 16:00.
      </p>
      <div>
        <h3 className="mb-4 border-b-2 border-primary pb-2 text-2xl font-bold">Nossa história</h3>
        <p className="text-muted-foreground">Em preparação.</p>
      </div>
      <div className="grid grid-cols-3 gap-10">
        <Quadro titulo="Dias de gira">
          <ul>
            {Object.entries(HORARIOS).map(([dia, hora]) => (
              <li key={dia}>
                {DIAS[Number(dia)]}, às {hora}
              </li>
            ))}
          </ul>
        </Quadro>
        <Quadro titulo="Dirigentes">
          <ul>
            {CASA.dirigentes.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Quadro>
        <Quadro titulo="Onde fica">
          <p>{CASA.endereco}</p>
          <p>
            Instagram:{' '}
            <a
              href={`https://www.instagram.com/${CASA.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="wrap-anywhere underline"
            >
              @{CASA.instagram}
            </a>
          </p>
        </Quadro>
      </div>
    </section>
  )
}

function Quadro({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 border-b-2 border-primary pb-2 text-lg font-bold">{titulo}</h3>
      {children}
    </div>
  )
}
