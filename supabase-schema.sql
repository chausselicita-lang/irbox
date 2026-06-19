-- ============================================================
-- IRBOX — Schema Completo v1.0
-- Cole este arquivo inteiro no Supabase SQL Editor
-- ============================================================

CREATE OR REPLACE FUNCTION irbox_update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS 'BEGIN NEW.updated_at = NOW(); RETURN NEW; END;';

-- perfis
CREATE TABLE IF NOT EXISTS public.irbox_perfis (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome            TEXT NOT NULL,
  email           TEXT NOT NULL,
  tipo_perfil     TEXT NOT NULL CHECK (tipo_perfil IN ('contador', 'cliente')),
  avatar_url      TEXT,
  telefone        TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_perfis_tipo ON public.irbox_perfis(tipo_perfil);
ALTER TABLE public.irbox_perfis ENABLE ROW LEVEL SECURITY;
CREATE POLICY "perfil_proprio" ON public.irbox_perfis FOR ALL USING (auth.uid() = id);
CREATE TRIGGER trg_irbox_perfis_updated_at BEFORE UPDATE ON public.irbox_perfis FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- contadores
CREATE TABLE IF NOT EXISTS public.irbox_contadores (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  perfil_id         UUID NOT NULL REFERENCES public.irbox_perfis(id) ON DELETE CASCADE,
  nome_escritorio   TEXT NOT NULL,
  crc               TEXT,
  cnpj              TEXT,
  telefone_comercial TEXT,
  endereco          TEXT,
  plano             TEXT DEFAULT 'basico' CHECK (plano IN ('basico', 'profissional', 'empresarial')),
  max_clientes      INTEGER DEFAULT 50,
  trial_ativo       BOOLEAN DEFAULT true,
  trial_expira_em   TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days'),
  created_at        TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at        TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_contadores_perfil ON public.irbox_contadores(perfil_id);
ALTER TABLE public.irbox_contadores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_proprio" ON public.irbox_contadores FOR ALL USING (perfil_id = auth.uid());
CREATE TRIGGER trg_irbox_contadores_updated_at BEFORE UPDATE ON public.irbox_contadores FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- clientes
CREATE TABLE IF NOT EXISTS public.irbox_clientes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  contador_id     UUID NOT NULL REFERENCES public.irbox_contadores(id) ON DELETE CASCADE,
  perfil_id       UUID REFERENCES public.irbox_perfis(id) ON DELETE SET NULL,
  nome            TEXT NOT NULL,
  cpf             TEXT,
  email           TEXT NOT NULL,
  telefone        TEXT,
  data_nascimento DATE,
  profissao       TEXT,
  status          TEXT DEFAULT 'pendente' CHECK (status IN ('ativo', 'pendente', 'inativo', 'concluido')),
  observacoes     TEXT,
  ano_referencia  INTEGER DEFAULT EXTRACT(YEAR FROM NOW())::INTEGER,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_clientes_contador ON public.irbox_clientes(contador_id);
CREATE INDEX IF NOT EXISTS idx_irbox_clientes_status   ON public.irbox_clientes(status);
CREATE INDEX IF NOT EXISTS idx_irbox_clientes_perfil   ON public.irbox_clientes(perfil_id);
ALTER TABLE public.irbox_clientes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_ve_clientes" ON public.irbox_clientes FOR ALL USING (contador_id IN (SELECT id FROM public.irbox_contadores WHERE perfil_id = auth.uid()));
CREATE POLICY "cliente_ve_proprio" ON public.irbox_clientes FOR SELECT USING (perfil_id = auth.uid());
CREATE TRIGGER trg_irbox_clientes_updated_at BEFORE UPDATE ON public.irbox_clientes FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- declaracoes
CREATE TABLE IF NOT EXISTS public.irbox_declaracoes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cliente_id      UUID NOT NULL REFERENCES public.irbox_clientes(id) ON DELETE CASCADE,
  contador_id     UUID NOT NULL REFERENCES public.irbox_contadores(id) ON DELETE CASCADE,
  ano_referencia  INTEGER NOT NULL,
  status          TEXT DEFAULT 'em_coleta' CHECK (status IN ('em_coleta', 'em_analise', 'em_revisao', 'concluida', 'entregue', 'cancelada')),
  percentual_conclusao INTEGER DEFAULT 0 CHECK (percentual_conclusao BETWEEN 0 AND 100),
  data_entrega    TIMESTAMPTZ,
  numero_recibo   TEXT,
  observacoes     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(cliente_id, ano_referencia)
);
CREATE INDEX IF NOT EXISTS idx_irbox_declaracoes_cliente  ON public.irbox_declaracoes(cliente_id);
CREATE INDEX IF NOT EXISTS idx_irbox_declaracoes_contador ON public.irbox_declaracoes(contador_id);
CREATE INDEX IF NOT EXISTS idx_irbox_declaracoes_status   ON public.irbox_declaracoes(status);
ALTER TABLE public.irbox_declaracoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_gerencia_declaracoes" ON public.irbox_declaracoes FOR ALL USING (contador_id IN (SELECT id FROM public.irbox_contadores WHERE perfil_id = auth.uid()));
CREATE POLICY "cliente_ve_declaracao" ON public.irbox_declaracoes FOR SELECT USING (cliente_id IN (SELECT id FROM public.irbox_clientes WHERE perfil_id = auth.uid()));
CREATE TRIGGER trg_irbox_declaracoes_updated_at BEFORE UPDATE ON public.irbox_declaracoes FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- solicitacoes
CREATE TABLE IF NOT EXISTS public.irbox_solicitacoes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  declaracao_id   UUID NOT NULL REFERENCES public.irbox_declaracoes(id) ON DELETE CASCADE,
  cliente_id      UUID NOT NULL REFERENCES public.irbox_clientes(id) ON DELETE CASCADE,
  contador_id     UUID NOT NULL REFERENCES public.irbox_contadores(id) ON DELETE CASCADE,
  titulo          TEXT NOT NULL,
  descricao       TEXT,
  prazo           DATE,
  status          TEXT DEFAULT 'aberta' CHECK (status IN ('aberta', 'em_andamento', 'concluida', 'vencida')),
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_solicitacoes_declaracao ON public.irbox_solicitacoes(declaracao_id);
CREATE INDEX IF NOT EXISTS idx_irbox_solicitacoes_cliente    ON public.irbox_solicitacoes(cliente_id);
CREATE INDEX IF NOT EXISTS idx_irbox_solicitacoes_contador   ON public.irbox_solicitacoes(contador_id);
ALTER TABLE public.irbox_solicitacoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_gerencia_solicitacoes" ON public.irbox_solicitacoes FOR ALL USING (contador_id IN (SELECT id FROM public.irbox_contadores WHERE perfil_id = auth.uid()));
CREATE POLICY "cliente_ve_solicitacoes" ON public.irbox_solicitacoes FOR SELECT USING (cliente_id IN (SELECT id FROM public.irbox_clientes WHERE perfil_id = auth.uid()));
CREATE TRIGGER trg_irbox_solicitacoes_updated_at BEFORE UPDATE ON public.irbox_solicitacoes FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- solicitacao_itens
CREATE TABLE IF NOT EXISTS public.irbox_solicitacao_itens (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  solicitacao_id    UUID NOT NULL REFERENCES public.irbox_solicitacoes(id) ON DELETE CASCADE,
  categoria         TEXT NOT NULL CHECK (categoria IN ('saude', 'educacao', 'dependentes', 'rendimentos', 'investimentos', 'bens', 'outros')),
  nome_documento    TEXT NOT NULL,
  descricao         TEXT,
  obrigatorio       BOOLEAN DEFAULT true,
  status            TEXT DEFAULT 'pendente' CHECK (status IN ('pendente', 'enviado', 'aprovado', 'rejeitado', 'correcao_solicitada')),
  ordem             INTEGER DEFAULT 0,
  created_at        TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at        TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_sol_itens_solicitacao ON public.irbox_solicitacao_itens(solicitacao_id);
CREATE INDEX IF NOT EXISTS idx_irbox_sol_itens_categoria   ON public.irbox_solicitacao_itens(categoria);
CREATE INDEX IF NOT EXISTS idx_irbox_sol_itens_status      ON public.irbox_solicitacao_itens(status);
ALTER TABLE public.irbox_solicitacao_itens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "acesso_itens_via_solicitacao" ON public.irbox_solicitacao_itens FOR ALL USING (
  solicitacao_id IN (
    SELECT s.id FROM public.irbox_solicitacoes s JOIN public.irbox_contadores c ON c.id = s.contador_id WHERE c.perfil_id = auth.uid()
    UNION
    SELECT s.id FROM public.irbox_solicitacoes s JOIN public.irbox_clientes cl ON cl.id = s.cliente_id WHERE cl.perfil_id = auth.uid()
  )
);
CREATE TRIGGER trg_irbox_sol_itens_updated_at BEFORE UPDATE ON public.irbox_solicitacao_itens FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- documentos
CREATE TABLE IF NOT EXISTS public.irbox_documentos (
  id                  UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  solicitacao_item_id UUID REFERENCES public.irbox_solicitacao_itens(id) ON DELETE SET NULL,
  cliente_id          UUID NOT NULL REFERENCES public.irbox_clientes(id) ON DELETE CASCADE,
  declaracao_id       UUID REFERENCES public.irbox_declaracoes(id) ON DELETE SET NULL,
  contador_id         UUID NOT NULL REFERENCES public.irbox_contadores(id) ON DELETE CASCADE,
  nome_arquivo        TEXT NOT NULL,
  nome_original       TEXT NOT NULL,
  url_storage         TEXT NOT NULL,
  tipo_arquivo        TEXT NOT NULL CHECK (tipo_arquivo IN ('pdf', 'imagem', 'outro')),
  tamanho_bytes       BIGINT,
  categoria           TEXT CHECK (categoria IN ('saude', 'educacao', 'dependentes', 'rendimentos', 'investimentos', 'bens', 'outros')),
  status              TEXT DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovado', 'rejeitado', 'correcao_solicitada')),
  motivo_rejeicao     TEXT,
  enviado_por         UUID REFERENCES public.irbox_perfis(id),
  created_at          TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at          TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_docs_cliente    ON public.irbox_documentos(cliente_id);
CREATE INDEX IF NOT EXISTS idx_irbox_docs_contador   ON public.irbox_documentos(contador_id);
CREATE INDEX IF NOT EXISTS idx_irbox_docs_declaracao ON public.irbox_documentos(declaracao_id);
CREATE INDEX IF NOT EXISTS idx_irbox_docs_status     ON public.irbox_documentos(status);
CREATE INDEX IF NOT EXISTS idx_irbox_docs_item       ON public.irbox_documentos(solicitacao_item_id);
ALTER TABLE public.irbox_documentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_ve_documentos" ON public.irbox_documentos FOR ALL USING (contador_id IN (SELECT id FROM public.irbox_contadores WHERE perfil_id = auth.uid()));
CREATE POLICY "cliente_ve_proprios_docs" ON public.irbox_documentos FOR ALL USING (cliente_id IN (SELECT id FROM public.irbox_clientes WHERE perfil_id = auth.uid()));
CREATE TRIGGER trg_irbox_documentos_updated_at BEFORE UPDATE ON public.irbox_documentos FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- mensagens
CREATE TABLE IF NOT EXISTS public.irbox_mensagens (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  declaracao_id   UUID NOT NULL REFERENCES public.irbox_declaracoes(id) ON DELETE CASCADE,
  remetente_id    UUID NOT NULL REFERENCES public.irbox_perfis(id) ON DELETE CASCADE,
  destinatario_id UUID NOT NULL REFERENCES public.irbox_perfis(id) ON DELETE CASCADE,
  conteudo        TEXT NOT NULL,
  lida            BOOLEAN DEFAULT false,
  lida_em         TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_msgs_declaracao   ON public.irbox_mensagens(declaracao_id);
CREATE INDEX IF NOT EXISTS idx_irbox_msgs_remetente    ON public.irbox_mensagens(remetente_id);
CREATE INDEX IF NOT EXISTS idx_irbox_msgs_destinatario ON public.irbox_mensagens(destinatario_id);
CREATE INDEX IF NOT EXISTS idx_irbox_msgs_lida         ON public.irbox_mensagens(lida);
ALTER TABLE public.irbox_mensagens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mensagens_participantes" ON public.irbox_mensagens FOR ALL USING (remetente_id = auth.uid() OR destinatario_id = auth.uid());

-- notificacoes
CREATE TABLE IF NOT EXISTS public.irbox_notificacoes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  perfil_id       UUID NOT NULL REFERENCES public.irbox_perfis(id) ON DELETE CASCADE,
  titulo          TEXT NOT NULL,
  mensagem        TEXT,
  tipo            TEXT DEFAULT 'info' CHECK (tipo IN ('info', 'success', 'warning', 'danger')),
  categoria       TEXT CHECK (categoria IN ('documento_enviado', 'documento_aprovado', 'documento_rejeitado', 'prazo_vencendo', 'mensagem_nova', 'solicitacao_criada', 'declaracao_atualizada', 'correcao_solicitada')),
  lida            BOOLEAN DEFAULT false,
  lida_em         TIMESTAMPTZ,
  referencia_id   UUID,
  referencia_tipo TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_notif_perfil ON public.irbox_notificacoes(perfil_id);
CREATE INDEX IF NOT EXISTS idx_irbox_notif_lida   ON public.irbox_notificacoes(lida);
ALTER TABLE public.irbox_notificacoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notificacao_propria" ON public.irbox_notificacoes FOR ALL USING (perfil_id = auth.uid());

-- checklists_template
CREATE TABLE IF NOT EXISTS public.irbox_checklists_template (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  contador_id     UUID NOT NULL REFERENCES public.irbox_contadores(id) ON DELETE CASCADE,
  nome            TEXT NOT NULL,
  descricao       TEXT,
  ativo           BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_cht_contador ON public.irbox_checklists_template(contador_id);
ALTER TABLE public.irbox_checklists_template ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contador_gerencia_templates" ON public.irbox_checklists_template FOR ALL USING (contador_id IN (SELECT id FROM public.irbox_contadores WHERE perfil_id = auth.uid()));
CREATE TRIGGER trg_irbox_cht_updated_at BEFORE UPDATE ON public.irbox_checklists_template FOR EACH ROW EXECUTE FUNCTION irbox_update_updated_at();

-- checklist_template_itens
CREATE TABLE IF NOT EXISTS public.irbox_checklist_template_itens (
  id                    UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  checklist_template_id UUID NOT NULL REFERENCES public.irbox_checklists_template(id) ON DELETE CASCADE,
  categoria             TEXT NOT NULL CHECK (categoria IN ('saude', 'educacao', 'dependentes', 'rendimentos', 'investimentos', 'bens', 'outros')),
  nome_documento        TEXT NOT NULL,
  descricao             TEXT,
  obrigatorio           BOOLEAN DEFAULT true,
  ordem                 INTEGER DEFAULT 0,
  created_at            TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_cht_itens_template ON public.irbox_checklist_template_itens(checklist_template_id);
ALTER TABLE public.irbox_checklist_template_itens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "acesso_cht_itens_via_template" ON public.irbox_checklist_template_itens FOR ALL USING (
  checklist_template_id IN (
    SELECT t.id FROM public.irbox_checklists_template t JOIN public.irbox_contadores c ON c.id = t.contador_id WHERE c.perfil_id = auth.uid()
  )
);

-- audit_logs
CREATE TABLE IF NOT EXISTS public.irbox_audit_logs (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  perfil_id        UUID REFERENCES public.irbox_perfis(id),
  acao             TEXT NOT NULL,
  tabela           TEXT NOT NULL,
  registro_id      UUID,
  dados_anteriores JSONB,
  dados_novos      JSONB,
  created_at       TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_irbox_audit_perfil ON public.irbox_audit_logs(perfil_id);
CREATE INDEX IF NOT EXISTS idx_irbox_audit_tabela ON public.irbox_audit_logs(tabela);
CREATE INDEX IF NOT EXISTS idx_irbox_audit_data   ON public.irbox_audit_logs(created_at);
ALTER TABLE public.irbox_audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "audit_leitura_proprio" ON public.irbox_audit_logs FOR SELECT USING (perfil_id = auth.uid());

-- Storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('documentos-ir', 'documentos-ir', false, 52428800, ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/heic'])
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "upload_cliente_contador" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'documentos-ir' AND auth.uid() IS NOT NULL);
CREATE POLICY "leitura_autenticada" ON storage.objects FOR SELECT USING (bucket_id = 'documentos-ir' AND auth.uid() IS NOT NULL);
CREATE POLICY "delete_proprio" ON storage.objects FOR DELETE USING (bucket_id = 'documentos-ir' AND owner = auth.uid());

NOTIFY pgrst, 'reload schema';
