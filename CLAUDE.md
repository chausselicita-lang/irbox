# CLAUDE.md — IRBox

## REGRAS ABSOLUTAS PARA TODAS AS SESSÕES

### 🔴 NUNCA faça:
- Alterar o schema SQL (tabelas começam com prefixo `irbox_`)
- Renomear arquivos ou componentes já existentes
- Mudar o Supabase Project ID: `fmkuihcpdsjmsukzjsqm`
- Criar estilos CSS inline avulsos — use apenas Tailwind + variáveis CSS do index.css
- Declarar tarefa concluída sem verificar via `git log` que os arquivos foram gravados
- Criar código com `console.log` desnecessários
- Usar `alert()` nativo — sempre usar o sistema de Toast customizado (ToastContext)
- Perguntar ao usuário — tomar todas as decisões autonomamente

### 🟢 SEMPRE faça:
- Importar componentes UI de `src/components/ui/`
- Usar os hooks existentes de `src/hooks/`
- Usar `src/lib/supabase.js` para o cliente Supabase (nunca recriar)
- Incluir loading states em todas as operações async
- Tratar erros com try/catch em toda chamada ao Supabase
- Verificar com `git log --oneline -5` após cada entrega
- Executar `NOTIFY pgrst, 'reload schema';` após qualquer ALTER TABLE

## CREDENCIAIS
- Supabase URL: `https://fmkuihcpdsjmsukzjsqm.supabase.co`
- Supabase Project ID: `fmkuihcpdsjmsukzjsqm`
- GitHub: `chausselicita-lang/irbox`
- Deploy: Vercel

## DESIGN SYSTEM
- Cores: definidas em `src/index.css` como variáveis CSS `--color-*`
- Fontes: Syne (headings) + DM Sans (body)
- Tema: dark navy com gold (#F5A623) e blue (#1D6FE8)

## ARQUITETURA
- React 18 + Vite + Tailwind CSS v3
- React Router v6 para navegação
- Supabase JS v2 para banco + auth + storage + realtime
- Dois perfis de acesso: `contador` e `cliente`
- Prefixo de todas as tabelas: `irbox_`

## TABELAS (nunca recriar, nunca renomear)
- irbox_perfis
- irbox_contadores
- irbox_clientes
- irbox_declaracoes
- irbox_solicitacoes
- irbox_solicitacao_itens
- irbox_documentos
- irbox_mensagens
- irbox_notificacoes
- irbox_checklists_template
- irbox_checklist_template_itens
- irbox_audit_logs

## STORAGE
- Bucket: `documentos-ir`
- Tamanho máximo: 50MB por arquivo
- Tipos aceitos: PDF, JPEG, PNG, WEBP, HEIC
