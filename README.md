# Eventora — Tecnologias Web II
Sistema de gestion de eventos. React, TypeScript, Vite, React Router, Axios, Supabase Auth y React Helmet Async. Datos iniciales ficticios. Sin participantes, inscripciones ni pagos.

## 1. Crear la API en linea
1. En https://supabase.com/dashboard crea un proyecto nuevo.
2. En SQL Editor ejecuta `supabase/01_eventos.sql` una sola vez. Verifica la tabla eventos en Table Editor.
3. En Authentication > Users crea dos usuarios con correo `admin@example.com` e `invitado@example.com`. Asigna contraseñas distintas de al menos 8 caracteres y activa la confirmacion automatica de correo. No uses contraseñas personales ni las publiques.
4. Ejecuta `supabase/02_roles.sql`. Deben aparecer las dos cuentas con sus roles. Si usas otros correos, actualiza el script. Si ya habias iniciado sesion, cierra y vuelve a entrar para renovar el JWT.
5. Copia Project URL y la clave Publishable (`sb_publishable_...`, o clave anon antigua) desde Connect o Settings > API Keys. Nunca uses service_role ni sb_secret en el frontend.

## 2. Ejecutar localmente
Abre PowerShell en la carpeta Eventora (donde esta package.json). Node.js 22 actualizado recomendado.
```powershell
Copy-Item .env.example .env.local
notepad .env.local
```
Reemplaza los valores de ejemplo con tu URL y clave publica. Guarda y ejecuta:
```powershell
npm install
npm run dev
```
Abre la URL que indica Vite. En Sublime Text usa File > Open Folder y abre Eventora. No necesitas XAMPP. Reinicia Vite si cambias .env.local.

## 3. Pruebas
- Inicio: agenda dinamica, tres secciones informativas y filtros por nombre, lugar y categoria.
- Login: credenciales incorrectas y correctas; recarga para comprobar persistencia.
- Admin: crea, edita y elimina un evento de prueba. Recarga y verifica Table Editor.
- Invitado: verifica que no aparecen botones de escritura. Visita /admin para comprobar acceso denegado. Sin sesion, las rutas privadas redirigen al login.
- DevTools > Network: GET, POST, PUT y DELETE en /rest/v1/eventos. Las peticiones privadas llevan Authorization: Bearer JWT. No compartas tokens. PUT en PostgREST reemplaza/upserta una fila por clave primaria; el formulario envia el registro completo.
- Las politicas RLS restringen escritura en la API, no solo en React. UPDATE/DELETE sin permiso pueden devolver una lista vacia. La agenda publica es intencional. El SDK de Supabase administra el JWT y su renovacion; Context API comparte la sesion. El cierre de sesion revoca el refresh token; los JWT emitidos pueden seguir validos hasta expirar.
- Prueba /ruta-inexistente y los tres tamaños de pantalla. Audita la landing / en Lighthouse, no las rutas privadas (noindex).

## 4. Compilar y desplegar
```powershell
npm run build
npm run preview
```
Crea un repositorio vacio de GitHub:
```powershell
git init
git add .
git commit -m "Proyecto final Eventora"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```
En https://vercel.com/new importa el repositorio. Framework Vite, Root Directory ./, Build Command npm run build, Output Directory dist. Configura VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en Environment Variables y despliega. vercel.json permite recargar rutas internas. Comprueba la URL desde otro navegador, prueba ambos roles y CRUD.

## 5. Entrega
El PDF de la materia exige carpeta src comprimida con primer nombre y apellido, URL funcional, informe tecnico PDF de al menos 5 paginas y defensa. Conserva el repositorio completo con scripts SQL, robots.txt y configuracion Vercel. Obtiene capturas reales para el informe despues del despliegue y guarda la auditoria Lighthouse.

## Organizacion
components: componentes reutilizables, formularios, SEO y proteccion de rutas.
pages: inicio, login, administrador, invitado y errores.
services: autenticacion y peticiones REST con Axios.
context: sesion y rol global.
hooks: carga y filtros de eventos.
routes, types, assets: navegacion, interfaces y recursos.
