import { useState } from 'react'
import { Link } from 'react-router'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '@/lib/supabase'
import { enderecoDoSite } from '@/lib/sessao'
import { traduzirErroAuth } from '@/lib/erros'
import TelaCentral from '@/componentes/TelaCentral'
import TextoConsentimento from '@/componentes/TextoConsentimento'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const esquema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome'),
  email: z.email('E-mail inválido'),
  senha: z.string().min(8, 'Use pelo menos 8 caracteres'),
  consentiu: z.boolean().refine((v) => v, { error: 'É preciso aceitar para continuar' }),
})
type Dados = z.infer<typeof esquema>

export default function Cadastro() {
  const [enviado, setEnviado] = useState(false)
  const [erro, setErro] = useState('')
  const { register, handleSubmit, control, formState } = useForm<Dados>({
    resolver: zodResolver(esquema),
    defaultValues: { nome: '', email: '', senha: '', consentiu: false },
  })

  async function cadastrar(dados: Dados) {
    setErro('')
    const { data, error } = await supabase.auth.signUp({
      email: dados.email,
      password: dados.senha,
      options: {
        emailRedirectTo: enderecoDoSite('/'),
        // O gatilho do banco (Fase 6) grava o nome e a data do aceite a partir destes dados.
        data: { nome: dados.nome, consentiu: 'sim' },
      },
    })
    if (error) setErro(traduzirErroAuth(error))
    // Sem confirmação de e-mail (decisão de 11/12), o Supabase já devolve a sessão: a guarda SoVisitante
    // percebe e leva para "Cadastro recebido". A tela abaixo só aparece se a confirmação for religada no painel.
    else if (!data.session) setEnviado(true)
  }

  if (enviado) {
    return (
      <TelaCentral titulo="Confira seu e-mail">
        <div className="flex flex-col gap-4 text-sm">
          <p>
            Enviamos um link de confirmação para o seu e-mail. Confira também a caixa de spam. Depois de confirmar,
            aguarde a aprovação do seu cadastro.
          </p>
          <Link to="/entrar" className="text-center underline">
            Voltar para Entrar
          </Link>
        </div>
      </TelaCentral>
    )
  }

  return (
    <TelaCentral titulo="Criar conta">
      <form onSubmit={handleSubmit(cadastrar)} className="flex flex-col gap-4" noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="nome">Nome</Label>
          <Input id="nome" autoComplete="name" aria-invalid={!!formState.errors.nome} {...register('nome')} />
          {formState.errors.nome && <span className="text-sm text-red-600">{formState.errors.nome.message}</span>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!formState.errors.email}
            {...register('email')}
          />
          {formState.errors.email && <span className="text-sm text-red-600">{formState.errors.email.message}</span>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="senha">Senha</Label>
          <Input
            id="senha"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!formState.errors.senha}
            {...register('senha')}
          />
          {formState.errors.senha && <span className="text-sm text-red-600">{formState.errors.senha.message}</span>}
        </div>
        <div className="flex items-start gap-2">
          <Controller
            control={control}
            name="consentiu"
            render={({ field }) => (
              <Checkbox
                id="consentiu"
                ref={field.ref}
                className="mt-0.5"
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
                onBlur={field.onBlur}
                aria-invalid={!!formState.errors.consentiu}
              />
            )}
          />
          <Label htmlFor="consentiu" className="text-sm leading-snug font-normal">
            <span>
              <TextoConsentimento />
            </span>
          </Label>
        </div>
        {formState.errors.consentiu && <span className="text-sm text-red-600">{formState.errors.consentiu.message}</span>}
        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}
        <Button type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? 'Criando…' : 'Criar conta'}
        </Button>
        <Link to="/entrar" className="text-center text-sm underline">
          Já tenho conta
        </Link>
      </form>
    </TelaCentral>
  )
}
