import { useState } from 'react';
import { Search, Plus, Users } from 'lucide-react';
import LayoutBase from '../../components/layout/LayoutBase';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/shared/EmptyState';
import TabelaClientes from '../../components/contador/TabelaClientes';
import ModalNovoCliente from '../../components/contador/ModalNovoCliente';
import ModalEditarCliente from '../../components/contador/ModalEditarCliente';
import { useClientesPaginados } from '../../hooks/useClientes';
import { useContador } from '../../hooks/useContador';

const FILTROS = [
  { id: 'todos',    label: 'Todos'      },
  { id: 'pendente', label: 'Pendentes'  },
  { id: 'ativo',    label: 'Em Análise' },
  { id: 'concluido',label: 'Concluídos' },
  { id: 'inativo',  label: 'Inativos'   },
];

export default function Clientes() {
  const [busca, setBusca] = useState('');
  const [buscaDebounced, setBuscaDebounced] = useState('');
  const [statusFiltro, setStatusFiltro] = useState('todos');
  const [pagina, setPagina] = useState(0);
  const [modalNovo, setModalNovo] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);

  const { data: contador } = useContador();
  const { data, isLoading } = useClientesPaginados({
    busca: buscaDebounced,
    status: statusFiltro,
    pagina,
  });

  function handleBuscaChange(e) {
    const val = e.target.value;
    setBusca(val);
    clearTimeout(window.__irboxBuscaTimer);
    window.__irboxBuscaTimer = setTimeout(() => {
      setBuscaDebounced(val);
      setPagina(0);
    }, 300);
  }

  function handleFiltro(id) {
    setStatusFiltro(id);
    setPagina(0);
  }

  if (!contador) return null;

  const semClientes = !isLoading && !data?.clientes?.length && !busca && statusFiltro === 'todos';

  return (
    <LayoutBase title="Clientes">
      <div className="flex flex-col gap-5">

        {/* Barra de ação */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-52">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Buscar por nome, CPF ou e-mail..."
              value={busca}
              onChange={handleBuscaChange}
              className="w-full bg-bg-input border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm
                         text-text-primary placeholder:text-text-muted
                         focus:outline-none focus:border-border-focus transition-colors"
            />
          </div>
          <Button onClick={() => setModalNovo(true)}>
            <Plus size={16} />
            Novo Cliente
          </Button>
        </div>

        {/* Chips de filtro */}
        <div className="flex items-center gap-2 flex-wrap">
          {FILTROS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleFiltro(id)}
              className={`
                px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150
                ${statusFiltro === id
                  ? 'bg-gold text-bg-base'
                  : 'bg-bg-surface border border-border text-text-secondary hover:border-text-muted'
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tabela */}
        <Card>
          <CardHeader>
            <h3 className="font-heading font-semibold text-text-primary text-sm">
              {data?.total ?? 0} cliente{(data?.total ?? 0) !== 1 ? 's' : ''} encontrado{(data?.total ?? 0) !== 1 ? 's' : ''}
            </h3>
          </CardHeader>
          <CardBody className="p-0">
            {semClientes ? (
              <EmptyState
                icon={Users}
                title="Nenhum cliente ainda"
                description="Cadastre seus primeiros clientes para começar a organizar as declarações de IR."
                action={() => setModalNovo(true)}
                actionLabel="Cadastrar primeiro cliente"
              />
            ) : (
              <div className="px-4 pb-4">
                <TabelaClientes
                  clientes={data?.clientes ?? []}
                  total={data?.total ?? 0}
                  pagina={pagina}
                  totalPaginas={data?.totalPaginas ?? 0}
                  onPaginaAnterior={() => setPagina((p) => Math.max(0, p - 1))}
                  onProximaPagina={() => setPagina((p) => p + 1)}
                  onEditar={(c) => setClienteEditando(c)}
                  loading={isLoading}
                />
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <ModalNovoCliente open={modalNovo} onClose={() => setModalNovo(false)} />
      <ModalEditarCliente
        open={!!clienteEditando}
        onClose={() => setClienteEditando(null)}
        cliente={clienteEditando}
      />
    </LayoutBase>
  );
}
