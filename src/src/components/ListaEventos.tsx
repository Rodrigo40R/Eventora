import type { Evento } from '../types/evento';
import { fechaVisible, texto } from '../types/evento';

interface Props {
  eventos: Evento[];
}

export default function ListaEventos({ eventos }: Props) {
  if (!eventos.length) {
    return (
      <p>No hay eventos disponibles.</p>
    );
  }

  return (
    <div className="tarjetas">
      {eventos.map(evento => (
        <article className="tarjeta" key={evento.id}>
          <div className="tarjeta-top">
            <span className="etiqueta">{texto(evento.categoria)}</span>
            <span>{fechaVisible(evento.fecha)}</span>
          </div>
          <h3>{texto(evento.nombre)}</h3>
          <p>{texto(evento.descripcion)}</p>
          <dl>
            <div>
              <dt>Hora</dt>
              <dd>{evento.hora.slice(0, 5)}</dd>
            </div>
            <div>
              <dt>Lugar</dt>
              <dd>{texto(evento.ubicacion)}</dd>
            </div>
            <div>
              <dt>Precio</dt>
              <dd>{evento.precio === 0 ? 'Gratis' : `Bs ${Number(evento.precio).toFixed(2)}`}</dd>
            </div>
            <div>
              <dt>Capacidad</dt>
              <dd>{evento.capacidad}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}
