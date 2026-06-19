import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export function useDeclaracoes(clienteId) {
  return useQuery({
    queryKey: ['declaracoes', clienteId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_declaracoes')
        .select('*')
        .eq('cliente_id', clienteId)
        .order('ano_referencia', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!clienteId,
  });
}
