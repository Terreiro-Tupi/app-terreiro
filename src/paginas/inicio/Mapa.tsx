import { CASA } from '@/lib/casa'
import { Button } from '@/components/ui/button'

/** Mapa do Google com o ponto da casa, no fim da página inicial.
 * Usa as coordenadas, e não o endereço escrito: para "Rua Santa Fé, 80" o Google mostra no cartão o nome de
 * outro cadastro do mesmo número. O cartão com o nome da casa é nosso, por cima do mapa. */
export default function Mapa() {
  return (
    <section id="mapa" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-10 text-center text-4xl font-bold">Como chegar</h2>
      <div className="relative h-96">
        <iframe
          src={`https://www.google.com/maps?q=${CASA.coordenadas}&hl=pt-BR&z=17&output=embed`}
          title={`Mapa: ${CASA.nome}, ${CASA.endereco}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full"
        />
        <div className="absolute top-3 left-3 flex max-w-72 flex-col items-start gap-2 bg-background p-4 shadow-md">
          <p className="font-heading leading-snug font-bold">{CASA.nome}</p>
          <p className="text-sm text-muted-foreground">{CASA.endereco}</p>
          <Button asChild size="sm" className="mt-1">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${CASA.coordenadas}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Maps
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
