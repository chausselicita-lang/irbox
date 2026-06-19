import LayoutBase from '../../components/layout/LayoutBase';
import EmptyState from '../../components/shared/EmptyState';
import { FolderOpen } from 'lucide-react';
export default function CentralDocumentos() { return <LayoutBase title="Central de Documentos"><EmptyState icon={FolderOpen} title="Nenhum documento" description="Documentos enviados pelos clientes aparecerão aqui." /></LayoutBase>; }
