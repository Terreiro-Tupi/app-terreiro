const SECOES = [
  { titulo: 'Giras externas', texto: 'Fotos e vídeos das giras externas da casa.' },
  { titulo: 'Apostila de pontos', texto: 'A apostila com os pontos da casa.' },
  { titulo: 'Livros', texto: 'Livros para leitura e estudo.' },
]

/** As partes do acervo, uma por linha. Enquanto uma parte não tem material, a linha diz que está em preparação. */
export default function Acervo() {
  return (
    <div className="moldura flex flex-col gap-10 py-12 lg:py-16">
      <h1 className="font-heading text-display-s font-bold tracking-display">Acervo</h1>
      <ul className="border-b border-rule">
        {SECOES.map((s) => (
          <li key={s.titulo} className="grid gap-x-8 gap-y-2 border-t border-rule py-8 lg:grid-cols-12 lg:items-baseline">
            <h2 className="font-heading text-section font-bold tracking-display lg:col-span-5">{s.titulo}</h2>
            <p className="text-lg text-ink-2 lg:col-span-5">{s.texto}</p>
            <p className="text-ink-3 lg:col-span-2 lg:text-right">Em preparação.</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
