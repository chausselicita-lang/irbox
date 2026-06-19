import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function usePerfil() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['perfil', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_perfis')
        .select('*')
        .eq('id', user.id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
}
