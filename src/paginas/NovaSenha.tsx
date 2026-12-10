import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { useSessao } from '@/lib/sessao'
import { traduzirErroAuth } from '@/lib/erros'
import { Carregando } from '@/componentes/Guardas'
import TelaCentral from '@/componentes/TelaCentral'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const esquema = z
  .object({
    senha: z.string().min(8, 'Use pelo menos 8 caracteres'),
    repetir: z.string(),
  })
  .refine((d) => d.senha === d.repetir, { error: 'As senhas não são iguais', path: ['repetir'] })
type Dados = z.infer<typeof esquema>

export default function NovaSenha() {
  const { sessao, carregando } = useSessao()
  const navegar = useNavigate()
  const [erro, setErro] = useState('')
  const { register, handleSubmit, formState } = useForm<Dados>({
    resolver: zodResolver(esquema),
    defaultValues: { senha: '', repetir: '' },
  })

  // O link do e-mail abre esta tela já com uma sessão de recuperação. Sem ela, o link venceu ou já foi usado.
  if (carregando) return <Carregando />
  if (!sessao) {
    return (
      <TelaCentral titulo="Link vencido">
        <div className="flex flex-col gap-4 text-sm">
          <p>Este link expirou ou já foi usado. Peça um novo.</p>
          <Link to="/esqueci-senha" className="text-center underline">
            Pedir um novo link
          </Link>
        </div>
      </TelaCentral>
    )
  }

  async function salvar(dados: Dados) {
    setErro('')
    const { error } = await supabase.auth.updateUser({ password: dados.senha })
    if (error) setErro(traduzirErroAuth(error))
    else {
      toast.success('Senha alterada.')
      navegar('/', { replace: true })
    }
  }

  return (
    <TelaCentral titulo="Nova senha">
      <form onSubmit={handleSubmit(salvar)} className="flex flex-col gap-4" noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="senha">Nova senha</Label>
          <Input id="senha" type="password" autoComplete="new-password" {...register('senha')} />
          {formState.errors.senha && <span className="text-sm text-red-600">{formState.errors.senha.message}</span>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="repetir">Repita a nova senha</Label>
          <Input id="repetir" type="password" autoComplete="new-password" {...register('repetir')} />
          {formState.errors.repetir && <span className="text-sm text-red-600">{formState.errors.repetir.message}</span>}
        </div>
        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}
        <Button type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? 'Salvando…' : 'Salvar nova senha'}
        </Button>
      </form>
    </TelaCentral>
  )
}
