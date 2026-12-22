import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import type { Tables } from '@/lib/database.types'
import { useEhAdmin, usePodePublicar } from '@/lib/sessao'
import { doCampo, paraCampo, periodo } from '@/lib/datas'
import { nomeDoEvento, tiposDeEvento } from '@/lib/eventos'
import { traduzirErroDados } from '@/lib/erros'
import CartazDoMes from '@/componentes/CartazDoMes'
import ErroAoBuscar from '@/componentes/ErroAoBuscar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Evento = Tables<'eventos'>
type Aberto = { modo: 'ver' | 'editar'; evento: Evento } | { modo: 'novo' } | null

/** Número do mês contado desde o ano 0, para comparar e agrupar. */
const mesDe = (data: string | Date) => {
  const d = new Date(data)
  return d.getFullYear() * 12 + d.getMonth()
}

/** A agenda do mês. Na página Calendário ela é a página inteira e leva o título (h1); no Início é uma parte. */
export default function AgendaDoMes({ comDiasSagrados = false, titulo }: { comDiasSagrados?: boolean; titulo?: string }) {
  const podePublicar = usePodePublicar()
  const ehAdmin = useEhAdmin()
  const qc = useQueryClient()
  const [aberto, setAberto] = useState<Aberto>(null)
  const [atual] = useState(() => mesDe(new Date()))

  const eventos = useQuery({
    queryKey: ['eventos'],
    queryFn: async () => {
      const { data, error } = await supabase.from('eventos').select('*').order('inicio')
      if (error) throw error
      return data
    },
  })

  const apagar = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('eventos').delete().eq('id', id).select('id').single()
      if (error) throw error
    },
    onSuccess: () => {
      toast.success('Evento apagado')
      setAberto(null)
      qc.invalidateQueries({ queryKey: ['eventos'] })
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  // O mês atual aparece sempre; os próximos, quando já têm algum evento.
  const meses = [...new Set([atual, ...(eventos.data ?? []).map((e) => mesDe(e.inicio)).filter((m) => m > atual)])].map(
    (m) => ({ ano: Math.floor(m / 12), mes: m % 12 }),
  )

  return (
    <section id="agenda" tabIndex={-1} className="moldura flex scroll-mt-16 flex-col gap-12 py-12 outline-none lg:py-16">
      {titulo ? (
        <h1 className="font-heading text-display-s font-bold tracking-display">{titulo}</h1>
      ) : (
        <h2 className="sr-only">Agenda do mês</h2>
      )}
      {podePublicar && (
        <Button className="self-end" onClick={() => setAberto({ modo: 'novo' })}>
          Novo evento
        </Button>
      )}
      {eventos.isError && <ErroAoBuscar tentarDeNovo={() => eventos.refetch()} />}

      {meses.map(({ ano, mes }) => (
        <CartazDoMes
          key={`${ano}-${mes}`}
          ano={ano}
          mes={mes}
          comDiasSagrados={comDiasSagrados}
          tituloDeParte={!titulo}
          eventos={(eventos.data ?? []).filter((e) => mesDe(e.inicio) === ano * 12 + mes)}
          aoAbrir={podePublicar ? (evento) => setAberto({ modo: 'ver', evento }) : undefined}
        />
      ))}

      <Dialog open={aberto !== null} onOpenChange={(v) => !v && setAberto(null)}>
        {aberto?.modo === 'ver' && (
          <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="pr-8 leading-snug">
                {nomeDoEvento(aberto.evento)}
              </DialogTitle>
              <DialogDescription>{periodo(aberto.evento.inicio, aberto.evento.fim)}</DialogDescription>
            </DialogHeader>
            {!aberto.evento.publico && (
              <Badge variant="outline" className="justify-self-start">
                Só membros
              </Badge>
            )}
            {aberto.evento.local && <p>Local: {aberto.evento.local}</p>}
            {aberto.evento.descricao && (
              <p className="wrap-anywhere whitespace-pre-line">{aberto.evento.descricao}</p>
            )}
            {podePublicar && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setAberto({ modo: 'editar', evento: aberto.evento })}
                >
                  Editar
                </Button>
                {ehAdmin && (
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={apagar.isPending}
                    onClick={() => {
                      if (window.confirm(`Apagar o evento "${aberto.evento.titulo}"? Não dá para desfazer.`))
                        apagar.mutate(aberto.evento.id)
                    }}
                  >
                    Apagar
                  </Button>
                )}
              </div>
            )}
          </DialogContent>
        )}
        {(aberto?.modo === 'novo' || aberto?.modo === 'editar') && (
          <DialogContent
            className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg"
            onInteractOutside={(e) => e.preventDefault()}
          >
            <DialogHeader>
              <DialogTitle>{aberto.modo === 'novo' ? 'Novo evento' : 'Editar evento'}</DialogTitle>
              <DialogDescription>Aparece na hora no calendário.</DialogDescription>
            </DialogHeader>
            <Formulario evento={aberto.modo === 'editar' ? aberto.evento : null} fechar={() => setAberto(null)} />
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}

function Formulario({ evento, fechar }: { evento: Evento | null; fechar: () => void }) {
  const qc = useQueryClient()
  const [v, setV] = useState({
    titulo: evento?.titulo ?? '',
    tipo: evento?.tipo ?? 'gira',
    inicio: paraCampo(evento?.inicio ?? null),
    fim: paraCampo(evento?.fim ?? null),
    local: evento?.local ?? '',
    descricao: evento?.descricao ?? '',
    publico: evento?.publico ?? true,
  })
  const fimAntesDoInicio = !!v.inicio && !!v.fim && v.fim <= v.inicio

  const salvar = useMutation({
    mutationFn: async () => {
      const dados = {
        titulo: v.titulo.trim(),
        tipo: v.tipo,
        inicio: doCampo(v.inicio),
        fim: v.fim ? doCampo(v.fim) : null,
        local: v.local.trim() || null,
        descricao: v.descricao.trim() || null,
        publico: v.publico,
      }
      const { error } = evento
        ? await supabase.from('eventos').update(dados).eq('id', evento.id).select('id').single()
        : await supabase.from('eventos').insert(dados).select('id').single()
      if (error) throw error
    },
    onSuccess: () => {
      toast.success(evento ? 'Evento atualizado' : 'Evento criado')
      qc.invalidateQueries({ queryKey: ['eventos'] })
      fechar()
    },
    onError: (e) => toast.error(traduzirErroDados(e)),
  })

  function enviar(e: FormEvent) {
    e.preventDefault()
    salvar.mutate()
  }

  return (
    <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
      <div className="grid content-start gap-1.5">
        <Label htmlFor="titulo">Título</Label>
        <Input id="titulo" required value={v.titulo} onChange={(e) => setV({ ...v, titulo: e.target.value })} />
      </div>
      <div className="grid content-start gap-1.5">
        <Label htmlFor="tipo">Tipo</Label>
        <select
          id="tipo"
          className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm"
          value={v.tipo}
          onChange={(e) => setV({ ...v, tipo: e.target.value })}
        >
          {Object.entries(tiposDeEvento).map(([valor, nome]) => (
            <option key={valor} value={valor}>
              {nome}
            </option>
          ))}
        </select>
      </div>
      <div className="grid content-start gap-1.5">
        <Label htmlFor="inicio">Início</Label>
        <Input
          id="inicio"
          type="datetime-local"
          required
          value={v.inicio}
          onChange={(e) => setV({ ...v, inicio: e.target.value })}
        />
      </div>
      <div className="grid content-start gap-1.5">
        <Label htmlFor="fim">Fim (opcional)</Label>
        <Input
          id="fim"
          type="datetime-local"
          aria-invalid={fimAntesDoInicio}
          aria-describedby={fimAntesDoInicio ? 'erro-fim' : undefined}
          value={v.fim}
          onChange={(e) => setV({ ...v, fim: e.target.value })}
        />
        {fimAntesDoInicio && (
          <span id="erro-fim" role="alert" className="text-sm text-red-600">
            O fim precisa ser depois do início.
          </span>
        )}
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="publico">Quem pode ver</Label>
        <select
          id="publico"
          className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm"
          value={v.publico ? 'todos' : 'membros'}
          onChange={(e) => setV({ ...v, publico: e.target.value === 'todos' })}
        >
          <option value="todos">Todos, inclusive visitantes</option>
          <option value="membros">Só membros</option>
        </select>
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="local">Local (opcional)</Label>
        <Input id="local" value={v.local} onChange={(e) => setV({ ...v, local: e.target.value })} />
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="descricao">Descrição (opcional)</Label>
        <Textarea
          id="descricao"
          value={v.descricao}
          onChange={(e) => setV({ ...v, descricao: e.target.value })}
        />
      </div>
      <Button
        type="submit"
        className="sm:col-span-2"
        disabled={salvar.isPending || fimAntesDoInicio || !v.titulo.trim()}
      >
        {salvar.isPending ? 'Salvando…' : evento ? 'Salvar' : 'Criar evento'}
      </Button>
    </form>
  )
}
