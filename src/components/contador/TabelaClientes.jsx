import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusCliente } from '../shared/StatusBadge';
import { formatCPF } from '../../lib/utils';

function BarraProgresso({ valor }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 rounded-full bg-bg-base overflow-hidden">
        <div
          className="h-full rounded-full bg-gold transition-all duration-500"
          style={{ width: `${valor ?? 0}%` }}
        />
      </div>
      <span className="text-xs text-text-muted w-8">{valor ?? 0}%</span>
    </div>
  );
}

export default function TabelaClientes({
  clientes = [],
  total = 0,
  pagina = 0,
  totalPaginas = 0,
  onPaginaAnterior,
  onProximaPagina,
  onEditar,
  loading,
}) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-14 rounded-lg bg-bg-elevated animate-pulse" />
        ))}
      </div>
    );
  }

  if (clientes.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted text-sm">
        Nenhum cliente encontrado.
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-medium">Nome</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium hidden md:table-cell">CPF</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium">Status</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium hidden lg:table-cell">Progresso</th>
              <th className="text-right py-3 px-4 text-text-muted font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => {
              const declaracaoAtual = cliente.irbox_declaracoes?.find(
                (d) => d.ano_referencia === new Date().getFullYear()
              ) ?? cliente.irbox_declaracoes?.[0];

              return (
                <tr
                  key={cliente.id}
                  className="border-b border-border/50 hover:bg-bg-elevated/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-text-primary">{cliente.nome}</p>
                      <p className="text-xs text-text-muted">{cliente.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-text-secondary hidden md:table-cell font-mono text-xs">
                    {formatCPF(cliente.cpf) || '—'}
                  </td>
                  <td className="py-3 px-4">
                    <StatusCliente status={cliente.status} />
                  </td>
                  <td className="py-3 px-4 hidden lg:table-cell">
                    <BarraProgresso valor={declaracaoAtual?.percentual_conclusao} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => navigate(`/contador/clientes/${cliente.id}`)}
                        className="p-2 rounded-lg text-text-muted hover:text-blue hover:bg-blue/10 transition-colors"
                        title="Ver detalhe"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => onEditar(cliente)}
                        className="p-2 rounded-lg text-text-muted hover:text-gold hover:bg-gold/10 transition-colors"
                        title="Editar cliente"
                      >
                        <Pencil size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {totalPaginas > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-sm text-text-muted">
            {total} cliente{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onPaginaAnterior}
              disabled={pagina === 0}
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated
                         disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-text-secondary px-2">
              {pagina + 1} / {totalPaginas}
            </span>
            <button
              onClick={onProximaPagina}
              disabled={pagina >= totalPaginas - 1}
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated
                         disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
