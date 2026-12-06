import SEO from '../components/SEO';
import Buscador from '../components/Buscador';
import ListaEventos from '../components/ListaEventos';
import useEventos from '../hooks/useEventos';

export default function GuestPage() {
  const datos = useEventos();

  return (
    <main className="contenedor bloque">
      <SEO
        titulo="Panel del invitado"
        descripcion="Consulta de eventos para invitados."
        privado
      />
      <p className="sobrelinea">ROL: INVITADO</p>
      <h1>Consulta de eventos</h1>
      <p className="muted">
        Puedes consultar los eventos disponibles. Este panel es de solo lectura.
      </p>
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
          <ListaEventos eventos={datos.filtrados} />
        )
      )}
    </main>
  );
}
