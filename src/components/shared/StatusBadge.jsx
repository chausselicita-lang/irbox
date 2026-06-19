import { STATUS_DECLARACAO, STATUS_DOCUMENTO, STATUS_CLIENTE } from '../../constants/categorias';

function BadgeDot({ color, label }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
      style={{
        color,
        backgroundColor: `${color}18`,
        borderColor: `${color}30`,
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

export function StatusDeclaracao({ status }) {
  const cfg = STATUS_DECLARACAO[status];
  if (!cfg) return null;
  return <BadgeDot color={cfg.color} label={cfg.label} />;
}

export function StatusDocumento({ status }) {
  const cfg = STATUS_DOCUMENTO[status];
  if (!cfg) return null;
  return <BadgeDot color={cfg.color} label={cfg.label} />;
}

export function StatusCliente({ status }) {
  const cfg = STATUS_CLIENTE[status];
  if (!cfg) return null;
  return <BadgeDot color={cfg.color} label={cfg.label} />;
}
