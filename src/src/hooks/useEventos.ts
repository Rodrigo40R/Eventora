import { useCallback, useEffect, useState } from 'react';
import { listarEventos, mensajeError } from '../services/eventosService';
import type { Evento } from '../types/evento';
import { texto } from '../types/evento';

export default function useEventos() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [buscar, setBuscar] = useState('');
  const [categoria, setCategoria] = useState('');
  const cargar = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      setEventos(await listarEventos());
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setCargando(false);
    }
  }, []);
  useEffect(() => {
    void cargar();
  }, [cargar]);
  const filtrados = eventos.filter(e =>
    texto(`${e.nombre} ${e.ubicacion}`).toLowerCase().includes(texto(buscar).toLowerCase()) &&
    (!categoria || e.categoria === categoria)
  );
  return {
    eventos,
    filtrados,
    cargando,
    error,
    cargar,
    buscar,
    setBuscar,
    categoria,
    setCategoria
  };
}
