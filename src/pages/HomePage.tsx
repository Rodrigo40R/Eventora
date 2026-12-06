import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ListaEventos from '../components/ListaEventos';
import Buscador from '../components/Buscador';
import useEventos from '../hooks/useEventos';

export default function HomePage() {
  const datos = useEventos();

  return (
    <main>
      <SEO
        titulo="Descubre tu proximo evento"
        descripcion="Explora la agenda de eventos de Eventora. Consulta fechas, lugares, categorias y precios."
      />
      <section className="hero">
        <div className="contenedor hero-grid">
          <div>
            <p className="sobrelinea">TU AGENDA DE EVENTOS</p>
            <h1>Los mejores momentos empiezan aqui.</h1>
            <p>
              Encuentra eventos culturales, musicales, deportivos y tecnologicos en un solo lugar.
            </p>
            <a className="boton" href="#eventos">Explorar eventos</a>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <span>EVENTORA / AGENDA</span>
            <strong>
              01
              <span>.</span>
            </strong>
            <p>
              Descubre.
              <br />
              Organiza.
              <br />
              Disfruta.
            </p>
          </div>
        </div>
      </section>
      <section className="contenedor bloque" id="eventos">
        <p className="sobrelinea">01 / AGENDA</p>
        <h2>Eventos disponibles</h2>
        <p className="muted">Consulta los detalles y encuentra tu siguiente plan.</p>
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
      </section>
      <section className="franja">
        <div className="contenedor bloque">
          <p className="sobrelinea">02 / CATEGORIAS</p>
          <h2>Un evento para cada interes</h2>
          <div className="tarjetas categorias">
            {[
              ['Cultura', 'Arte, exposiciones y actividades locales.'],
              ['Musica', 'Conciertos y festivales.'],
              ['Deporte', 'Encuentros y actividades deportivas.'],
              ['Tecnologia', 'Charlas, talleres y conferencias.']
            ].map(([titulo, descripcion]) => (
              <article className="tarjeta" key={titulo}>
                <h3>{titulo}</h3>
                <p>{descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="contenedor bloque">
        <p className="sobrelinea">03 / SOBRE NOSOTROS</p>
        <h2>Organizacion simple, informacion clara.</h2>
        <p>
          Eventora centraliza la gestion de eventos y facilita la consulta de su agenda. Inicia sesion para acceder al panel correspondiente a tu rol.
        </p>
        <Link to="/login" className="boton secundario">Acceder al sistema</Link>
      </section>
    </main>
  );
}
