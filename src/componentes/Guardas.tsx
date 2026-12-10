import { Navigate, Outlet, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { sair, usePerfil, useSessao } from '@/lib/sessao'

export const Carregando = () => <p className="p-6 text-muted-foreground">Carregando…</p>

function ErroAoCarregar({ tentarDeNovo }: { tentarDeNovo: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3 p-6">
      <p>Não foi possível carregar o seu cadastro. Verifique a internet.</p>
      <Button onClick={tentarDeNovo}>Tentar de novo</Button>
      <Button variant="ghost" onClick={() => sair()}>
        Sair
      </Button>
    </div>
  )
}

/** Só passa quem entrou, aceitou o termo e foi aprovado. */
export function RotaProtegida() {
  const { sessao, carregando } = useSessao()
  const perfil = usePerfil()
  const local = useLocation()

  if (carregando) return <Carregando />
  // Guarda o endereço pedido, para voltar a ele depois de entrar.
  if (!sessao) return <Navigate to="/entrar" replace state={{ de: local.pathname + local.search }} />
  if (perfil.isPending) return <Carregando />
  if (perfil.isError) return <ErroAoCarregar tentarDeNovo={() => perfil.refetch()} />
  if (!perfil.data.consentiu_em) return <Navigate to="/consentimento" replace />
  if (perfil.data.status !== 'ativo') return <Navigate to="/aguardando" replace />
  return <Outlet />
}

/** Telas de quem ainda não entrou (entrar, cadastro, esqueci a senha). Quem já entrou (ou acabou de
 * entrar) vai para a página que tinha pedido antes do login, ou para o início. */
export function SoVisitante() {
  const { sessao, carregando } = useSessao()
  const local = useLocation()
  if (carregando) return <Carregando />
  const de = (local.state as { de?: string } | null)?.de ?? '/'
  return sessao ? <Navigate to={de} replace /> : <Outlet />
}

export function SoHierarquia() {
  const { data } = usePerfil()
  return data?.cargo?.pode_publicar || data?.cargo?.eh_admin ? <Outlet /> : <Navigate to="/" replace />
}

export function SoAdmin() {
  const { data } = usePerfil()
  return data?.cargo?.eh_admin ? <Outlet /> : <Navigate to="/" replace />
}
