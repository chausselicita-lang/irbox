import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export function useDocumentos(filtros = {}) {
  return useQuery({
    queryKey: ['documentos', filtros],
    queryFn: async () => {
      let q = supabase.from('irbox_documentos').select('*').order('created_at', { ascending: false });
      if (filtros.clienteId) q = q.eq('cliente_id', filtros.clienteId);
      if (filtros.declaracaoId) q = q.eq('declaracao_id', filtros.declaracaoId);
      if (filtros.status) q = q.eq('status', filtros.status);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
}
