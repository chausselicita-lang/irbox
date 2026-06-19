import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { FileText } from 'lucide-react';
export default function MeusDocumentos() { return <LayoutBase title="Meus Documentos"><EmptyState icon={FileText} title="Nenhum documento" description="Seus documentos enviados aparecerão aqui." /></LayoutBase>; }
