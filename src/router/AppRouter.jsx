import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FullPageSpinner } from '../components/ui/LoadingSpinner';

// Auth pages
import Login from '../pages/auth/Login';
import Registro from '../pages/auth/Registro';
import SetupEscritorio from '../pages/auth/SetupEscritorio';

// Contador pages
import DashboardContador from '../pages/contador/Dashboard';
import Clientes from '../pages/contador/Clientes';
import ClienteDetalhe from '../pages/contador/ClienteDetalhe';
import Solicitacoes from '../pages/contador/Solicitacoes';
import CentralDocumentos from '../pages/contador/CentralDocumentos';
import MensagensContador from '../pages/contador/Mensagens';
import Relatorios from '../pages/contador/Relatorios';
import Configuracoes from '../pages/contador/Configuracoes';

// Cliente pages
import DashboardCliente from '../pages/cliente/Dashboard';
import MeusDocumentos from '../pages/cliente/MeusDocumentos';
import Pendencias from '../pages/cliente/Pendencias';
import MensagensCliente from '../pages/cliente/Mensagens';

function RotaProtegida({ children, tipoRequerido }) {
  const { session, perfil, loading } = useAuth();

  if (loading) return <FullPageSpinner />;
  if (!session) return <Navigate to="/login" replace />;
  if (tipoRequerido && perfil?.tipo_perfil !== tipoRequerido) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function RedirecionarHome() {
  const { session, perfil, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  if (!session) return <Navigate to="/login" replace />;
  if (perfil?.tipo_perfil === 'contador') return <Navigate to="/contador/dashboard" replace />;
  if (perfil?.tipo_perfil === 'cliente') return <Navigate to="/cliente/dashboard" replace />;
  return <FullPageSpinner />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/contador/setup" element={<SetupEscritorio />} />

        {/* Root redirect */}
        <Route path="/" element={<RedirecionarHome />} />

        {/* Contador */}
        <Route
          path="/contador/dashboard"
          element={<RotaProtegida tipoRequerido="contador"><DashboardContador /></RotaProtegida>}
        />
        <Route
          path="/contador/clientes"
          element={<RotaProtegida tipoRequerido="contador"><Clientes /></RotaProtegida>}
        />
        <Route
          path="/contador/clientes/:id"
          element={<RotaProtegida tipoRequerido="contador"><ClienteDetalhe /></RotaProtegida>}
        />
        <Route
          path="/contador/solicitacoes"
          element={<RotaProtegida tipoRequerido="contador"><Solicitacoes /></RotaProtegida>}
        />
        <Route
          path="/contador/documentos"
          element={<RotaProtegida tipoRequerido="contador"><CentralDocumentos /></RotaProtegida>}
        />
        <Route
          path="/contador/mensagens"
          element={<RotaProtegida tipoRequerido="contador"><MensagensContador /></RotaProtegida>}
        />
        <Route
          path="/contador/relatorios"
          element={<RotaProtegida tipoRequerido="contador"><Relatorios /></RotaProtegida>}
        />
        <Route
          path="/contador/configuracoes"
          element={<RotaProtegida tipoRequerido="contador"><Configuracoes /></RotaProtegida>}
        />

        {/* Cliente */}
        <Route
          path="/cliente/dashboard"
          element={<RotaProtegida tipoRequerido="cliente"><DashboardCliente /></RotaProtegida>}
        />
        <Route
          path="/cliente/documentos"
          element={<RotaProtegida tipoRequerido="cliente"><MeusDocumentos /></RotaProtegida>}
        />
        <Route
          path="/cliente/pendencias"
          element={<RotaProtegida tipoRequerido="cliente"><Pendencias /></RotaProtegida>}
        />
        <Route
          path="/cliente/mensagens"
          element={<RotaProtegida tipoRequerido="cliente"><MensagensCliente /></RotaProtegida>}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
