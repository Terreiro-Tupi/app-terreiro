import { Suspense } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router'
import { cn } from 'cn'
import { usePerfil } from '@/lib/sessao'
import { useRolagem } from '@/lib/rolagem'
import Cabecalho from '@/componentes/Cabecalho'
import { Carregando } from '@/componentes/Guardas'
import ErroDePagina from '@/componentes/ErroDePagina'

// Páginas que abrem mesmo para quem entrou e ainda não aceitou o termo.
const SEM_ACEITE = ['/consentimento', '/privacidade', '/nova-senha']

/** Moldura de todo o site, para visitantes e para quem entrou. */
export default function Layout() {
  const { data: perfil } = usePerfil()
  const { pathname } = useLocation()
  useRolagem()

  // Quem entra pelo Google ainda não aceitou o termo: pede antes de qualquer página, inclusive as abertas.
  if (perfil && !perfil.consentiu_em && !SEM_ACEITE.includes(pathname)) return <Navigate to="/consentimento" replace />

  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecalho />
      {/* A página inicial e o calendário definem a própria largura. */}
      <main
        id="conteudo"
        tabIndex={-1}
        className={cn('flex-1 outline-none', !['/', '/calendario'].includes(pathname) && 'mx-auto w-full max-w-5xl')}
      >
        {/* A key faz o aviso de erro sumir ao mudar de página. */}
        <ErroDePagina key={pathname}>
          <Suspense fallback={<Carregando />}>
            <Outlet />
          </Suspense>
        </ErroDePagina>
      </main>
      <footer className="border-t p-4 text-center text-sm text-muted-foreground">
        Terreiro de Umbanda Filhos de Tupinambá ·{' '}
        <Link to="/privacidade" className="underline">
          Política de Privacidade
        </Link>
      </footer>
    </div>
  )
}
