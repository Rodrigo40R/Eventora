import { categorias } from '../types/evento';

interface Props {
  buscar: string;
  categoria: string;
  cambiarBusqueda: (v: string) => void;
  cambiarCategoria: (v: string) => void;
}

export default function Buscador({
  buscar,
  categoria,
  cambiarBusqueda,
  cambiarCategoria
}: Props) {

  return (
    <div className="filtros">
      <label>
        Buscar evento
        <input
          type="search"
          placeholder="Nombre o lugar"
          value={buscar}
          onChange={e => cambiarBusqueda(e.target.value)}
        />
      </label>
      <label>
        Categoria
        <select value={categoria} onChange={e => cambiarCategoria(e.target.value)}>
          <option value="">Todas</option>
          {categorias.map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
