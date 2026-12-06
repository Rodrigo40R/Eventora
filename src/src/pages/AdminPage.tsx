import { useState } from 'react';
import SEO from '../components/SEO';
import TablaEventos from '../components/TablaEventos';
import FormularioEvento from '../components/FormularioEvento';
import Buscador from '../components/Buscador';
import useEventos from '../hooks/useEventos';
import { crearEvento, editarEvento, eliminarEvento, mensajeError } from '../services/eventosService';
import type { Evento, EventoDatos } from '../types/evento';

export default function AdminPage() {
  const datos = useEventos();
  const [formulario, setFormulario] = useState(false);
  const [seleccionado, setSeleccionado] = useState<Evento | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const abrir = (evento: Evento | null) => {
    setSeleccionado(evento);
    setFormulario(true);
    setMensaje('');
    setError('');
  };

  const guardar = async (evento: EventoDatos) => {
    setOcupado(true);
    setError('');
    setMensaje('');
    try {
      if (seleccionado) {
        await editarEvento(seleccionado.id, evento);
      } else {
        await crearEvento(evento);
      }
      setMensaje(seleccionado ? 'Evento actualizado.' : 'Evento creado.');
      setFormulario(false);
      await datos.cargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  };

  const eliminar = async (evento: Evento) => {
    if (!window.confirm(`¿Eliminar ${evento.nombre}?`)) {
      return;
    }
    setOcupado(true);
    setError('');
    setMensaje('');
    try {
      await eliminarEvento(evento.id);
      if (seleccionado?.id === evento.id) {
        setFormulario(false);
      }
      setMensaje('Evento eliminado.');
      await datos.cargar();
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  };

  return (
    <main className="contenedor bloque">
      <SEO
        titulo="Administracion"
        descripcion="Panel de gestion de eventos."
        privado
      />
      <p className="sobrelinea">ROL: ADMINISTRADOR</p>
      <div className="titulo-panel">
        <div>
          <h1>Gestion de eventos</h1>
          <p className="muted">Crea, modifica y elimina eventos de la agenda.</p>
        </div>
        <button
          className="boton"
          disabled={ocupado}
          onClick={() => abrir(null)}
        >
          + Nuevo evento
        </button>
      </div>
      <div className="resumen">
        <strong>{datos.eventos.length}</strong>
        {' eventos registrados'}
      </div>
      {mensaje && (
        <p role="status" className="exito">{mensaje}</p>
      )}
      {error && (
        <p role="alert" className="error">{error}</p>
      )}
      {formulario && (
        <FormularioEvento
          key={seleccionado?.id ?? 'nuevo'}
          evento={seleccionado}
          guardar={guardar}
          cancelar={() => setFormulario(false)}
          ocupado={ocupado}
        />
      )}
      <section className="caja">
        <h2>Listado de eventos</h2>
        <Buscador
          buscar={datos.buscar}
          categoria={datos.categoria}
          cambiarBusqueda={datos.setBuscar}
          cambiarCategoria={datos.setCategoria}
        />
        {datos.cargando ? (
          <p role="status">Cargando eventos...</p>
        ) : (
          datos.error ? (
            <p role="alert" className="error">{datos.error}</p>
          ) : (
            <TablaEventos
              eventos={datos.filtrados}
              editar={abrir}
              eliminar={eliminar}
              ocupado={ocupado}
            />
          )
        )}
      </section>
    </main>
  );
}
