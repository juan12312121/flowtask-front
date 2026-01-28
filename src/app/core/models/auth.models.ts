export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    tipo: string;
    usuario: Usuario;
  };
}

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  avatarUrl?: string;
  activo: boolean;
  fechaCreacion: string;
}
