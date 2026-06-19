import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { Clock } from 'lucide-react';
export default function Pendencias() { return <LayoutBase title="Pendências"><EmptyState icon={Clock} title="Nenhuma pendência" description="Documentos solicitados pelo seu contador aparecerão aqui." /></LayoutBase>; }
