import { Link } from 'react-router'

/** Provisória: o texto completo da Política de Privacidade entra na Fase 11, antes de o app abrir para a casa. */
export default function Privacidade() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3 p-6">
      <h1 className="text-2xl font-semibold">Política de Privacidade</h1>
      <p>
        A Política de Privacidade do Terreiro de Umbanda Filhos de Tupinambá está sendo preparada e será publicada
        aqui antes da abertura do app para a casa.
      </p>
      <Link to="/" className="underline">
        Voltar
      </Link>
    </div>
  )
}
