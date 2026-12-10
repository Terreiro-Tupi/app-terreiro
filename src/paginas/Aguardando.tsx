import { Navigate } from 'react-router'
import { sair, usePerfil, useSessao } from '@/lib/sessao'
import { Carregando } from '@/componentes/Guardas'
import TelaCentral from '@/componentes/TelaCentral'
import { Button } from '@/components/ui/button'

export default function Aguardando() {
  const { sessao, carregando } = useSessao()
  const perfil = usePerfil()

  if (carregando) return <Carregando />
  if (!sessao) return <Navigate to="/entrar" replace />
  if (perfil.isPending) return <Carregando />
  if (perfil.data && !perfil.data.consentiu_em) return <Navigate to="/consentimento" replace />
  if (perfil.data?.status === 'ativo') return <Navigate to="/" replace />

  const bloqueado = perfil.data?.status === 'bloqueado'

  return (
    <TelaCentral titulo={bloqueado ? 'Acesso suspenso' : 'Cadastro recebido'}>
      <div className="flex flex-col gap-4 text-sm">
        {bloqueado ? (
          <p>Seu acesso ao app está suspenso. Se achar que é um engano, fale com a administração do terreiro.</p>
        ) : (
          <>
            <p>Seu acesso será liberado assim que o cadastro for aprovado.</p>
            <Button variant="outline" disabled={perfil.isFetching} onClick={() => perfil.refetch()}>
              {perfil.isFetching ? 'Verificando…' : 'Já fui aprovado? Verificar'}
            </Button>
          </>
        )}
        <Button variant="ghost" onClick={() => sair()}>
          Sair
        </Button>
      </div>
    </TelaCentral>
  )
}
