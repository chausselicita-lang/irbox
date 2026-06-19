import { useAuth } from '../../contexts/AuthContext';
import SidebarContador from './SidebarContador';
import SidebarCliente from './SidebarCliente';
import Header from './Header';

export default function LayoutBase({ children, title }) {
  const { isContador } = useAuth();

  return (
    <div className="flex h-screen bg-bg-base overflow-hidden">
      {isContador ? <SidebarContador /> : <SidebarCliente />}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
