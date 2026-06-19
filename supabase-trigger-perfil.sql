-- ============================================================
-- IRBOX — Trigger: auto-criar perfil ao registrar usuário
-- Cole e execute no Supabase SQL Editor
-- ============================================================

-- Função SECURITY DEFINER — roda com privilégios elevados,
-- contornando RLS. Cria irbox_perfis e irbox_contadores
-- automaticamente ao inserir em auth.users.
CREATE OR REPLACE FUNCTION public.irbox_handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS
$$
DECLARE
  v_nome        TEXT;
  v_tipo_perfil TEXT;
BEGIN
  v_nome        := COALESCE(NEW.raw_user_meta_data->>'nome',        split_part(NEW.email, '@', 1));
  v_tipo_perfil := COALESCE(NEW.raw_user_meta_data->>'tipo_perfil', 'cliente');

  INSERT INTO public.irbox_perfis (id, nome, email, tipo_perfil)
  VALUES (NEW.id, v_nome, NEW.email, v_tipo_perfil)
  ON CONFLICT (id) DO NOTHING;

  IF v_tipo_perfil = 'contador' THEN
    INSERT INTO public.irbox_contadores (perfil_id, nome_escritorio)
    VALUES (NEW.id, CONCAT('Escritório de ', v_nome))
    ON CONFLICT DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

-- Trigger que dispara após INSERT em auth.users
DROP TRIGGER IF EXISTS irbox_on_auth_user_created ON auth.users;
CREATE TRIGGER irbox_on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.irbox_handle_new_user();
