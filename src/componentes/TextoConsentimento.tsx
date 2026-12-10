import { Link } from 'react-router'

/** Texto do aceite (LGPD), igual no cadastro e na tela de consentimento de quem entra pelo Google. */
export default function TextoConsentimento() {
  return (
    <>
      Autorizo o terreiro a guardar meus dados, incluindo minha participação na casa e minhas fotos nas giras, para
      uso exclusivo dos membros, conforme a{' '}
      <Link to="/privacidade" target="_blank" rel="noopener" className="underline">
        Política de Privacidade
      </Link>
      .
    </>
  )
}
