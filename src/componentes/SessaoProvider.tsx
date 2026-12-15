import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { SessaoContext } from '@/lib/sessao'

export function SessaoProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient()
  const [sessao, setSessao] = useState<Session | null>(null)
  const [carregando, setCarregando] = useState(true)
  const quem = useRef<string | null | undefined>(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      setCarregando(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_evento, nova) => {
      const id = nova?.user.id ?? null
      // Ao entrar ou sair, apaga os dados guardados em memória. Num aparelho compartilhado, a próxima pessoa
      // não vê o que a anterior via; e quem acabou de entrar não fica com as listas de visitante.
      if (quem.current !== undefined && quem.current !== id) qc.clear()
      quem.current = id
      setSessao(nova)
    })
    return () => data.subscription.unsubscribe()
  }, [qc])

  return (
    <SessaoContext.Provider value={{ sessao, carregando }}>
      {/* A key recomeça as páginas abertas quando a pessoa muda. O endereço continua o mesmo. */}
      <Fragment key={sessao?.user.id ?? 'visitante'}>{children}</Fragment>
    </SessaoContext.Provider>
  )
}
