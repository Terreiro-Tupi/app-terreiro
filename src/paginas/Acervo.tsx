const SECOES = [
  { titulo: 'Giras externas', texto: 'Fotos e vídeos das giras externas da casa.' },
  { titulo: 'Apostila de pontos', texto: 'A apostila com os pontos da casa.' },
  { titulo: 'Livros', texto: 'Livros para leitura e estudo.' },
]

export default function Acervo() {
  return (
    <div className="flex flex-col gap-12 px-4 py-12">
      <h1 className="text-center text-4xl font-bold">Acervo</h1>
      {SECOES.map((s) => (
        <section key={s.titulo} className="flex flex-col gap-4">
          <div className="border-b-2 border-primary pb-2">
            <h2 className="text-2xl font-bold">{s.titulo}</h2>
            <p className="text-muted-foreground">{s.texto}</p>
          </div>
          <p className="bg-primary/10 p-8 text-center text-muted-foreground">Em preparação.</p>
        </section>
      ))}
    </div>
  )
}
