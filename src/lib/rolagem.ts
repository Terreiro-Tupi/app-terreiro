import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType, type Location } from 'react-router'

// Onde a pessoa estava em cada página do histórico, para o botão voltar.
const posicoes = new Map<string, number>()

/** Rolagem ao navegar. Início e Sobre são partes de uma página só, e o menu leva a elas por âncora (/#sobre).
 * Trocar de página começa do topo; o botão voltar retoma a posição em que a pessoa estava. */
export function useRolagem() {
  const local = useLocation()
  const tipo = useNavigationType()
  const anterior = useRef<Location | null>(null)

  // O navegador não move a página sozinho ao voltar (o Chrome levaria ao começo da âncora, e não à posição de
  // antes). Ao recarregar ou sair, ele volta a cuidar disso.
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    const devolver = () => {
      history.scrollRestoration = 'auto'
    }
    window.addEventListener('pagehide', devolver)
    return () => window.removeEventListener('pagehide', devolver)
  }, [])

  useLayoutEffect(() => {
    const antes = anterior.current
    if (antes === local) return
    anterior.current = local

    const mesmaPagina = antes?.pathname === local.pathname
    // Só mudou o filtro (mini menu de Saberes): fica onde está.
    if (mesmaPagina && antes.search !== local.search) return

    const parte = local.hash ? document.getElementById(local.hash.slice(1)) : null
    if (tipo === 'POP') {
      if (antes) window.scrollTo(0, posicoes.get(local.key) ?? 0)
      // Primeiro acesso, por um link com âncora. Sem âncora, o próprio navegador cuida.
      else parte?.scrollIntoView()
      return
    }

    // Desliza só dentro da mesma página, e respeita quem pediu menos movimento no aparelho.
    const desliza = mesmaPagina && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = desliza ? 'smooth' : 'instant'
    if (parte) {
      parte.scrollIntoView({ behavior })
      parte.focus({ preventScroll: true })
    } else window.scrollTo({ top: 0, behavior })
  }, [local, tipo])

  useLayoutEffect(() => {
    const guardar = () => posicoes.set(local.key, window.scrollY)
    window.addEventListener('scroll', guardar, { passive: true })
    return () => window.removeEventListener('scroll', guardar)
  }, [local.key])
}
