import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/SEO';
import { validarFormulario } from '../components/validarFormulario';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const { login, session, rol } = useAuth();
  const navigate = useNavigate();

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const mensaje = validarFormulario(e.currentTarget);
    if (mensaje) {
      setError(mensaje);
      return;
    }
    setOcupado(true);
    try {
      const r = await login(email.trim(), password);
      navigate(r === 'administrador' ? '/admin' : r === 'invitado' ? '/invitado' : '/unauthorized', { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al iniciar sesion.');
    } finally {
      setOcupado(false);
    }
  };

  if (session && rol) {
    return (
      <Navigate replace to={rol === 'administrador' ? '/admin' : '/invitado'} />
    );
  }

  return (
    <main className="contenedor bloque login">
      <SEO
        titulo="Iniciar sesion"
        descripcion="Acceso al sistema de gestion de eventos."
        privado
      />
      <section className="caja">
        <p className="sobrelinea">ACCESO PRIVADO</p>
        <h1>Iniciar sesion</h1>
        <p className="muted">Ingresa las credenciales de tu cuenta.</p>
        <form noValidate onSubmit={enviar}>
          <label>
            Correo electronico
            <input
              name="correo electronico"
              required
              type="email"
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>
          <label>
            Contraseña
            <input
              name="contraseña"
              required
              type="password"
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="error">{error}</p>
          )}
          <button
            className="boton"
            type="submit"
            disabled={ocupado}
          >
            {ocupado ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <Link to="/">Volver al inicio</Link>
      </section>
    </main>
  );
}
