const variants = {
  success: 'bg-status-success/10 text-status-success border-status-success/20',
  warning: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  danger:  'bg-status-danger/10  text-status-danger  border-status-danger/20',
  info:    'bg-status-info/10    text-status-info    border-status-info/20',
  gold:    'bg-gold/10           text-gold           border-gold/20',
  blue:    'bg-blue/10           text-blue           border-blue/20',
  muted:   'bg-text-muted/10    text-text-muted     border-text-muted/20',
};

export default function Badge({ children, variant = 'muted', className = '' }) {
  return (
    <span
      className={`
        inline-flex items-center gap-1
        px-2 py-0.5 rounded-full text-xs font-medium
        border
        ${variants[variant] ?? variants.muted}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
