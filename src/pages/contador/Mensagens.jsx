import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { MessageSquare } from 'lucide-react';
export default function MensagensContador() { return <LayoutBase title="Mensagens"><EmptyState icon={MessageSquare} title="Nenhuma mensagem" description="Módulo realtime disponível no PROMPT 5." /></LayoutBase>; }
