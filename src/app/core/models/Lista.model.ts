// ===== LISTA MODELS =====

export interface Lista {
  id: number;
  nombre: string;
  posicion: number;
  archivada: boolean;
  tableroId: number;
  tarjetas?: Tarjeta[];
}

export interface ListaCreateRequest {
  nombre: string;
}

export interface ListaUpdateRequest {
  nombre: string;
}

// ===== TARJETA MODELS =====

export interface Tarjeta {
  id: number;
  titulo: string;
  descripcion?: string;
  posicion: number;
  prioridad: string;
  fechaVencimiento?: string;
  completada: boolean;
  fechaCompletada?: string;
  archivada: boolean;
  listaId: number;
  listaNombre: string;
  creadorId: number;
  creadorNombre: string;
  fechaCreacion: string;
  miembros?: Miembro[];
  etiquetas?: Etiqueta[];
  totalComentarios?: number;
  totalChecklists?: number;
}

export interface Miembro {
  id: number;
  usuarioId: number;
  nombre: string;
  apellido: string;
  email: string;
  avatarUrl?: string;
  rol: string;
}

export interface Etiqueta {
  id: number;
  nombre: string;
  color: string;
}
