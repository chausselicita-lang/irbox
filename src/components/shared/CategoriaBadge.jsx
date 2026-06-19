import { CATEGORIAS } from '../../constants/categorias';

export default function CategoriaBadge({ categoria, showIcon = true }) {
  const cat = CATEGORIAS.find((c) => c.id === categoria);
  if (!cat) return null;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
      style={{
        color: cat.color,
        backgroundColor: `${cat.color}18`,
        borderColor: `${cat.color}30`,
      }}
    >
      {showIcon && <span>{cat.icon}</span>}
      {cat.label}
    </span>
  );
}
