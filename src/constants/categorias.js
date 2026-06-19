export const CATEGORIAS = [
  {
    id: 'saude',
    label: 'Saúde',
    icon: '🏥',
    color: '#10B981',
    exemplos: ['Plano de saúde', 'Consultas médicas', 'Exames', 'Dentista', 'Psicólogo'],
  },
  {
    id: 'educacao',
    label: 'Educação',
    icon: '🎓',
    color: '#3B82F6',
    exemplos: ['Mensalidades escolares', 'Faculdade', 'Cursos técnicos', 'Pós-graduação'],
  },
  {
    id: 'dependentes',
    label: 'Dependentes',
    icon: '👨‍👩‍👧',
    color: '#F59E0B',
    exemplos: ['Documentos do cônjuge', 'Documentos dos filhos', 'CPF dos dependentes'],
  },
  {
    id: 'rendimentos',
    label: 'Rendimentos',
    icon: '💰',
    color: '#F5A623',
    exemplos: ['Informe de rendimentos', 'Holerites', 'Pró-labore', 'Aluguéis recebidos'],
  },
  {
    id: 'investimentos',
    label: 'Investimentos',
    icon: '📈',
    color: '#8B5CF6',
    exemplos: ['Informe da corretora', 'Renda fixa', 'Fundos', 'Ações', 'Criptomoedas'],
  },
  {
    id: 'bens',
    label: 'Bens',
    icon: '🏠',
    color: '#EC4899',
    exemplos: ['Escritura imóvel', 'Contrato compra/venda', 'Nota NF veículo', 'IPTU'],
  },
  {
    id: 'outros',
    label: 'Outros',
    icon: '📄',
    color: '#6B7280',
    exemplos: ['Documentos pessoais', 'DECORE', 'Declaração anterior', 'Recibos diversos'],
  },
];

export const STATUS_DECLARACAO = {
  em_coleta:  { label: 'Em Coleta',  color: '#F59E0B', bg: '#FEF3C7' },
  em_analise: { label: 'Em Análise', color: '#3B82F6', bg: '#DBEAFE' },
  em_revisao: { label: 'Em Revisão', color: '#8B5CF6', bg: '#EDE9FE' },
  concluida:  { label: 'Concluída',  color: '#10B981', bg: '#D1FAE5' },
  entregue:   { label: 'Entregue',   color: '#059669', bg: '#A7F3D0' },
  cancelada:  { label: 'Cancelada',  color: '#EF4444', bg: '#FEE2E2' },
};

export const STATUS_DOCUMENTO = {
  pendente:            { label: 'Pendente',            color: '#F59E0B' },
  enviado:             { label: 'Enviado',             color: '#3B82F6' },
  aprovado:            { label: 'Aprovado',            color: '#10B981' },
  rejeitado:           { label: 'Rejeitado',           color: '#EF4444' },
  correcao_solicitada: { label: 'Correção Solicitada', color: '#F97316' },
};

export const STATUS_CLIENTE = {
  ativo:     { label: 'Ativo',     color: '#10B981' },
  pendente:  { label: 'Pendente',  color: '#F59E0B' },
  inativo:   { label: 'Inativo',   color: '#6B7280' },
  concluido: { label: 'Concluído', color: '#3B82F6' },
};
