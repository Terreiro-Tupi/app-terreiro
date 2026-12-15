import { createContext, useContext } from 'react'
import type { Session } from '@supabase/supabase-js'
import { useQuery } from '@tanstack/react-query'
import { supabase } from './supabase'

export type Contexto = { sessao: Session | null; carregando: boolean }
export const SessaoContext = createContext<Contexto>({ sessao: null, carregando: true })

export const useSessao = () => useContext(SessaoContext)

export function usePerfil() {
  const { sessao } = useSessao()
  const id = sessao?.user.id
  return useQuery({
    queryKey: ['perfil', id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('perfis')
        .select('id, nome, status, consentiu_em, cargo:cargos(nome, nivel, pode_publicar, eh_admin)')
        .eq('id', id!)
        .single()
      if (error) throw error
      return data
    },
  })
}

/** Hierarquia, pai de santo e administrador. É só para mostrar ou esconder botões: quem barra de verdade é o banco (RLS). */
export function usePodePublicar() {
  const { data } = usePerfil()
  return !!(data?.cargo?.pode_publicar || data?.cargo?.eh_admin)
}

export function useEhAdmin() {
  const { data } = usePerfil()
  return !!data?.cargo?.eh_admin
}

/** Sai só deste aparelho. O padrão do Supabase ("global") desconectaria todos os aparelhos da pessoa. */
export function sair() {
  return supabase.auth.signOut({ scope: 'local' })
}

/** Endereço de volta para os links de e-mail e do Google. Termina em "/" para casar com as
 * Redirect URLs do Supabase (".../**"); sem a barra, o Supabase mandaria para o site oficial. */
export const enderecoDoSite = (caminho = '/') => `${window.location.origin}${caminho}`
