import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { gerarIniciaisNome } from '../../lib/utils';

export default function Header({ title }) {
  const { perfil } = useAuth();
  const [query, setQuery] = useState('');

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg-surface">
      <div>
        {title && (
          <h1 className="font-heading text-xl font-semibold text-text-primary">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Buscar..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-bg-input border border-border rounded-lg pl-9 pr-4 py-2 text-sm
                       text-text-primary placeholder:text-text-muted w-52
                       focus:outline-none focus:border-border-focus transition-colors"
          />
        </div>

        {/* Notifications */}
        <button className="relative text-text-secondary hover:text-text-primary transition-colors p-2 rounded-lg hover:bg-bg-elevated">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
          <span className="text-xs font-semibold text-gold">
            {gerarIniciaisNome(perfil?.nome ?? '')}
          </span>
        </div>
      </div>
    </header>
  );
}
