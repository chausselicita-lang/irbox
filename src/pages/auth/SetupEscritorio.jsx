import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, FileCheck, Hash, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useContador, useAtualizarContador } from '../../hooks/useContador';
import { useToast } from '../../contexts/ToastContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FullPageSpinner } from '../../components/ui/LoadingSpinner';

export default function SetupEscritorio() {
  const { session, loading: authLoading } = useAuth();
  const { data: contador, isLoading: loadingContador } = useContador();
  const atualizar = useAtualizarContador();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome_escritorio: '',
    crc: '',
    cnpj: '',
    telefone_comercial: '',
  });

  useEffect(() => {
    if (contador) {
      setForm({
        nome_escritorio: contador.nome_escritorio ?? '',
        crc: contador.crc ?? '',
        cnpj: contador.cnpj ?? '',
        telefone_comercial: contador.telefone_comercial ?? '',
      });
    }
  }, [contador]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome_escritorio.trim()) {
      toast.error('O nome do escritório é obrigatório.');
      return;
    }
    try {
      await atualizar.mutateAsync(form);
      toast.success('Escritório configurado com sucesso!');
      navigate('/contador/dashboard');
    } catch (err) {
      toast.error(err.message ?? 'Erro ao salvar configurações.');
    }
  }

  if (authLoading || loadingContador) return <FullPageSpinner />;

  if (!session) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
        <div className="w-full max-w-sm text-center">
          <img src="/logo-irbox.svg" alt="IRBox" className="h-12 mx-auto mb-6" />
          <div className="bg-bg-surface border border-border rounded-2xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
              <FileCheck size={24} className="text-gold" />
            </div>
            <h2 className="font-heading text-xl font-bold text-text-primary mb-2">
              Confirme seu e-mail
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Acesse o link enviado para seu e-mail, faça login e complete o cadastro do escritório.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-8">
          <img src="/logo-irbox.svg" alt="IRBox" className="h-12 mb-4" />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-status-success flex items-center justify-center text-white text-xs font-bold">1</div>
            <div className="w-12 h-px bg-border" />
            <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-bg-base text-xs font-bold">2</div>
          </div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Configure seu escritório</h1>
          <p className="text-sm text-text-secondary mt-1">Passo 2 de 2 — quase lá!</p>
        </div>

        <div className="bg-bg-surface border border-border rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nome do escritório *"
              type="text"
              placeholder="Ex: Contabilidade Silva & Associados"
              icon={Building2}
              value={form.nome_escritorio}
              onChange={set('nome_escritorio')}
              required
              autoFocus
            />
            <Input
              label="CRC (Registro profissional)"
              type="text"
              placeholder="Ex: CRC-SP 123456/O-1"
              icon={FileCheck}
              value={form.crc}
              onChange={set('crc')}
            />
            <Input
              label="CNPJ"
              type="text"
              placeholder="00.000.000/0001-00"
              icon={Hash}
              value={form.cnpj}
              onChange={set('cnpj')}
            />
            <Input
              label="Telefone comercial"
              type="tel"
              placeholder="(11) 3000-0000"
              icon={Phone}
              value={form.telefone_comercial}
              onChange={set('telefone_comercial')}
            />

            <Button
              type="submit"
              loading={atualizar.isPending}
              className="w-full mt-2"
              size="lg"
            >
              Concluir configuração →
            </Button>
          </form>
        </div>

        <button
          onClick={() => navigate('/contador/dashboard')}
          className="block text-center text-sm text-text-muted hover:text-text-secondary mt-4 transition-colors w-full"
        >
          Pular por agora
        </button>
      </div>
    </div>
  );
}
