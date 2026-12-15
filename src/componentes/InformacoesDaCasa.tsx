import { CASA, DIAS, HORARIOS } from '@/lib/casa'

/** Dias de gira, dirigentes e endereço. Aparece no início e em Sobre. */
export default function InformacoesDaCasa({ className }: { className?: string }) {
  return (
    <div className={className}>
      <section>
        <h2 className="mb-2 border-b-2 border-primary pb-2 text-lg font-bold">Dias de gira</h2>
        <ul>
          {Object.entries(HORARIOS).map(([dia, hora]) => (
            <li key={dia}>
              {DIAS[Number(dia)]}, às {hora}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-2 border-b-2 border-primary pb-2 text-lg font-bold">Dirigentes</h2>
        <ul>
          {CASA.dirigentes.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-2 border-b-2 border-primary pb-2 text-lg font-bold">Onde fica</h2>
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
      </section>
    </div>
  )
}
