import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { useSessao } from '@/lib/sessao'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Status = 'pendente' | 'ativo' | 'bloqueado'

// Pendentes primeiro. (Ordenar pelo texto, como no guia, punha os pendentes por último.)
const ORDEM: Record<string, number> = { pendente: 0, ativo: 1, bloqueado: 2 }

const ETIQUETA: Record<string, { texto: string; variante: 'default' | 'secondary' | 'destructive' }> = {
  pendente: { texto: 'Pendente', variante: 'secondary' },
  ativo: { texto: 'Ativo', variante: 'default' },
  bloqueado: { texto: 'Bloqueado', variante: 'destructive' },
}

const data = (iso: string) => new Date(iso).toLocaleDateString('pt-BR')

export default function Membros() {
  const qc = useQueryClient()
  const { sessao } = useSessao()
  const [escolhas, setEscolhas] = useState<Record<string, number>>({})

  const membros = useQuery({
    queryKey: ['membros'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('perfis')
        .select('id, nome, email, status, cargo_id, consentiu_em, criado_em')
        .order('criado_em', { ascending: false })
      if (error) throw error
      return [...data].sort((a, b) => (ORDEM[a.status] ?? 9) - (ORDEM[b.status] ?? 9))
    },
  })

  const cargos = useQuery({
    queryKey: ['cargos'],
    queryFn: async () => {
      const { data, error } = await supabase.from('cargos').select('id, nome').order('nivel').order('id')
      if (error) throw error
      return data
    },
  })

  const definir = useMutation({
    mutationFn: async (v: { id: string; status: Exclude<Status, 'pendente'>; cargo: number }) => {
      const { error } = await supabase.rpc('definir_membro', { p_usuario: v.id, p_status: v.status, p_cargo: v.cargo })
      if (error) throw error
    },
    onSuccess: (_r, v) => {
      toast.success(v.status === 'bloqueado' ? 'Membro bloqueado' : 'Membro atualizado')
      setEscolhas((atual) => {
        const resto = { ...atual }
        delete resto[v.id]
        return resto
      })
      qc.invalidateQueries({ queryKey: ['membros'] })
      qc.invalidateQueries({ queryKey: ['pendentes'] })
    },
    onError: (e) => toast.error(e.message),
  })

  // Cargo sugerido para quem ainda não tem: Filho. Enquanto a lista de cargos não carrega,
  // os botões ficam desligados (ajuste da Fase 0: nunca aprovar com um cargo "chutado").
  const filho = cargos.data?.find((c) => c.nome === 'Filho')?.id
  const nomeDoCargo = (id: number | null) => cargos.data?.find((c) => c.id === id)?.nome ?? '—'

  if (membros.isPending) return <p className="p-4 text-muted-foreground">Carregando…</p>
  if (membros.isError) return <p className="p-4 text-red-600">Não foi possível carregar a lista de membros.</p>

  return (
    <div className="flex flex-col gap-3 p-4">
      <h1 className="text-2xl font-semibold">Membros</h1>
      {membros.data.length === 0 && <p className="text-muted-foreground">Nenhum cadastro ainda.</p>}
      {membros.data.map((m) => {
        const souEu = m.id === sessao?.user.id
        const cargo = escolhas[m.id] ?? m.cargo_id ?? filho
        const etiqueta = ETIQUETA[m.status] ?? { texto: m.status, variante: 'secondary' as const }
        const ocupado = !cargos.data || cargo === undefined || definir.isPending
        const mudouCargo = m.status === 'ativo' && cargo !== m.cargo_id

        return (
          <div key={m.id} className="flex flex-wrap items-center gap-3 rounded-lg border p-3">
            <div className="min-w-48 flex-1">
              <p className="font-medium">{m.nome || '(sem nome)'}</p>
              <p className="text-sm break-all text-muted-foreground">{m.email}</p>
              <p className="text-xs text-muted-foreground">Cadastro em {data(m.criado_em)}</p>
            </div>
            <div className="flex flex-wrap gap-1">
              <Badge variant={etiqueta.variante}>{etiqueta.texto}</Badge>
              {!m.consentiu_em && <Badge variant="outline">Sem aceite do termo</Badge>}
              {souEu && <Badge variant="outline">Você</Badge>}
            </div>

            {souEu ? (
              // Ninguém mexe no próprio cadastro aqui: evita se bloquear ou perder o cargo de administrador sem querer.
              <span className="text-sm text-muted-foreground">{nomeDoCargo(m.cargo_id)}</span>
            ) : (
              <>
                <select
                  aria-label={`Cargo de ${m.nome || m.email}`}
                  className="h-8 rounded-md border border-input bg-transparent px-2 text-sm"
                  value={cargo ?? ''}
                  disabled={!cargos.data}
                  onChange={(e) => setEscolhas({ ...escolhas, [m.id]: Number(e.target.value) })}
                >
                  {!cargos.data && <option value="">Carregando…</option>}
                  {cargos.data?.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
                <Button
                  size="sm"
                  disabled={ocupado || (m.status === 'ativo' && !mudouCargo)}
                  onClick={() => definir.mutate({ id: m.id, status: 'ativo', cargo: cargo! })}
                >
                  {m.status === 'ativo' ? 'Salvar cargo' : m.status === 'bloqueado' ? 'Reativar' : 'Aprovar'}
                </Button>
                {m.status !== 'bloqueado' && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={ocupado}
                    onClick={() => {
                      if (window.confirm(`Bloquear ${m.nome || m.email}? A pessoa perde o acesso até ser reativada.`))
                        definir.mutate({ id: m.id, status: 'bloqueado', cargo: cargo! })
                    }}
                  >
                    Bloquear
                  </Button>
                )}
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
