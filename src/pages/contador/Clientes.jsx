import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { Users } from 'lucide-react';
export default function Clientes() {
  return <LayoutBase title="Clientes"><EmptyState icon={Users} title="Nenhum cliente ainda" description="Cadastre seus primeiros clientes para começar." /></LayoutBase>;
}
