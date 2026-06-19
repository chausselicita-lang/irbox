import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { CATEGORIAS } from '../constants/categorias';

export function useDashboardStats(contadorId) {
  return useQuery({
    queryKey: ['dashboard-stats', contadorId],
    queryFn: async () => {
      const [
        { count: totalClientes },
        { count: pendentes },
        { count: concluidos },
        { count: docsRecebidos },
        { data: clientesPorStatus },
        { data: docsPorCategoria },
        { data: atividadeRecente },
      ] = await Promise.all([
        supabase
          .from('irbox_clientes')
          .select('id', { count: 'exact', head: true })
          .eq('contador_id', contadorId),

        supabase
          .from('irbox_clientes')
          .select('id', { count: 'exact', head: true })
          .eq('contador_id', contadorId)
          .in('status', ['pendente', 'ativo']),

        supabase
          .from('irbox_clientes')
          .select('id', { count: 'exact', head: true })
          .eq('contador_id', contadorId)
          .in('status', ['concluido']),

        supabase
          .from('irbox_documentos')
          .select('id', { count: 'exact', head: true })
          .eq('contador_id', contadorId)
          .in('status', ['enviado', 'aprovado']),

        supabase
          .from('irbox_clientes')
          .select('status')
          .eq('contador_id', contadorId),

        supabase
          .from('irbox_documentos')
          .select('categoria')
          .eq('contador_id', contadorId)
          .in('status', ['enviado', 'aprovado']),

        supabase
          .from('irbox_clientes')
          .select('id, nome, status, updated_at')
          .eq('contador_id', contadorId)
          .order('updated_at', { ascending: false })
          .limit(5),
      ]);

      // Donut: clients by status
      const statusCount = {};
      (clientesPorStatus ?? []).forEach(({ status }) => {
        statusCount[status] = (statusCount[status] ?? 0) + 1;
      });
      const donutData = Object.entries(statusCount).map(([name, value]) => ({
        name,
        value,
      }));

      // Bar: docs by category
      const catCount = {};
      (docsPorCategoria ?? []).forEach(({ categoria }) => {
        if (categoria) catCount[categoria] = (catCount[categoria] ?? 0) + 1;
      });
      const barData = CATEGORIAS.map((cat) => ({
        nome: cat.label,
        total: catCount[cat.id] ?? 0,
        cor: cat.color,
      })).filter((c) => c.total > 0);

      return {
        totalClientes: totalClientes ?? 0,
        pendentes: pendentes ?? 0,
        concluidos: concluidos ?? 0,
        docsRecebidos: docsRecebidos ?? 0,
        donutData,
        barData,
        atividadeRecente: atividadeRecente ?? [],
      };
    },
    enabled: !!contadorId,
    refetchInterval: 60000,
  });
}
