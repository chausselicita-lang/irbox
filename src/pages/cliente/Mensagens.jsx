import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { MessageSquare } from 'lucide-react';
export default function MensagensCliente() { return <LayoutBase title="Mensagens"><EmptyState icon={MessageSquare} title="Nenhuma mensagem" description="Converse com seu contador aqui." /></LayoutBase>; }
