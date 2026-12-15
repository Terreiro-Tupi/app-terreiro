import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

/** Moldura das telas de entrar, cadastro, senha, consentimento e espera. */
export default function TelaCentral({
  titulo,
  descricao,
  children,
}: {
  titulo: string
  descricao?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-6 px-4 py-12 sm:py-20">
      <p className="text-center text-sm font-medium text-muted-foreground">Terreiro de Umbanda Filhos de Tupinambá</p>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">{titulo}</CardTitle>
          {descricao && <CardDescription>{descricao}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  )
}
