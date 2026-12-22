import { Link } from 'react-router'

export default function NaoEncontrada() {
  return (
    <div className="flex flex-col gap-4 px-4 py-16">
      <h1 className="font-heading text-display-s font-bold tracking-display">Página não encontrada</h1>
      <Link to="/" className="self-start text-lg font-bold underline decoration-2 underline-offset-[6px]">
        Voltar ao início
      </Link>
    </div>
  )
}
