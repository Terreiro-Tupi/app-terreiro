import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

/** Se uma página quebrar (ou não baixar, por falta de internet), mostra um aviso no lugar dela e mantém o menu. */
export default class ErroDePagina extends Component<{ children: ReactNode }, { quebrou: boolean }> {
  state = { quebrou: false }

  static getDerivedStateFromError() {
    return { quebrou: true }
  }

  render() {
    if (!this.state.quebrou) return this.props.children
    return (
      <div role="alert" className="flex flex-col items-start gap-3 p-6">
        <p>Não foi possível abrir esta página. Verifique a internet e recarregue.</p>
        <Button onClick={() => window.location.reload()}>Recarregar</Button>
      </div>
    )
  }
}
