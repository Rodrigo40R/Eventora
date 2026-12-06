import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL || '';
export const clave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';
export const configurado =
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) &&
  !!clave &&
  clave !== 'TU_CLAVE_PUBLICA' &&
  !clave.startsWith('sb_secret_');
export const baseURL = url.replace(/\/$/, '');
export const supabase = configurado ? createClient(baseURL, clave) : null;
export const iniciarSesion = async (email: string, password: string) => {
  if (!supabase) {
    throw new Error('Configura las variables de Supabase primero.');
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error('No se pudo iniciar sesion. Revisa tus credenciales y conexion.');
  }
  return data.session;
};

export const cerrarSesion = async () => {
  if (!supabase) {
    return;
  }
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) {
    throw new Error('No se pudo cerrar la sesion. Intenta nuevamente.');
  }
};
