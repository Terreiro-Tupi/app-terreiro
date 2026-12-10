import { useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { SessaoContext } from '@/lib/sessao'

export function SessaoProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient()
  const [sessao, setSessao] = useState<Session | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      setCarregando(false)
    })
    const { data } = supabase.auth.onAuthStateChange((evento, nova) => {
      setSessao(nova)
      // Ao sair, apaga os dados guardados em memória: num aparelho compartilhado,
      // a próxima pessoa não pode ver, nem por um instante, o que a anterior via.
      if (evento === 'SIGNED_OUT') qc.clear()
    })
    return () => data.subscription.unsubscribe()
  }, [qc])

  return <SessaoContext.Provider value={{ sessao, carregando }}>{children}</SessaoContext.Provider>
}
