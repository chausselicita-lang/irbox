export default function Card({ children, className = '', elevated = false, ...props }) {
  return (
    <div
      className={`
        ${elevated ? 'bg-bg-elevated' : 'bg-bg-surface'}
        border border-border rounded-xl
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 border-b border-border ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 border-t border-border ${className}`}>
      {children}
    </div>
  );
}
