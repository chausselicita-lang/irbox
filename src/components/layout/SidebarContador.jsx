import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileText, FolderOpen,
  MessageSquare, BarChart2, Settings, LogOut, Bell,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const navItems = [
  { to: '/contador/dashboard',   icon: LayoutDashboard, label: 'Dashboard'        },
  { to: '/contador/clientes',    icon: Users,           label: 'Clientes'         },
  { to: '/contador/solicitacoes',icon: FileText,        label: 'Solicitações'     },
  { to: '/contador/documentos',  icon: FolderOpen,      label: 'Documentos'       },
  { to: '/contador/mensagens',   icon: MessageSquare,   label: 'Mensagens'        },
  { to: '/contador/relatorios',  icon: BarChart2,       label: 'Relatórios'       },
  { to: '/contador/configuracoes',icon: Settings,       label: 'Configurações'    },
];

export default function SidebarContador({ collapsed = false }) {
  const { logout, perfil } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
    toast.success('Sessão encerrada com sucesso.');
  }

  return (
    <aside
      className={`
        flex flex-col h-screen bg-bg-surface border-r border-border
        transition-all duration-300
        ${collapsed ? 'w-16' : 'w-60'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border">
        <img src="/logo-irbox.svg" alt="IRBox" className="h-8 shrink-0" />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 flex flex-col gap-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
              transition-all duration-150
              ${isActive
                ? 'bg-gold/10 text-gold font-medium'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              }
            `}
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="border-t border-border p-3">
        {!collapsed && perfil && (
          <div className="px-2 py-2 mb-2">
            <p className="text-xs font-medium text-text-primary truncate">{perfil.nome}</p>
            <p className="text-xs text-text-muted truncate">{perfil.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                     text-text-muted hover:text-status-danger hover:bg-status-danger/10
                     transition-all duration-150"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Sair</span>}
        </button>
      </div>
    </aside>
  );
}
