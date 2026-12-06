import type { Evento } from '../types/evento';
import { fechaVisible, texto } from '../types/evento';

interface Props {
  eventos: Evento[];
  editar?: (evento: Evento) => void;
  eliminar?: (evento: Evento) => void;
  ocupado?: boolean;
}

export default function TablaEventos({
  eventos,
  editar,
  eliminar,
  ocupado
}: Props) {
  if (!eventos.length) {
    return (
      <p>No hay eventos registrados.</p>
    );
  }

  return (
    <div
      className="tabla-scroll"
      tabIndex={0}
      role="region"
      aria-label="Tabla de eventos"
    >
      <table>
        <caption className="sr-only">Listado de eventos</caption>
        <thead>
          <tr>
            <th scope="col">Evento</th>
            <th scope="col">Categoria</th>
            <th scope="col">Fecha y hora</th>
            <th scope="col">Lugar</th>
            <th scope="col">Precio</th>
            <th scope="col">Capacidad</th>
            {editar && eliminar && (
              <th scope="col">Acciones</th>
            )}
          </tr>
        </thead>
        <tbody>
          {eventos.map(evento => (
            <tr key={evento.id}>
              <td>
                <strong>{texto(evento.nombre)}</strong>
                <small>{texto(evento.descripcion)}</small>
              </td>
              <td>{texto(evento.categoria)}</td>
              <td>
                {fechaVisible(evento.fecha)}
                <small>{evento.hora.slice(0, 5)}</small>
              </td>
              <td>{texto(evento.ubicacion)}</td>
              <td>Bs {Number(evento.precio).toFixed(2)}</td>
              <td>{evento.capacidad}</td>
              {editar && eliminar && (
                <td>
                  <div className="acciones">
                    <button
                      disabled={ocupado}
                      className="boton secundario"
                      onClick={() => editar(evento)}
                      aria-label={`Editar ${evento.nombre}`}
                    >
                      Editar
                    </button>
                    <button
                      disabled={ocupado}
                      className="boton peligro"
                      onClick={() => eliminar(evento)}
                      aria-label={`Eliminar ${evento.nombre}`}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
