import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useContador() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['contador', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_contadores')
        .select('*')
        .eq('perfil_id', user.id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
}

export function useAtualizarContador() {
  const qc = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: async (dados) => {
      const { data, error } = await supabase
        .from('irbox_contadores')
        .update(dados)
        .eq('perfil_id', user.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contador'] }),
  });
}
