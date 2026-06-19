import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil, Phone, Mail, Calendar, Briefcase, FileText, ChevronRight } from 'lucide-react';
import LayoutBase from '../../components/layout/LayoutBase';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { StatusDeclaracao, StatusCliente } from '../../components/shared/StatusBadge';
import CardClienteStatus from '../../components/contador/CardClienteStatus';
import ModalEditarCliente from '../../components/contador/ModalEditarCliente';
import { useClienteDetalhe, useAtualizarStatusCliente } from '../../hooks/useClientes';
import { useToast } from '../../contexts/ToastContext';
import { formatCPF, formatDate } from '../../lib/utils';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const STATUS_OPCOES = [
  { id: 'pendente',  label: 'Pendente'  },
  { id: 'ativo',     label: 'Ativo'     },
  { id: 'concluido', label: 'Concluído' },
  { id: 'inativo',   label: 'Inativo'   },
];

function BarraProgresso({ valor }) {
  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-text-muted">Progresso geral</span>
        <span className="text-xs font-medium text-gold">{valor ?? 0}%</span>
      </div>
      <div className="h-2 rounded-full bg-bg-base overflow-hidden">
        <div
          className="h-full rounded-full bg-gold transition-all duration-700"
          style={{ width: `${valor ?? 0}%` }}
        />
      </div>
    </div>
  );
}

export default function ClienteDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [editando, setEditando] = useState(false);

  const { data: cliente, isLoading, error } = useClienteDetalhe(id);
  const atualizarStatus = useAtualizarStatusCliente();

  if (isLoading) {
    return (
      <LayoutBase title="Detalhe do Cliente">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="xl" />
        </div>
      </LayoutBase>
    );
  }

  if (error || !cliente) {
    return (
      <LayoutBase title="Detalhe do Cliente">
        <div className="text-center py-20 text-text-muted">
          Cliente não encontrado.
        </div>
      </LayoutBase>
    );
  }

  const declaracoes = cliente.irbox_declaracoes ?? [];
  const declaracaoAtual = declaracoes.find(
    (d) => d.ano_referencia === new Date().getFullYear()
  ) ?? declaracoes[0];

  // Coletar todos os itens de solicitação da declaração atual
  const itensDeclaracao = declaracaoAtual?.irbox_solicitacoes?.flatMap(
    (s) => s.irbox_solicitacao_itens ?? []
  ) ?? [];

  async function handleStatusChange(e) {
    const novoStatus = e.target.value;
    try {
      await atualizarStatus.mutateAsync({ id: cliente.id, status: novoStatus });
      toast.success('Status atualizado com sucesso!');
    } catch {
      toast.error('Erro ao atualizar status.');
    }
  }

  const iniciais = cliente.nome.split(' ').slice(0, 2).map((n) => n[0]).join('');

  return (
    <LayoutBase title={cliente.nome}>
      <div className="flex flex-col gap-5">

        {/* Header */}
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={() => navigate('/contador/clientes')}
            className="flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Clientes
          </button>
          <div className="flex-1 flex items-center gap-3 flex-wrap">
            <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center font-semibold text-gold">
              {iniciais}
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-text-primary">{cliente.nome}</h2>
            </div>

            <select
              value={cliente.status}
              onChange={handleStatusChange}
              disabled={atualizarStatus.isPending}
              className="ml-2 bg-bg-input border border-border rounded-lg px-3 py-1.5 text-sm
                         text-text-primary focus:outline-none focus:border-border-focus transition-colors"
            >
              {STATUS_OPCOES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <Button variant="secondary" onClick={() => setEditando(true)}>
            <Pencil size={14} />
            Editar
          </Button>
        </div>

        {/* Dados + Declaração */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Dados pessoais */}
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">Dados Pessoais</h3>
            </CardHeader>
            <CardBody className="flex flex-col gap-3">
              {[
                { icon: FileText, label: 'CPF', value: formatCPF(cliente.cpf) || '—' },
                { icon: Mail,     label: 'E-mail', value: cliente.email },
                { icon: Phone,    label: 'Telefone', value: cliente.telefone || '—' },
                { icon: Calendar, label: 'Nascimento', value: formatDate(cliente.data_nascimento) || '—' },
                { icon: Briefcase,label: 'Profissão', value: cliente.profissao || '—' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={15} className="text-text-muted mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-text-muted">{label}</p>
                    <p className="text-sm text-text-primary">{value}</p>
                  </div>
                </div>
              ))}
              {cliente.observacoes && (
                <div className="mt-2 p-3 rounded-lg bg-bg-elevated text-sm text-text-secondary italic border border-border">
                  {cliente.observacoes}
                </div>
              )}
            </CardBody>
          </Card>

          {/* Declaração atual */}
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">
                Declaração {declaracaoAtual?.ano_referencia ?? new Date().getFullYear()}
              </h3>
            </CardHeader>
            <CardBody className="flex flex-col gap-4">
              {declaracaoAtual ? (
                <>
                  <StatusDeclaracao status={declaracaoAtual.status} />
                  <BarraProgresso valor={declaracaoAtual.percentual_conclusao} />
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <span>Criada em {formatDate(declaracaoAtual.created_at)}</span>
                    {declaracaoAtual.data_entrega && (
                      <span>· Entregue em {formatDate(declaracaoAtual.data_entrega)}</span>
                    )}
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate('/contador/solicitacoes')}
                    className="w-full mt-2"
                  >
                    Solicitar Documentos
                  </Button>
                </>
              ) : (
                <div className="text-center py-4 text-text-muted text-sm">
                  Nenhuma declaração para este ano ainda.
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Acompanhamento por categoria */}
        <Card>
          <CardHeader>
            <h3 className="font-heading font-semibold text-text-primary text-sm">
              Acompanhamento por Categoria
            </h3>
          </CardHeader>
          <CardBody>
            <CardClienteStatus itens={itensDeclaracao} />
          </CardBody>
        </Card>

        {/* Histórico de declarações */}
        {declaracoes.length > 0 && (
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">
                Histórico de Declarações
              </h3>
            </CardHeader>
            <CardBody className="p-0">
              <div className="divide-y divide-border">
                {declaracoes.map((decl) => (
                  <div key={decl.id} className="flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm font-medium text-text-primary">
                        {decl.ano_referencia}
                      </span>
                      <StatusDeclaracao status={decl.status} />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-bg-base overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gold"
                            style={{ width: `${decl.percentual_conclusao ?? 0}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-muted">{decl.percentual_conclusao ?? 0}%</span>
                      </div>
                      <button className="text-text-muted hover:text-text-primary transition-colors">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
      </div>

      <ModalEditarCliente
        open={editando}
        onClose={() => setEditando(false)}
        cliente={cliente}
      />
    </LayoutBase>
  );
}
