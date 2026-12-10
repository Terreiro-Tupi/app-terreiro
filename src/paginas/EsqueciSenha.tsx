import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '@/lib/supabase'
import { enderecoDoSite } from '@/lib/sessao'
import { traduzirErroAuth } from '@/lib/erros'
import TelaCentral from '@/componentes/TelaCentral'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function EsqueciSenha() {
  const [email, setEmail] = useState('')
  const [enviado, setEnviado] = useState(false)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: enderecoDoSite('/nova-senha') })
    setEnviando(false)
    // Só mostra erro de limite ou de conexão. Para o resto, a resposta é sempre a mesma,
    // para ninguém descobrir por aqui quais e-mails têm conta.
    if (error && (error.code?.startsWith('over_') || error.name === 'AuthRetryableFetchError')) {
      setErro(traduzirErroAuth(error))
    } else setEnviado(true)
  }

  if (enviado) {
    return (
      <TelaCentral titulo="Confira seu e-mail">
        <div className="flex flex-col gap-4 text-sm">
          <p>
            Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha. Confira também a
            caixa de spam.
          </p>
          <Link to="/entrar" className="text-center underline">
            Voltar para Entrar
          </Link>
        </div>
      </TelaCentral>
    )
  }

  return (
    <TelaCentral titulo="Esqueci a senha" descricao="Informe o seu e-mail e enviaremos um link para criar uma nova senha.">
      <form onSubmit={enviar} className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}
        <Button type="submit" disabled={enviando}>
          {enviando ? 'Enviando…' : 'Enviar link'}
        </Button>
        <Link to="/entrar" className="text-center text-sm underline">
          Voltar para Entrar
        </Link>
      </form>
    </TelaCentral>
  )
}
