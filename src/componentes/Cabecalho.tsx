import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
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

// O menu de todos, com ou sem login.
const PAGINAS = [
  { para: '/', nome: 'Início' },
  { para: '/sobre', nome: 'Sobre' },
  { para: '/calendario', nome: 'Calendário' },
  { para: '/saberes', nome: 'Saberes' },
  { para: '/acervo', nome: 'Acervo' },
]

const estilo = (ativo: boolean) =>
  cn(
    'flex min-h-11 items-center gap-1 px-4 font-bold outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white lg:min-h-10',
    ativo && 'bg-white/20 hover:bg-white/20',
  )

export default function Cabecalho() {
  const { sessao, carregando } = useSessao()
  const { data: perfil } = usePerfil()
  const ehAdmin = useEhAdmin()
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)

  // O que só aparece para quem entrou. Novas opções dos membros entram aqui.
  const paginasDoMembro = [
    ...(perfil?.status === 'ativo' ? [{ para: '/avisos', nome: 'Avisos' }] : []),
    ...(ehAdmin ? [{ para: '/membros', nome: 'Membros' }] : []),
  ]
  const primeiroNome = perfil?.nome.trim().split(/\s+/)[0] || 'Minha conta'

  return (
    <header
      className="sticky top-0 z-40 bg-primary text-primary-foreground"
      onKeyDown={(e) => e.key === 'Escape' && fechar()}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3 focus:text-foreground"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          to="/"
          onClick={fechar}
          className="flex min-h-11 items-center gap-2.5 text-lg leading-tight font-bold outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <img src={emblema} width={176} height={176} alt="" className="size-11" />
          Filhos de Tupinambá
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {PAGINAS.map((p) => (
            <NavLink key={p.para} to={p.para} end={p.para === '/'} className={({ isActive }) => estilo(isActive)}>
              {p.nome}
            </NavLink>
          ))}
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
          {[...PAGINAS, ...paginasDoMembro].map((p) => (
            <NavLink
              key={p.para}
              to={p.para}
              end={p.para === '/'}
              onClick={fechar}
              className={({ isActive }) => estilo(isActive)}
            >
              {p.nome}
            </NavLink>
          ))}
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
