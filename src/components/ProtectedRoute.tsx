import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { Rol } from '../types/auth';
import { useAuth } from '../context/AuthContext';

interface Props {
  children: ReactNode;
  rolPermitido: Rol;
}

export default function ProtectedRoute({
  children,
  rolPermitido
}: Props) {
  const { session, rol, cargando } = useAuth();
  if (cargando) {
    return (
      <main className="contenedor bloque">
        <p role="status">Verificando sesion...</p>
      </main>
    );
  }
  if (!session) {
    return (
      <Navigate to="/login" replace />
    );
  }
  if (rol !== rolPermitido) {
    return (
      <Navigate to="/unauthorized" replace />
    );
  }

  return (
    <>{children}</>
  );
}
