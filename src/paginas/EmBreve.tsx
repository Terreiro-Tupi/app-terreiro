export default function EmBreve({ titulo }: { titulo: string }) {
  return (
    <div className="flex flex-col gap-2 p-6">
      <h1 className="text-2xl font-semibold">{titulo}</h1>
      <p className="text-muted-foreground">Esta parte do app ainda está em construção.</p>
    </div>
  )
}
