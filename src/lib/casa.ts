// Informações da casa, iguais às do cartaz mensal da agenda de giras.
export const CASA = {
  nome: 'Terreiro de Umbanda Filhos de Tupinambá',
  dirigentes: ['Pai Edson de Oxóssi', 'Mãe Mariana de Iansã', 'Pai Rafa de Oxum'],
  endereco: 'Rua Santa Fé, 80 – CIC – Curitiba/PR',
  /** O mesmo endereço em duas linhas, sem os traços do cartaz (cartão do mapa). */
  enderecoEmLinhas: ['Rua Santa Fé, 80', 'CIC, Curitiba/PR'],
  /** Ponto do endereço no Google Maps (latitude,longitude). */
  coordenadas: '-25.5142599,-49.3204693',
  instagram: 'terreiro.filhosdetupinamba',
}

export const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

/** Horário de costume das giras, por dia da semana (0 = domingo). */
export const HORARIOS: Record<number, string> = { 3: '19:30', 5: '19:30', 6: '16:00' }
