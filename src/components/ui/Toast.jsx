import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const config = {
  success: { icon: CheckCircle, border: 'border-l-status-success', iconColor: 'text-status-success' },
  error:   { icon: XCircle,     border: 'border-l-status-danger',  iconColor: 'text-status-danger'  },
  warning: { icon: AlertTriangle,border: 'border-l-status-warning',iconColor: 'text-status-warning' },
  info:    { icon: Info,        border: 'border-l-status-info',    iconColor: 'text-status-info'    },
};

export default function Toast({ id, message, type = 'info', onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  const cfg = config[type] ?? config.info;
  const Icon = cfg.icon;

  return (
    <div
      className={`
        pointer-events-auto
        flex items-start gap-3
        bg-bg-elevated border border-border border-l-4 ${cfg.border}
        rounded-xl px-4 py-3 shadow-2xl
        min-w-[280px] max-w-sm
        transition-all duration-300
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
    >
      <Icon size={18} className={`${cfg.iconColor} mt-0.5 shrink-0`} />
      <p className="flex-1 text-sm text-text-primary leading-relaxed">{message}</p>
      <button
        onClick={onClose}
        className="text-text-muted hover:text-text-primary transition-colors shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}
