import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Briefcase } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function Registro() {
  const [form, setForm] = useState({ nome: '', email: '', senha: '', tipoPerfil: 'contador' });
  const [loading, setLoading] = useState(false);
  const { registrar } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.senha.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setLoading(true);
    try {
      await registrar(form.email, form.senha, form.nome, form.tipoPerfil);
      toast.success('Conta criada com sucesso!');
      if (form.tipoPerfil === 'contador') {
        navigate('/contador/setup');
      } else {
        navigate('/login');
      }
    } catch (err) {
      toast.error(err.message ?? 'Erro ao criar conta.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10">
        <div className="flex flex-col items-center mb-8">
          <img src="/logo-irbox.svg" alt="IRBox" className="h-12 mb-4" />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-bg-base text-xs font-bold">1</div>
            <div className="w-12 h-px bg-border" />
            <div className="w-6 h-6 rounded-full bg-border flex items-center justify-center text-text-muted text-xs">2</div>
          </div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Criar conta</h1>
          <p className="text-sm text-text-secondary mt-1">Comece seu trial gratuito de 14 dias</p>
        </div>

        <div className="bg-bg-surface border border-border rounded-2xl p-8 shadow-2xl">
          <div className="mb-5">
            <label className="text-sm font-medium text-text-secondary block mb-2">Tipo de conta</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'contador', label: 'Contador', icon: Briefcase, desc: 'Gerencie clientes e declarações' },
                { id: 'cliente',  label: 'Cliente',  icon: User,      desc: 'Envie documentos ao seu contador' },
              ].map(({ id, label, icon: Icon, desc }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, tipoPerfil: id }))}
                  className={`
                    flex flex-col items-center gap-2 p-4 rounded-xl border text-center
                    transition-all duration-200
                    ${form.tipoPerfil === id
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-border text-text-secondary hover:border-text-muted'
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium">{label}</span>
                  <span className="text-xs opacity-70 leading-tight">{desc}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nome completo"
              type="text"
              placeholder="Seu nome"
              icon={User}
              value={form.nome}
              onChange={set('nome')}
              required
              autoFocus
            />
            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              icon={Mail}
              value={form.email}
              onChange={set('email')}
              required
            />
            <Input
              label="Senha"
              type="password"
              placeholder="Mínimo 6 caracteres"
              icon={Lock}
              value={form.senha}
              onChange={set('senha')}
              required
            />
            <Button type="submit" loading={loading} className="w-full mt-2" size="lg">
              Criar conta grátis →
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-text-muted mt-6">
          Já tem conta?{' '}
          <Link to="/login" className="text-gold hover:text-gold-light transition-colors font-medium">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
