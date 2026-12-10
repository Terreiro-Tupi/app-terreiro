import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { enderecoDoSite } from '@/lib/sessao'
import { traduzirErroAuth } from '@/lib/erros'
import TelaCentral from '@/componentes/TelaCentral'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Entrar() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [naoConfirmado, setNaoConfirmado] = useState(false)
  const [enviando, setEnviando] = useState(false)

  async function entrar(e: FormEvent) {
    e.preventDefault()
    setErro('')
    setNaoConfirmado(false)
    setEnviando(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    setEnviando(false)
    // Deu certo: a guarda SoVisitante percebe a sessão nova e leva para a página pedida.
    if (error) {
      setErro(traduzirErroAuth(error))
      setNaoConfirmado(error.code === 'email_not_confirmed')
    }
  }

  async function reenviarConfirmacao() {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: enderecoDoSite('/') },
    })
    if (error) toast.error(traduzirErroAuth(error))
    else toast.success('Enviamos o link de confirmação de novo. Confira também a caixa de spam.')
  }

  async function entrarComGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: enderecoDoSite('/') },
    })
    if (error) setErro(traduzirErroAuth(error))
  }

  return (
    <TelaCentral titulo="Entrar">
      <form onSubmit={entrar} className="flex flex-col gap-4">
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
        <div className="grid gap-1.5">
          <Label htmlFor="senha">Senha</Label>
          <Input
            id="senha"
            type="password"
            autoComplete="current-password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}
        {naoConfirmado && (
          <Button type="button" variant="link" className="h-auto p-0" onClick={reenviarConfirmacao}>
            Reenviar o e-mail de confirmação
          </Button>
        )}
        <Button type="submit" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Button>
        <Button type="button" variant="outline" onClick={entrarComGoogle}>
          Entrar com Google
        </Button>
        <div className="flex justify-between text-sm">
          <Link to="/cadastro" className="underline">
            Criar conta
          </Link>
          <Link to="/esqueci-senha" className="underline">
            Esqueci a senha
          </Link>
        </div>
      </form>
    </TelaCentral>
  )
}
