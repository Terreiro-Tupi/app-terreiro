import { Link } from 'react-router'

export default function NaoEncontrada() {
  return (
    <div className="flex flex-col gap-2 p-6">
      <h1 className="text-2xl font-semibold">Página não encontrada</h1>
      <Link to="/" className="underline">
        Voltar ao início
      </Link>
    </div>
  )
}
