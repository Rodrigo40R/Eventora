import axios from 'axios';
import { baseURL, clave, configurado, supabase } from './authService';
import type { Evento, EventoDatos } from '../types/evento';

const API = axios.create({
  baseURL: `${baseURL}/rest/v1`,
  headers: { apikey: clave, 'Content-Type': 'application/json' },
  timeout: 15000
});
// Enviar el JWT vigente en las peticiones privadas.
API.interceptors.request.use(async (config) => {
  if (!configurado || !supabase) {
    throw new Error('Falta configurar Supabase en .env.local.');
  }
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    config.headers.Authorization = `Bearer ${data.session.access_token}`;
  }
  return config;
});
export const listarEventos = async () => {
  const respuesta = await API.get<Evento[]>('/eventos', {
    params: {
      select: '*',
      order: 'fecha.asc,hora.asc'
    }
  });
  return respuesta.data;
};

export const crearEvento = async (evento: EventoDatos) => {
  const respuesta = await API.post<Evento[]>('/eventos', evento, { headers: { Prefer: 'return=representation' } });
  if (!respuesta.data.length) {
    throw new Error('No se creo el evento.');
  }
};

export const editarEvento = async (id: number, evento: EventoDatos) => {
  // PUT reemplaza el registro completo identificado por su clave primaria.
  const respuesta = await API.put<Evento[]>('/eventos', { id, ...evento }, {
    params: { id: `eq.${id}` },
    headers: { Prefer: 'return=representation' }
  });
  if (!respuesta.data.length) {
    throw new Error('No se modifico el evento.');
  }
};

export const eliminarEvento = async (id: number) => {
  const respuesta = await API.delete<Evento[]>('/eventos', {
    params: { id: `eq.${id}` },
    headers: { Prefer: 'return=representation' }
  });
  if (!respuesta.data.length) {
    throw new Error('No se elimino el evento o no tienes permiso.');
  }
};

export const mensajeError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401 || error.response?.status === 403) {
      return 'Acceso no autorizado. Revisa tu sesion y permisos.';
    }
    if (error.response?.status === 404) {
      return 'No se encontro la tabla eventos. Ejecuta el script SQL.';
    }
    return 'No se pudo completar la operacion. Revisa la API y los datos.';
  }
  return error instanceof Error ? error.message : 'Ocurrio un error inesperado.';
};
