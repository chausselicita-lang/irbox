import { Users, FileText, FolderOpen, Clock } from 'lucide-react';
import LayoutBase from '../../components/layout/LayoutBase';
import KPICard from '../../components/shared/KPICard';

export default function DashboardContador() {
  return (
    <LayoutBase title="Dashboard">
      <div className="flex flex-col gap-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="Total de Clientes"  value="0" icon={Users}     color="#F5A623" />
          <KPICard label="Declarações Ativas" value="0" icon={FileText}  color="#1D6FE8" />
          <KPICard label="Documentos Pendentes"value="0" icon={FolderOpen} color="#F59E0B" />
          <KPICard label="Prazos Próximos"    value="0" icon={Clock}     color="#EF4444" />
        </div>

        <div className="bg-bg-surface border border-border rounded-xl p-8 text-center">
          <p className="text-text-muted text-sm">
            Dashboard completo disponível no PROMPT 1.
          </p>
        </div>
      </div>
    </LayoutBase>
  );
}
