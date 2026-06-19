import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { BarChart2 } from 'lucide-react';
export default function Relatorios() { return <LayoutBase title="Relatórios"><EmptyState icon={BarChart2} title="Relatórios" description="Módulo disponível no PROMPT 6." /></LayoutBase>; }
