import { Helmet } from 'react-helmet-async';

interface Props {
  titulo: string;
  descripcion: string;
  privado?: boolean;
}

export default function SEO({
  titulo,
  descripcion,
  privado = false
}: Props) {

  return (
    <Helmet>
      <title>{titulo} | Eventora</title>
      <meta name="description" content={descripcion} />
      <meta name="robots" content={privado ? 'noindex, nofollow' : 'index, follow'} />
      <meta property="og:title" content={`${titulo} | Eventora`} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
