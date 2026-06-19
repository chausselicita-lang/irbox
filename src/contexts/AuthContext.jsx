import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  const carregarPerfil = useCallback(async (userId) => {
    const { data, error } = await supabase
      .from('irbox_perfis')
      .select('*')
      .eq('id', userId)
      .single();

    if (!error && data) setPerfil(data);
    else setPerfil(null);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) carregarPerfil(session.user.id).finally(() => setLoading(false));
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) carregarPerfil(session.user.id);
      else { setPerfil(null); setLoading(false); }
    });

    return () => subscription.unsubscribe();
  }, [carregarPerfil]);

  async function login(email, senha) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) throw error;
    return data;
  }

  async function registrar(email, senha, nome, tipoPerfil) {
    const { data, error } = await supabase.auth.signUp({ email, password: senha });
    if (error) throw error;

    if (data.user) {
      const { error: perfilError } = await supabase.from('irbox_perfis').insert({
        id: data.user.id,
        nome,
        email,
        tipo_perfil: tipoPerfil,
      });
      if (perfilError) throw perfilError;

      if (tipoPerfil === 'contador') {
        const { error: contError } = await supabase.from('irbox_contadores').insert({
          perfil_id: data.user.id,
          nome_escritorio: `Escritório de ${nome}`,
        });
        if (contError) throw contError;
      }
    }

    return data;
  }

  async function logout() {
    await supabase.auth.signOut();
    setPerfil(null);
    setSession(null);
  }

  const isContador = perfil?.tipo_perfil === 'contador';
  const isCliente = perfil?.tipo_perfil === 'cliente';

  return (
    <AuthContext.Provider value={{
      session,
      perfil,
      loading,
      isContador,
      isCliente,
      user: session?.user ?? null,
      login,
      registrar,
      logout,
      recarregarPerfil: () => session?.user && carregarPerfil(session.user.id),
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
