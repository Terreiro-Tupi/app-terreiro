import { useEffect, useState } from 'react'
import { Link, NavLink, matchPath, useLocation, useNavigate } from 'react-router'
import { ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react'
import { cn } from 'cn'
import emblema from '@/assets/emblema.webp'
import { sair, useEhAdmin, usePerfil, useSessao } from '@/lib/sessao'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type Pagina = { para: string; nome: string; parte?: string }

// O menu de todos, com ou sem login. As que têm "parte" são âncoras da página inicial.
const PAGINAS: Pagina[] = [
  { para: '/', nome: 'Início', parte: 'topo' },
  { para: '/#sobre', nome: 'Sobre', parte: 'sobre' },
  { para: '/calendario', nome: 'Calendário' },
  { para: '/saberes', nome: 'Saberes' },
  { para: '/acervo', nome: 'Acervo' },
]

const estilo = (ativo: boolean) =>
  cn(
    'flex min-h-11 items-center gap-1 px-4 font-bold outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white lg:min-h-10',
    ativo && 'bg-white/20 hover:bg-white/20',
  )

/** A parte da página inicial que está na tela, para marcar no menu enquanto a pessoa rola. */
function useParteNaTela(pathname: string) {
  const [parte, setParte] = useState('topo')
  useEffect(() => {
    if (pathname !== '/') return
    // A última parte que já passou de um terço da altura da tela. Procura as partes a cada medida, porque
    // "Últimos textos" só aparece depois que os textos chegam do banco.
    const medir = () => {
      const partes = [...document.querySelectorAll('main > section[id]')]
      setParte(partes.findLast((s) => s.getBoundingClientRect().top <= window.innerHeight / 3)?.id ?? 'topo')
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [pathname])
  return parte
}

export default function Cabecalho() {
  const { sessao, carregando } = useSessao()
  const { data: perfil } = usePerfil()
  const ehAdmin = useEhAdmin()
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  const parte = useParteNaTela(pathname)

  const item = (p: Pagina) => {
    const ativo = p.parte
      ? pathname === '/' && parte === p.parte
      : !!matchPath({ path: p.para, end: false }, pathname)
    return (
      <Link
        key={p.para}
        to={p.para}
        onClick={fechar}
        aria-current={ativo ? (p.parte ? 'location' : 'page') : undefined}
        className={estilo(ativo)}
      >
        {p.nome}
      </Link>
    )
  }

  // O que só aparece para quem entrou. Novas opções dos membros entram aqui.
  const paginasDoMembro: Pagina[] = [
    ...(perfil?.status === 'ativo' ? [{ para: '/avisos', nome: 'Avisos' }] : []),
    ...(ehAdmin ? [{ para: '/membros', nome: 'Membros' }] : []),
  ]
  const primeiroNome = perfil?.nome.trim().split(/\s+/)[0] || 'Minha conta'

  return (
    <header
      // A sombra da mesma cor, para cima, cobre a linha de 1 px que aparece quando a rolagem para num meio pixel.
      className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-[0_-2px_0_var(--primary)]"
      onKeyDown={(e) => e.key === 'Escape' && fechar()}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3 focus:text-foreground focus-visible:outline-white"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          to="/"
          onClick={fechar}
          className="flex min-h-11 items-center gap-2.5 font-heading text-xl leading-tight font-bold outline-none focus-visible:ring-2 focus-visible:ring-white xl:-ml-12 2xl:-ml-32"
        >
          <img src={emblema} width={176} height={176} alt="" className="size-11" />
          Filhos de Tupinambá
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {PAGINAS.map(item)}
          {sessao ? (
            <DropdownMenu>
              <DropdownMenuTrigger className={estilo(paginasDoMembro.some((p) => p.para === pathname))}>
                <span className="max-w-32 truncate">{primeiroNome}</span>
                <ChevronDownIcon className="size-4" aria-hidden />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {paginasDoMembro.map((p) => (
                  <DropdownMenuItem key={p.para} onSelect={() => navegar(p.para)}>
                    {p.nome}
                  </DropdownMenuItem>
                ))}
                {paginasDoMembro.length > 0 && <DropdownMenuSeparator />}
                <DropdownMenuItem onSelect={() => sair()}>Sair</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            // Enquanto o site confere se a pessoa já entrou, o lugar fica reservado, sem piscar "Login".
            <NavLink
              to="/entrar"
              className={({ isActive }) => cn(estilo(isActive || pathname === '/cadastro'), carregando && 'invisible')}
            >
              Login/Cadastro
            </NavLink>
          )}
        </nav>

        <button
          type="button"
          className="flex size-11 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <XIcon aria-hidden /> : <MenuIcon aria-hidden />}
        </button>
      </div>

      {aberto && (
        <nav
          id="menu-celular"
          aria-label="Principal"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/20 pb-2 lg:hidden"
        >
          {[...PAGINAS, ...paginasDoMembro].map(item)}
          <div className="mt-2 border-t border-white/20 pt-2">
            {sessao ? (
              <button
                type="button"
                className={cn(estilo(false), 'w-full text-left')}
                onClick={() => {
                  fechar()
                  sair()
                }}
              >
                Sair{perfil?.nome ? ` (${primeiroNome})` : ''}
              </button>
            ) : (
              <NavLink
                to="/entrar"
                onClick={fechar}
                className={({ isActive }) => estilo(isActive || pathname === '/cadastro')}
              >
                Login/Cadastro
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
