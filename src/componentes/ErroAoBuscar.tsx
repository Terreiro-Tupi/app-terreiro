import { Button } from '@/components/ui/button'

export default function ErroAoBuscar({ tentarDeNovo }: { tentarDeNovo: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-2">
      <p>Não foi possível carregar. Verifique a internet.</p>
      <Button size="sm" variant="outline" onClick={tentarDeNovo}>
        Tentar de novo
      </Button>
    </div>
  )
}
