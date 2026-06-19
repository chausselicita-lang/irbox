import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useContador } from './useContador';

const POR_PAGINA = 10;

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

export function useClientesPaginados({ busca = '', status = 'todos', pagina = 0 } = {}) {
  const { data: contador } = useContador();
  return useQuery({
    queryKey: ['clientes-paginados', contador?.id, busca, status, pagina],
    queryFn: async () => {
      let q = supabase
        .from('irbox_clientes')
        .select(
          '*, irbox_declaracoes(id, status, percentual_conclusao, ano_referencia)',
          { count: 'exact' }
        )
        .eq('contador_id', contador.id)
        .order('created_at', { ascending: false });

      if (busca.trim()) {
        q = q.or(
          `nome.ilike.%${busca}%,email.ilike.%${busca}%,cpf.ilike.%${busca}%`
        );
      }
      if (status !== 'todos') q = q.eq('status', status);

      const from = pagina * POR_PAGINA;
      q = q.range(from, from + POR_PAGINA - 1);

      const { data, error, count } = await q;
      if (error) throw error;
      return { clientes: data, total: count ?? 0, totalPaginas: Math.ceil((count ?? 0) / POR_PAGINA) };
    },
    enabled: !!contador?.id,
    keepPreviousData: true,
  });
}

export function useClienteDetalhe(clienteId) {
  return useQuery({
    queryKey: ['cliente-detalhe', clienteId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('irbox_clientes')
        .select(`
          *,
          irbox_declaracoes(
            *,
            irbox_solicitacoes(
              *,
              irbox_solicitacao_itens(*)
            )
          )
        `)
        .eq('id', clienteId)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!clienteId,
  });
}

export function useCriarCliente() {
  const qc = useQueryClient();
  const { data: contador } = useContador();
  return useMutation({
    mutationFn: async (clienteData) => {
      const { data: cliente, error: erroCliente } = await supabase
        .from('irbox_clientes')
        .insert({ ...clienteData, contador_id: contador.id })
        .select()
        .single();
      if (erroCliente) throw erroCliente;

      const anoAtual = new Date().getFullYear();
      const { error: erroDecl } = await supabase
        .from('irbox_declaracoes')
        .insert({
          cliente_id: cliente.id,
          contador_id: contador.id,
          ano_referencia: anoAtual,
          status: 'em_coleta',
        });
      if (erroDecl) throw erroDecl;

      return cliente;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['clientes'] });
      qc.invalidateQueries({ queryKey: ['clientes-paginados'] });
      qc.invalidateQueries({ queryKey: ['dashboard-stats'] });
    },
  });
}

export function useAtualizarCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...dados }) => {
      const { data, error } = await supabase
        .from('irbox_clientes')
        .update(dados)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ['clientes'] });
      qc.invalidateQueries({ queryKey: ['clientes-paginados'] });
      qc.invalidateQueries({ queryKey: ['cliente-detalhe', data.id] });
    },
  });
}

export function useAtualizarStatusCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }) => {
      const { data, error } = await supabase
        .from('irbox_clientes')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ['clientes'] });
      qc.invalidateQueries({ queryKey: ['clientes-paginados'] });
      qc.invalidateQueries({ queryKey: ['cliente-detalhe', data.id] });
      qc.invalidateQueries({ queryKey: ['dashboard-stats'] });
    },
  });
}
