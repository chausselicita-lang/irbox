import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export function useSolicitacoes(declaracaoId) {
  return useQuery({
    queryKey: ['solicitacoes', declaracaoId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_solicitacoes')
        .select('*, irbox_solicitacao_itens(*)')
        .eq('declaracao_id', declaracaoId)
        .order('created_at');
      if (error) throw error;
      return data;
    },
    enabled: !!declaracaoId,
  });
}
