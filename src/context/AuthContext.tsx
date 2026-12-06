import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { iniciarSesion, cerrarSesion, supabase } from '../services/authService';
import { obtenerRol } from '../types/auth';
import type { Rol } from '../types/auth';

interface AuthDatos {
  session: Session | null;
  rol: Rol | null;
  cargando: boolean;
  login: (email: string, password: string) => Promise<Rol | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthDatos | null>(null);
export const AuthProvider = ({ children }: {
  children: ReactNode;
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [cargando, setCargando] = useState(!!supabase);

  useEffect(() => {
    if (!supabase) {
      return;
    }
    // Recupera la sesion guardada y escucha la renovacion del JWT.
    const { data } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSession(nuevaSesion);
      setCargando(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const login = async (email: string, password: string) => {
    const nueva = await iniciarSesion(email, password);
    setSession(nueva);
    return obtenerRol(nueva?.user.app_metadata.rol);
  };

  const logout = async () => {
    await cerrarSesion();
    setSession(null);
  };

  const rol = obtenerRol(session?.user.app_metadata.rol);

  return (
    <AuthContext.Provider
      value={{
        session,
        rol,
        cargando,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('Falta AuthProvider');
  }
  return contexto;
};
