import { CASA } from '@/lib/casa'

/** O resumo da casa, em destaque. Os dias das giras ficam na primeira tela da página; o Instagram, no rodapé.
 * Ao mudar dirigentes ou endereço em lib/casa.ts, mude o resumo aqui também. */
export default function Sobre() {
  return (
    <section id="sobre" tabIndex={-1} className="scroll-mt-16 py-24 outline-none lg:py-36">
      <div className="moldura grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <h2 className="font-heading text-section font-bold tracking-display lg:col-span-3">Sobre</h2>
        <div className="flex flex-col gap-12 lg:col-span-9">
          <p className="font-heading text-section leading-[1.22] font-normal text-ink">
            O {CASA.nome} fica na Rua Santa Fé, 80, no CIC, em Curitiba. A casa é dirigida por Pai Edson de Oxóssi,
            Mãe Mariana de Iansã e Pai Rafa de Oxum.
          </p>
          <div className="grid gap-x-8 gap-y-1 border-t border-rule pt-5 sm:grid-cols-[14rem_1fr]">
            <h3 className="font-heading text-title font-bold">Nossa história</h3>
            <p className="text-ink-3 sm:pt-1">Em preparação.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
