import { useQuery } from '@tanstack/react-query'
import { supabase } from './supabase'

// Campos extras de cada categoria; categorias sem entrada usam só título, resumo e texto.
// Para criar outra ficha, acrescente uma entrada com o slug da categoria.
export const camposPorCategoria: Record<string, { chave: string; rotulo: string }[]> = {
  ervas: [
    { chave: 'nomes_populares', rotulo: 'Nomes populares' },
    { chave: 'orixa_linha', rotulo: 'Orixá ou linha' },
    { chave: 'usos', rotulo: 'Usos' },
    { chave: 'cuidados', rotulo: 'Cuidados' },
  ],
  banhos: [
    { chave: 'finalidade', rotulo: 'Finalidade' },
    { chave: 'ervas', rotulo: 'Ervas' },
    { chave: 'preparo', rotulo: 'Modo de preparo' },
    { chave: 'quando', rotulo: 'Quando fazer' },
  ],
}

const NIVEIS: Record<number, string> = {
  0: 'Aberto (visitantes também)',
  1: 'Nível 1 (todos os filhos)',
  2: 'Nível 2 (só hierarquia)',
}
export const nomeDoNivel = (n: number) => NIVEIS[n] ?? `Nível ${n}`
export const seloDoNivel = (n: number) => (n === 1 ? 'Só filhos' : 'Só hierarquia')

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: async () => {
      const { data, error } = await supabase.from('categorias').select('id, nome, slug').order('ordem')
      if (error) throw error
      return data
    },
  })
}

/** Um item do acervo. A leitura e a edição usam a mesma consulta, porque dividem a mesma memória (queryKey).
 * Devolve null quando o item não existe ou o nível da pessoa não permite ver. */
export function useConteudo(id: string | undefined, sempreDoBanco = false) {
  return useQuery({
    queryKey: ['conteudo', id],
    enabled: !!id,
    refetchOnMount: sempreDoBanco ? 'always' : true,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('conteudos')
        .select('*, categoria:categorias(nome, slug)')
        .eq('id', id!)
        .maybeSingle()
      // 22P02: o endereço não tem um código válido (link cortado, por exemplo).
      if (error?.code === '22P02') return null
      if (error) throw error
      return data
    },
  })
}
