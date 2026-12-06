import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Evento, EventoDatos } from '../types/evento';
import { categorias, texto } from '../types/evento';
import { validarFormulario } from './validarFormulario';

const inicial = {
  nombre: '',
  descripcion: '',
  categoria: categorias[0],
  fecha: '',
  hora: '',
  ubicacion: '',
  precio: '0',
  capacidad: ''
};

interface Props {
  evento: Evento | null;
  guardar: (datos: EventoDatos) => Promise<void>;
  cancelar: () => void;
  ocupado: boolean;
}

export default function FormularioEvento({
  evento,
  guardar,
  cancelar,
  ocupado
}: Props) {
  const [datos, setDatos] = useState(evento ? {
    nombre: evento.nombre,
    descripcion: evento.descripcion,
    categoria: evento.categoria,
    fecha: evento.fecha,
    hora: evento.hora.slice(0, 5),
    ubicacion: evento.ubicacion,
    precio: String(evento.precio),
    capacidad: String(evento.capacidad)
  } : inicial);
  const [error, setError] = useState('');

  const cambio = (campo: keyof typeof inicial, valor: string) => setDatos(prev => ({
    ...prev,
    [campo]: valor
  }));
  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const mensaje = validarFormulario(e.currentTarget);
    if (mensaje) {
      setError(mensaje);
      return;
    }
    const nombre = texto(datos.nombre.trim());
    const descripcion = texto(datos.descripcion.trim());
    const ubicacion = texto(datos.ubicacion.trim());
    const precio = Number(datos.precio);
    const capacidad = Number(datos.capacidad);
    if (nombre.length < 3 || descripcion.length < 10 || ubicacion.length < 3) {
      setError('Nombre y lugar: minimo 3 caracteres. Descripcion: minimo 10.');
      return;
    }
    if (!datos.fecha || !datos.hora || !categorias.includes(datos.categoria)) {
      setError('Completa la fecha, hora y categoria.');
      return;
    }
    if (
      !datos.precio.trim() ||
      !Number.isFinite(precio) ||
      precio < 0 ||
      precio > 999999.99 ||
      !datos.capacidad.trim() ||
      !Number.isInteger(capacidad) ||
      capacidad < 1 ||
      capacidad > 1000000
    ) {
      setError('Ingresa un precio valido y una capacidad entera mayor a cero.');
      return;
    }
    await guardar({
      ...datos,
      nombre,
      descripcion,
      ubicacion,
      precio,
      capacidad
    });
  };

  return (
    <section className="caja formulario-evento" aria-labelledby="titulo-form">
      <h2 id="titulo-form">{evento ? 'Editar evento' : 'Nuevo evento'}</h2>
      <form noValidate onSubmit={enviar}>
        <div className="campos">
          <label>
            Nombre
            <input
              name="nombre"
              required
              minLength={3}
              maxLength={100}
              value={datos.nombre}
              onChange={e => cambio('nombre', e.target.value)}
            />
          </label>
          <label>
            Categoria
            <select
              name="categoria"
              value={datos.categoria}
              onChange={e => cambio('categoria', e.target.value)}
            >
              {categorias.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="ancho">
            Descripcion
            <textarea
              name="descripcion"
              required
              minLength={10}
              maxLength={600}
              rows={3}
              value={datos.descripcion}
              onChange={e => cambio('descripcion', e.target.value)}
            />
          </label>
          <label>
            Fecha
            <input
              name="fecha"
              required
              type="date"
              value={datos.fecha}
              onChange={e => cambio('fecha', e.target.value)}
            />
          </label>
          <label>
            Hora
            <input
              name="hora"
              required
              type="time"
              value={datos.hora}
              onChange={e => cambio('hora', e.target.value)}
            />
          </label>
          <label className="ancho">
            Ubicacion
            <input
              name="ubicacion"
              required
              minLength={3}
              maxLength={150}
              value={datos.ubicacion}
              onChange={e => cambio('ubicacion', e.target.value)}
            />
          </label>
          <label>
            Precio (Bs)
            <input
              name="precio"
              required
              type="number"
              min="0"
              max="999999.99"
              step="0.01"
              value={datos.precio}
              onChange={e => cambio('precio', e.target.value)}
            />
          </label>
          <label>
            Capacidad
            <input
              name="capacidad"
              required
              type="number"
              min="1"
              max="1000000"
              step="1"
              value={datos.capacidad}
              onChange={e => cambio('capacidad', e.target.value)}
            />
          </label>
        </div>
        {error && (
          <p className="error" role="alert">{error}</p>
        )}
        <div className="acciones">
          <button
            className="boton"
            disabled={ocupado}
            type="submit"
          >
            {ocupado ? 'Guardando...' : 'Guardar evento'}
          </button>
          <button
            className="boton secundario"
            type="button"
            disabled={ocupado}
            onClick={cancelar}
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
