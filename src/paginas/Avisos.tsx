import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { useEhAdmin, usePodePublicar } from '@/lib/sessao'
import { dataCurta } from '@/lib/datas'
import { traduzirErroDados } from '@/lib/erros'
import { Carregando } from '@/componentes/Guardas'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Aviso = { id: string; titulo: string; corpo: string; fixado: boolean; publicado_em: string }

export default function Avisos() {
  const podePublicar = usePodePublicar()
  const ehAdmin = useEhAdmin()
  const qc = useQueryClient()
  // 'novo' abre o formulário vazio; um aviso abre o formulário para editar.
  const [aberto, setAberto] = useState<Aviso | 'novo' | null>(null)

  const avisos = useQuery({
    queryKey: ['avisos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('avisos')
        .select('id, titulo, corpo, fixado, publicado_em')
        .order('fixado', { ascending: false })
        .order('publicado_em', { ascending: false })
        .limit(50)
      if (error) throw error
      return data
    },
  })

  const apagar = useMutation({
    mutationFn: async (id: string) => {
      // O .select().single() faz a recusa do banco virar erro; sem ele, "apagar" sem permissão pareceria ter dado certo.
      const { error } = await supabase.from('avisos').delete().eq('id', id).select('id').single()
      if (error) throw error
    },
    onSuccess: () => {
      toast.success('Aviso apagado')
      qc.invalidateQueries({ queryKey: ['avisos'] })
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Avisos</h1>
        {podePublicar && <Button onClick={() => setAberto('novo')}>Novo aviso</Button>}
      </div>

      {avisos.isPending && <Carregando />}
      {avisos.isError && <ErroAoBuscar tentarDeNovo={() => avisos.refetch()} />}
      {avisos.data?.length === 0 && <p className="text-muted-foreground">Nenhum aviso por enquanto.</p>}
      {avisos.data?.map((a) => (
        <Card key={a.id}>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              <h2>{a.titulo}</h2>
              {a.fixado && <Badge>Fixado</Badge>}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{dataCurta(a.publicado_em)}</p>
          </CardHeader>
          <CardContent className="wrap-anywhere whitespace-pre-line">{a.corpo}</CardContent>
          {podePublicar && (
            <CardContent className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setAberto(a)}>
                Editar
              </Button>
              {ehAdmin && (
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={apagar.isPending}
                  onClick={() => {
                    if (window.confirm(`Apagar o aviso "${a.titulo}"? Não dá para desfazer.`)) apagar.mutate(a.id)
                  }}
                >
                  Apagar
                </Button>
              )}
            </CardContent>
          )}
        </Card>
      ))}

      <Dialog open={aberto !== null} onOpenChange={(v) => !v && setAberto(null)}>
        {/* Tocar fora não fecha: evita perder o texto sem querer. */}
        <DialogContent
          className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>{aberto === 'novo' ? 'Novo aviso' : 'Editar aviso'}</DialogTitle>
            <DialogDescription>Aparece na hora para quem entrou no site. Visitantes não veem.</DialogDescription>
          </DialogHeader>
          {aberto && <Formulario aviso={aberto === 'novo' ? null : aberto} fechar={() => setAberto(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Formulario({ aviso, fechar }: { aviso: Aviso | null; fechar: () => void }) {
  const qc = useQueryClient()
  const [titulo, setTitulo] = useState(aviso?.titulo ?? '')
  const [corpo, setCorpo] = useState(aviso?.corpo ?? '')
  const [fixado, setFixado] = useState(aviso?.fixado ?? false)

  const salvar = useMutation({
    mutationFn: async () => {
      const dados = { titulo: titulo.trim(), corpo: corpo.trim(), fixado }
      const { data, error } = aviso
        ? await supabase.from('avisos').update(dados).eq('id', aviso.id).select('id').single()
        : await supabase.from('avisos').insert(dados).select('id').single()
      if (error) throw error
      return data
    },
    onSuccess: () => {
      toast.success(aviso ? 'Aviso atualizado' : 'Aviso publicado')
      qc.invalidateQueries({ queryKey: ['avisos'] })
      fechar()
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  function enviar(e: FormEvent) {
    e.preventDefault()
    salvar.mutate()
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="titulo">Título</Label>
        <Input id="titulo" required value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="corpo">Texto</Label>
        <Textarea id="corpo" className="min-h-32" required value={corpo} onChange={(e) => setCorpo(e.target.value)} />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="fixado" checked={fixado} onCheckedChange={(v) => setFixado(v === true)} />
        <Label htmlFor="fixado">Fixar no topo</Label>
      </div>
      <Button type="submit" disabled={salvar.isPending || !titulo.trim() || !corpo.trim()}>
        {salvar.isPending ? 'Salvando…' : aviso ? 'Salvar' : 'Publicar'}
      </Button>
    </form>
  )
}
