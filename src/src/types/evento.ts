export interface EventoDatos {
  nombre: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  precio: number;
  capacidad: number;
}

export interface Evento extends EventoDatos {
  id: number;
}

export const categorias = ['Cultural', 'Musical', 'Deportivo', 'Tecnologico', 'Otro'];
export const texto = (valor: string) => valor.normalize('NFD').replace(/\u0301/g, '').normalize('NFC');
export const fechaVisible = (fecha: string) => fecha.split('-').reverse().join('/');
