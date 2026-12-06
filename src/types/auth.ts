export type Rol = 'administrador' | 'invitado';
export const obtenerRol = (valor: unknown): Rol | null => {
  if (valor === 'administrador' || valor === 'invitado') {
    return valor;
  }
  return null;
};
