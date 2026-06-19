import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { FileText } from 'lucide-react';
export default function Solicitacoes() { return <LayoutBase title="Solicitações"><EmptyState icon={FileText} title="Nenhuma solicitação" description="Crie solicitações de documentos para seus clientes." /></LayoutBase>; }
