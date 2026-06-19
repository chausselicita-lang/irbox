const sizes = {
  sm:  'w-4 h-4 border-2',
  md:  'w-6 h-6 border-2',
  lg:  'w-10 h-10 border-[3px]',
  xl:  'w-16 h-16 border-4',
};

export default function LoadingSpinner({ size = 'md', className = '' }) {
  return (
    <div
      className={`
        ${sizes[size]}
        border-text-muted border-t-gold
        rounded-full animate-spin
        ${className}
      `}
    />
  );
}

export function FullPageSpinner() {
  return (
    <div className="fixed inset-0 bg-bg-base flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="xl" />
        <p className="text-text-secondary text-sm font-body">Carregando...</p>
      </div>
    </div>
  );
}
