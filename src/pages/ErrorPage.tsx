import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

interface Props {
  acceso?: boolean;
}

export default function ErrorPage({ acceso = false }: Props) {

  return (
    <main className="contenedor bloque">
      <SEO
        titulo={acceso ? 'Acceso denegado' : 'Pagina no encontrada'}
        descripcion="La pagina solicitada no esta disponible."
        privado
      />
      <p className="sobrelinea">{acceso ? '403' : '404'}</p>
      <h1>{acceso ? 'Acceso denegado' : 'Pagina no encontrada'}</h1>
      <p>
        {acceso ? 'Tu cuenta no tiene permiso para acceder a esta pagina.' : 'La direccion solicitada no existe.'}
      </p>
      <Link className="boton" to="/">Volver al inicio</Link>
    </main>
  );
}
