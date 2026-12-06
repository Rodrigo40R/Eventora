import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';

export default function Navbar() {
  const { session, rol, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const salir = async () => {
    setError('');
    try {
      await logout();
      navigate('/');
    } catch {
      setError('No se pudo cerrar sesion.');
    }
  };

  return (
    <header className="cabecera">
      <div className="contenedor nav">
        <Link to="/" className="marca">
          <img
            src={logo}
            alt="Logotipo de Eventora"
            width="42"
            height="42"
          />
          <span>
            eventora
            <span className="punto">.</span>
          </span>
        </Link>
        <nav aria-label="Navegacion principal">
          <Link to="/">Inicio</Link>
          <Link to="/#eventos">Eventos</Link>
          {session ? (
            <>
              {rol && (
                <Link to={rol === 'administrador' ? '/admin' : '/invitado'}>Mi panel</Link>
              )}
              <button className="boton secundario" onClick={salir}>Cerrar sesion</button>
            </>
          ) : (
            <Link className="boton" to="/login">Iniciar sesion</Link>
          )}
        </nav>
      </div>
      {error && (
        <p role="alert" className="contenedor error">{error}</p>
      )}
    </header>
  );
}
