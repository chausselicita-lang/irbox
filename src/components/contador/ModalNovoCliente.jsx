import { useState } from 'react';
import { User, Mail, Phone, Hash, Calendar, Briefcase } from 'lucide-react';
import Modal from '../ui/Modal';
import Input, { Textarea } from '../ui/Input';
import Button from '../ui/Button';
import { useCriarCliente } from '../../hooks/useClientes';
import { useToast } from '../../contexts/ToastContext';

const FORM_INICIAL = {
  nome: '',
  cpf: '',
  email: '',
  telefone: '',
  data_nascimento: '',
  profissao: '',
  observacoes: '',
};

export default function ModalNovoCliente({ open, onClose }) {
  const [form, setForm] = useState(FORM_INICIAL);
  const criarCliente = useCriarCliente();
  const toast = useToast();

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.email.trim()) {
      toast.error('Nome e e-mail são obrigatórios.');
      return;
    }
    try {
      await criarCliente.mutateAsync({
        nome: form.nome.trim(),
        cpf: form.cpf.trim() || null,
        email: form.email.trim(),
        telefone: form.telefone.trim() || null,
        data_nascimento: form.data_nascimento || null,
        profissao: form.profissao.trim() || null,
        observacoes: form.observacoes.trim() || null,
        status: 'pendente',
      });
      toast.success(`Cliente ${form.nome} cadastrado com sucesso!`);
      setForm(FORM_INICIAL);
      onClose();
    } catch (err) {
      toast.error(err.message ?? 'Erro ao cadastrar cliente.');
    }
  }

  function handleClose() {
    setForm(FORM_INICIAL);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Novo Cliente"
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose}>Cancelar</Button>
          <Button
            onClick={handleSubmit}
            loading={criarCliente.isPending}
          >
            Salvar Cliente
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Nome completo *"
          placeholder="Ex: João da Silva"
          icon={User}
          value={form.nome}
          onChange={set('nome')}
          required
          autoFocus
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="CPF"
            placeholder="000.000.000-00"
            icon={Hash}
            value={form.cpf}
            onChange={set('cpf')}
          />
          <Input
            label="Telefone"
            placeholder="(11) 99999-9999"
            icon={Phone}
            value={form.telefone}
            onChange={set('telefone')}
          />
        </div>
        <Input
          label="E-mail *"
          type="email"
          placeholder="cliente@email.com"
          icon={Mail}
          value={form.email}
          onChange={set('email')}
          required
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Data de nascimento"
            type="date"
            icon={Calendar}
            value={form.data_nascimento}
            onChange={set('data_nascimento')}
          />
          <Input
            label="Profissão"
            placeholder="Ex: Engenheiro"
            icon={Briefcase}
            value={form.profissao}
            onChange={set('profissao')}
          />
        </div>
        <Textarea
          label="Observações"
          placeholder="Anotações internas sobre este cliente..."
          value={form.observacoes}
          onChange={set('observacoes')}
          rows={3}
        />
      </form>
    </Modal>
  );
}
