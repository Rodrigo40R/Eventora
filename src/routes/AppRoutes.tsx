import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import AdminPage from '../pages/AdminPage';
import GuestPage from '../pages/GuestPage';
import ErrorPage from '../pages/ErrorPage';

function Paginas() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage />
          }
        />
        <Route
          path="/login"
          element={
            <LoginPage />
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute rolPermitido="administrador">
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invitado"
          element={
            <ProtectedRoute rolPermitido="invitado">
              <GuestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/unauthorized"
          element={
            <ErrorPage acceso />
          }
        />
        <Route
          path="*"
          element={
            <ErrorPage />
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default function AppRoutes() {

  return (
    <BrowserRouter>
      <Paginas />
    </BrowserRouter>
  );
}
