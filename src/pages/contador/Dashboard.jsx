import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { Users, FileText, FolderOpen, Clock, Plus, TrendingUp } from 'lucide-react';
import LayoutBase from '../../components/layout/LayoutBase';
import KPICard from '../../components/shared/KPICard';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { StatusCliente } from '../../components/shared/StatusBadge';
import ModalNovoCliente from '../../components/contador/ModalNovoCliente';
import { useContador } from '../../hooks/useContador';
import { useDashboardStats } from '../../hooks/useDashboardStats';
import { useAuth } from '../../contexts/AuthContext';
import { formatDate } from '../../lib/utils';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const CORES_STATUS = {
  pendente:  '#F59E0B',
  ativo:     '#1D6FE8',
  concluido: '#10B981',
  inativo:   '#6B7280',
};

const LABELS_STATUS = {
  pendente:  'Pendente',
  ativo:     'Ativo',
  concluido: 'Concluído',
  inativo:   'Inativo',
};

function TooltipCustom({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-elevated border border-border rounded-lg px-3 py-2 text-sm shadow-xl">
      <p className="text-text-primary font-medium">{payload[0].name}</p>
      <p className="text-text-secondary">{payload[0].value} cliente{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
}

function TooltipBar({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-elevated border border-border rounded-lg px-3 py-2 text-sm shadow-xl">
      <p className="text-text-primary font-medium">{label}</p>
      <p className="text-text-secondary">{payload[0].value} documento{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
}

export default function DashboardContador() {
  const [modalNovoCliente, setModalNovoCliente] = useState(false);
  const { perfil } = useAuth();
  const { data: contador } = useContador();
  const { data: stats, isLoading } = useDashboardStats(contador?.id);
  const navigate = useNavigate();

  const saudacao = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const nomeContador = perfil?.nome?.split(' ')[0] ?? 'Contador';

  return (
    <LayoutBase title="Dashboard">
      <div className="flex flex-col gap-6">

        {/* Header saudação */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-text-primary">
              {saudacao()}, {nomeContador}!
            </h2>
            <p className="text-text-muted text-sm mt-0.5">
              Ano IR: {new Date().getFullYear()} · {contador?.nome_escritorio ?? ''}
            </p>
          </div>
          <Button onClick={() => setModalNovoCliente(true)}>
            <Plus size={16} />
            Novo Cliente
          </Button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            label="Total de Clientes"
            value={isLoading ? '—' : String(stats?.totalClientes ?? 0)}
            icon={Users}
            color="#F5A623"
            loading={isLoading}
          />
          <KPICard
            label="Pendentes"
            value={isLoading ? '—' : String(stats?.pendentes ?? 0)}
            icon={Clock}
            color="#F59E0B"
            loading={isLoading}
          />
          <KPICard
            label="Concluídos"
            value={isLoading ? '—' : String(stats?.concluidos ?? 0)}
            icon={FileText}
            color="#10B981"
            loading={isLoading}
          />
          <KPICard
            label="Docs Recebidos"
            value={isLoading ? '—' : String(stats?.docsRecebidos ?? 0)}
            icon={FolderOpen}
            color="#1D6FE8"
            loading={isLoading}
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Donut: status clientes */}
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">
                Clientes por Status
              </h3>
            </CardHeader>
            <CardBody>
              {isLoading ? (
                <div className="flex items-center justify-center h-48">
                  <LoadingSpinner size="lg" />
                </div>
              ) : !stats?.donutData?.length ? (
                <div className="flex items-center justify-center h-48 text-text-muted text-sm">
                  Nenhum cliente cadastrado ainda.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={stats.donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) =>
                        `${LABELS_STATUS[name] ?? name} ${(percent * 100).toFixed(0)}%`
                      }
                      labelLine={false}
                    >
                      {stats.donutData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={CORES_STATUS[entry.name] ?? '#6B7280'}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<TooltipCustom />} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </CardBody>
          </Card>

          {/* Bar: docs por categoria */}
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">
                Documentos Recebidos por Categoria
              </h3>
            </CardHeader>
            <CardBody>
              {isLoading ? (
                <div className="flex items-center justify-center h-48">
                  <LoadingSpinner size="lg" />
                </div>
              ) : !stats?.barData?.length ? (
                <div className="flex items-center justify-center h-48 text-text-muted text-sm">
                  Nenhum documento recebido ainda.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={stats.barData} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C2E50" vertical={false} />
                    <XAxis
                      dataKey="nome"
                      tick={{ fill: '#8A9BC4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#8A9BC4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip content={<TooltipBar />} />
                    <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                      {stats.barData.map((entry) => (
                        <Cell key={entry.nome} fill={entry.cor} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Atividade Recente */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm flex items-center gap-2">
                <TrendingUp size={16} className="text-gold" />
                Atividade Recente
              </h3>
            </CardHeader>
            <CardBody className="p-0">
              {isLoading ? (
                <div className="px-5 py-8 flex justify-center"><LoadingSpinner /></div>
              ) : !stats?.atividadeRecente?.length ? (
                <div className="px-5 py-8 text-center text-sm text-text-muted">
                  Nenhuma atividade registrada ainda.
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {stats.atividadeRecente.map((cliente) => (
                    <div
                      key={cliente.id}
                      className="flex items-center justify-between px-5 py-3 hover:bg-bg-elevated/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/contador/clientes/${cliente.id}`)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-xs font-semibold text-gold">
                          {cliente.nome.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm text-text-primary font-medium">{cliente.nome}</p>
                          <StatusCliente status={cliente.status} />
                        </div>
                      </div>
                      <span className="text-xs text-text-muted">
                        {formatDate(cliente.updated_at)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>

          {/* Acesso rápido */}
          <Card>
            <CardHeader>
              <h3 className="font-heading font-semibold text-text-primary text-sm">
                Acesso Rápido
              </h3>
            </CardHeader>
            <CardBody className="flex flex-col gap-3">
              {[
                { label: 'Ver todos os clientes', icon: Users, path: '/contador/clientes', color: '#F5A623' },
                { label: 'Central de documentos', icon: FolderOpen, path: '/contador/documentos', color: '#1D6FE8' },
                { label: 'Solicitações pendentes', icon: FileText, path: '/contador/solicitacoes', color: '#F59E0B' },
              ].map(({ label, icon: Icon, path, color }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-bg-elevated
                             text-left transition-all duration-150 group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${color}18` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                    {label}
                  </span>
                </button>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      <ModalNovoCliente open={modalNovoCliente} onClose={() => setModalNovoCliente(false)} />
    </LayoutBase>
  );
}
