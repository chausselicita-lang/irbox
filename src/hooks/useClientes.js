import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useContador } from './useContador';

export function useClientes() {
  const { data: contador } = useContador();
  return useQuery({
    queryKey: ['clientes', contador?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_clientes')
        .select('*')
        .eq('contador_id', contador.id)
        .order('nome');
      if (error) throw error;
      return data;
    },
    enabled: !!contador?.id,
  });
}

export function useCriarCliente() {
  const qc = useQueryClient();
  const { data: contador } = useContador();
  return useMutation({
    mutationFn: async (clienteData) => {
      const { data, error } = await supabase
        .from('irbox_clientes')
        .insert({ ...clienteData, contador_id: contador.id })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clientes'] }),
  });
}
