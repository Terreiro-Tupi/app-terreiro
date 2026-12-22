import { Suspense } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router'
import { cn } from 'cn'
import { CASA } from '@/lib/casa'
import { usePerfil } from '@/lib/sessao'
import { useRolagem } from '@/lib/rolagem'
import Cabecalho from '@/componentes/Cabecalho'
import { Carregando } from '@/componentes/Guardas'
import ErroDePagina from '@/componentes/ErroDePagina'
import emblema from '@/assets/emblema.webp'

// Páginas que abrem mesmo para quem entrou e ainda não aceitou o termo.
const SEM_ACEITE = ['/consentimento', '/privacidade', '/nova-senha']

/** As páginas abertas definem a própria largura (a moldura, igual à do cabeçalho). As outras ficam numa coluna. */
const larguraPropria = (pathname: string) =>
  ['/', '/calendario', '/saberes', '/acervo', '/privacidade'].includes(pathname) ||
  (/^\/saberes\/[^/]+$/.test(pathname) && pathname !== '/saberes/novo')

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
        className={cn('flex-1 outline-none', !larguraPropria(pathname) && 'mx-auto w-full max-w-5xl')}
      >
        {/* A key faz o aviso de erro sumir ao mudar de página. */}
        <ErroDePagina key={pathname}>
          <Suspense fallback={<Carregando />}>
            <Outlet />
          </Suspense>
        </ErroDePagina>
      </main>
      <footer className="bg-primary text-primary-foreground">
        <div className="moldura flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 font-heading text-lg leading-tight font-bold">
            <img src={emblema} width={176} height={176} alt="" className="size-10 shrink-0" />
            {CASA.nome}
          </p>
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`https://www.instagram.com/${CASA.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline focus-visible:outline-white"
            >
              Instagram
            </a>
            <Link to="/privacidade" className="underline-offset-4 hover:underline focus-visible:outline-white">
              Política de Privacidade
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
