import type { AuthError } from '@supabase/supabase-js'

const MENSAGENS: Record<string, string> = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed:
    'Seu e-mail ainda não foi confirmado. Abra o link que enviamos (confira também a caixa de spam).',
  user_already_exists: 'Já existe uma conta com este e-mail. Tente entrar ou use "Esqueci a senha".',
  email_exists: 'Já existe uma conta com este e-mail. Tente entrar ou use "Esqueci a senha".',
  weak_password: 'Senha fraca. Use pelo menos 8 caracteres, misturando letras e números.',
  same_password: 'A nova senha precisa ser diferente da atual.',
  email_address_invalid: 'E-mail inválido.',
  validation_failed: 'Confira os dados digitados.',
  over_email_send_rate_limit: 'Muitos e-mails enviados em pouco tempo. Espere alguns minutos e tente de novo.',
  over_request_rate_limit: 'Muitas tentativas em pouco tempo. Espere alguns minutos e tente de novo.',
  signup_disabled: 'Novos cadastros estão desativados no momento.',
  otp_expired: 'O link expirou ou já foi usado. Peça um novo.',
  session_not_found: 'Sua sessão expirou. Entre de novo.',
  session_expired: 'Sua sessão expirou. Entre de novo.',
}

/** Traduz os erros de login e cadastro do Supabase, que vêm em inglês. */
export function traduzirErroAuth(erro: AuthError | null): string {
  if (!erro) return ''
  if (erro.code && MENSAGENS[erro.code]) return MENSAGENS[erro.code]
  if (erro.name === 'AuthRetryableFetchError') return 'Sem conexão com o servidor. Verifique a internet e tente de novo.'
  console.error(erro)
  return 'Não foi possível concluir agora. Tente de novo em instantes.'
}

/** Traduz os erros ao ler ou gravar no banco. */
export function traduzirErroDados(erro: Error & { code?: string }): string {
  // 42501: o RLS recusou. PGRST116: o RLS escondeu a linha, então nada foi alterado.
  if (erro.code === '42501' || erro.code === 'PGRST116') return 'Você não tem permissão para fazer isso.'
  if (/failed to fetch|networkerror|load failed/i.test(erro.message))
    return 'Sem conexão com o servidor. Verifique a internet e tente de novo.'
  console.error(erro)
  return 'Não foi possível concluir agora. Tente de novo em instantes.'
}
