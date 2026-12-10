import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { sair, usePerfil, useSessao } from '@/lib/sessao'
import { Carregando } from '@/componentes/Guardas'
import TelaCentral from '@/componentes/TelaCentral'
import TextoConsentimento from '@/componentes/TextoConsentimento'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

/** Aparece para quem entrou pelo Google: o cadastro por formulário já registra o aceite. */
export default function Consentimento() {
  const { sessao, carregando } = useSessao()
  const perfil = usePerfil()
  const qc = useQueryClient()
  const navegar = useNavigate()
  const [aceito, setAceito] = useState(false)
  const [salvando, setSalvando] = useState(false)

  if (carregando) return <Carregando />
  if (!sessao) return <Navigate to="/entrar" replace />
  if (perfil.isPending) return <Carregando />
  if (perfil.data?.consentiu_em) return <Navigate to="/" replace />

  async function confirmar() {
    setSalvando(true)
    const { error } = await supabase
      .from('perfis')
      .update({ consentiu_em: new Date().toISOString() })
      .eq('id', sessao!.user.id)
    setSalvando(false)
    if (error) {
      toast.error('Não foi possível registrar o aceite. Tente de novo.')
      return
    }
    await qc.invalidateQueries({ queryKey: ['perfil'] })
    navegar('/', { replace: true })
  }

  return (
    <TelaCentral titulo="Antes de continuar">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-2">
          <Checkbox id="aceito" className="mt-0.5" checked={aceito} onCheckedChange={(v) => setAceito(v === true)} />
          <Label htmlFor="aceito" className="text-sm leading-snug font-normal">
            <span>
              <TextoConsentimento />
            </span>
          </Label>
        </div>
        <Button disabled={!aceito || salvando} onClick={confirmar}>
          Continuar
        </Button>
        <Button variant="ghost" onClick={() => sair()}>
          Não aceito, sair
        </Button>
      </div>
    </TelaCentral>
  )
}
