import { CATEGORIAS } from '../../constants/categorias';

function BarraProgresso({ valor, cor }) {
  return (
    <div className="h-1.5 rounded-full bg-bg-base overflow-hidden flex-1">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${valor}%`, backgroundColor: cor }}
      />
    </div>
  );
}

export default function CardClienteStatus({ itens = [] }) {
  const porCategoria = CATEGORIAS.map((cat) => {
    const catItens = itens.filter((i) => i.categoria === cat.id);
    const total = catItens.length;
    const concluidos = catItens.filter(
      (i) => i.status === 'aprovado' || i.status === 'enviado'
    ).length;
    const pct = total > 0 ? Math.round((concluidos / total) * 100) : 0;

    return { ...cat, total, concluidos, pct };
  }).filter((c) => c.total > 0);

  if (porCategoria.length === 0) {
    return (
      <div className="text-center py-8 text-text-muted text-sm">
        Nenhuma solicitação criada ainda. Crie uma solicitação para acompanhar o progresso por categoria.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {porCategoria.map((cat) => {
        const status = cat.total === 0
          ? null
          : cat.concluidos === cat.total
          ? 'completo'
          : cat.concluidos > 0
          ? 'parcial'
          : 'pendente';

        return (
          <div key={cat.id} className="flex items-center gap-3">
            <span className="text-lg w-6 text-center">{cat.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-primary">{cat.label}</span>
                <span className="text-xs text-text-muted">{cat.concluidos}/{cat.total} docs</span>
              </div>
              <BarraProgresso valor={cat.pct} cor={cat.color} />
            </div>
            <span
              className="text-xs font-medium w-16 text-right"
              style={{ color: status === 'completo' ? '#10B981' : status === 'parcial' ? '#F59E0B' : '#EF4444' }}
            >
              {status === 'completo' ? 'Completo' : status === 'parcial' ? 'Parcial' : 'Pendente'}
            </span>
          </div>
        );
      })}
    </div>
  );
}
