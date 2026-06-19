import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, icon: Icon, className = '', ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            <Icon size={16} />
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full bg-bg-input border rounded-lg
            px-3 py-2.5 text-sm text-text-primary
            placeholder:text-text-muted
            outline-none transition-colors
            ${Icon ? 'pl-9' : ''}
            ${error
              ? 'border-status-danger focus:border-status-danger'
              : 'border-border focus:border-border-focus'
            }
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-status-danger">{error}</p>
      )}
    </div>
  );
});

export default Input;

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-secondary">{label}</label>
      )}
      <textarea
        className={`
          w-full bg-bg-input border rounded-lg
          px-3 py-2.5 text-sm text-text-primary
          placeholder:text-text-muted resize-none
          outline-none transition-colors
          ${error
            ? 'border-status-danger focus:border-status-danger'
            : 'border-border focus:border-border-focus'
          }
          ${className}
        `}
        rows={4}
        {...props}
      />
      {error && <p className="text-xs text-status-danger">{error}</p>}
    </div>
  );
}
