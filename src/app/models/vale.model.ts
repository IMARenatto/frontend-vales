export interface Vale {
  _id: string;
  id: number;
  titulo: string;
  descripcion: string;
  imagen: string;
  estado: 'disponible' | 'solicitado' | 'canjeado';
  mes_sugerido: string;
}