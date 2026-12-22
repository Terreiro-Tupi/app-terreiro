import { useEffect, useRef, useState } from 'react'
import { cn } from 'cn'
import { CASA } from '@/lib/casa'
import { Button } from '@/components/ui/button'

/** Mapa do Google com o ponto da casa, no fim da página inicial.
 * Usa as coordenadas, e não o endereço escrito: para "Rua Santa Fé, 80" o Google mostra no cartão o nome de
 * outro cadastro do mesmo número. O cartão com o nome da casa é nosso, por cima do cartão do Google. */
export default function Mapa() {
  const mapa = useRef<HTMLIFrameElement>(null)
  const focoNoMapa = useFocoPeloTeclado(mapa)
  return (
    <section id="mapa" tabIndex={-1} className="scroll-mt-16 bg-paper-2 py-24 outline-none lg:py-32">
      <div className="moldura flex flex-col gap-10">
        <h2 className="font-heading text-section font-bold tracking-display">Como chegar</h2>
        <div className="relative h-[28rem] outline outline-1 -outline-offset-1 outline-rule lg:h-[34rem]">
          <iframe
            ref={mapa}
            src={`https://www.google.com/maps?q=${CASA.coordenadas}&hl=pt-BR&z=17&output=embed`}
            title={`Mapa: ${CASA.nome}, ${CASA.endereco}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={cn('size-full', focoNoMapa && 'outline-2 outline-offset-2 outline-focus')}
          />
          <div className="absolute top-3 left-3 flex max-w-72 flex-col items-start gap-2 bg-paper p-5 ring-1 ring-rule">
            <p className="font-heading text-lg leading-snug font-bold">{CASA.nome}</p>
            <p className="text-ink-2">
              {CASA.enderecoEmLinhas[0]}
              <br />
              {CASA.enderecoEmLinhas[1]}
            </p>
            <Button asChild className="mt-2 h-11 px-5 text-base">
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
      </div>
    </section>
  )
}

/** Quando a tecla Tab entra no mapa, o foco vai para dentro da página do Google e o navegador não marca o quadro.
 * Aqui o quadro ganha o contorno enquanto o foco do teclado estiver lá dentro (o clique do mouse não marca). */
function useFocoPeloTeclado(quadro: React.RefObject<HTMLIFrameElement | null>) {
  const [foco, setFoco] = useState(false)
  useEffect(() => {
    let tab = false
    const tecla = (e: KeyboardEvent) => {
      tab = e.key === 'Tab'
    }
    const saiu = () => setTimeout(() => setFoco(tab && document.activeElement === quadro.current))
    const voltou = () => setFoco(false)
    window.addEventListener('keydown', tecla)
    window.addEventListener('blur', saiu)
    window.addEventListener('focus', voltou)
    return () => {
      window.removeEventListener('keydown', tecla)
      window.removeEventListener('blur', saiu)
      window.removeEventListener('focus', voltou)
    }
  }, [quadro])
  return foco
}
