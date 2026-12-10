import { Link, NavLink, Outlet } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { sair, usePerfil } from '@/lib/sessao'

export default function Layout() {
  const { data: perfil } = usePerfil()
  const ehAdmin = !!perfil?.cargo?.eh_admin
  const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'font-semibold underline' : 'hover:underline')

  // Quantos cadastros esperam aprovação: aparece ao lado de "Membros", só para o administrador.
  const pendentes = useQuery({
    queryKey: ['pendentes'],
    enabled: ehAdmin,
    queryFn: async () => {
      const { count, error } = await supabase
        .from('perfis')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pendente')
      if (error) throw error
      return count ?? 0
    },
  })

  return (
    <div className="min-h-dvh">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 p-3">
          <Link to="/" className="font-semibold">
            Terreiro Filhos de Tupinambá
          </Link>
          <Button size="sm" variant="ghost" className="ml-auto sm:order-last" onClick={() => sair()}>
            Sair
          </Button>
          <nav className="flex w-full flex-wrap items-center gap-3 text-sm sm:w-auto">
            <NavLink to="/" end className={link}>
              Avisos
            </NavLink>
            <NavLink to="/agenda" className={link}>
              Agenda
            </NavLink>
            <NavLink to="/acervo" className={link}>
              Acervo
            </NavLink>
            <NavLink to="/galeria" className={link}>
              Galeria
            </NavLink>
            {ehAdmin && (
              <NavLink to="/membros" className={link}>
                Membros
                {!!pendentes.data && (
                  <Badge className="ml-1" aria-label={`${pendentes.data} aguardando aprovação`}>
                    {pendentes.data}
                  </Badge>
                )}
              </NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl">
        <Outlet />
      </main>
    </div>
  )
}
