export const tiposDeEvento: Record<string, string> = {
  gira: 'Gira',
  gira_externa: 'Gira externa',
  festa: 'Festa',
  curso: 'Curso',
  trabalho: 'Trabalho',
  outro: 'Outro',
}

/** "Gira: Caboclos" */
export const nomeDoEvento = (e: { tipo: string; titulo: string }) =>
  `${tiposDeEvento[e.tipo] ?? e.tipo}: ${e.titulo}`
