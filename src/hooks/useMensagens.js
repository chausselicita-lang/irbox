import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useMensagens(declaracaoId) {
  return useQuery({
    queryKey: ['mensagens', declaracaoId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_mensagens')
        .select('*, remetente:irbox_perfis!remetente_id(nome, avatar_url)')
        .eq('declaracao_id', declaracaoId)
        .order('created_at');
      if (error) throw error;
      return data;
    },
    enabled: !!declaracaoId,
  });
}

export function useEnviarMensagem() {
  const qc = useQueryClient();
  const { user, perfil } = useAuth();
  return useMutation({
    mutationFn: async ({ declaracaoId, destinatarioId, conteudo }) => {
      const { data, error } = await supabase.from('irbox_mensagens').insert({
        declaracao_id: declaracaoId,
        remetente_id: user.id,
        destinatario_id: destinatarioId,
        conteudo,
      }).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, { declaracaoId }) => qc.invalidateQueries({ queryKey: ['mensagens', declaracaoId] }),
  });
}
