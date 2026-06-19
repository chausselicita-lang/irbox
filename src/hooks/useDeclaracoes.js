import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useContador } from './useContador';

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

export function useCriarDeclaracao() {
  const qc = useQueryClient();
  const { data: contador } = useContador();
  return useMutation({
    mutationFn: async ({ clienteId, anoReferencia }) => {
      const { data, error } = await supabase
        .from('irbox_declaracoes')
        .insert({
          cliente_id: clienteId,
          contador_id: contador.id,
          ano_referencia: anoReferencia,
          status: 'em_coleta',
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, { clienteId }) => {
      qc.invalidateQueries({ queryKey: ['declaracoes', clienteId] });
      qc.invalidateQueries({ queryKey: ['cliente-detalhe', clienteId] });
    },
  });
}

export function useAtualizarDeclaracao() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...dados }) => {
      const { data, error } = await supabase
        .from('irbox_declaracoes')
        .update(dados)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ['declaracoes', data.cliente_id] });
      qc.invalidateQueries({ queryKey: ['cliente-detalhe', data.cliente_id] });
    },
  });
}
