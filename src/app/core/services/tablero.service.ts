import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tablero {
  id?: number;
  nombre: string;
  color: string;
  archivado?: boolean;
  workspaceId: number;
  workspaceNombre?: string;
  fechaCreacion?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class TableroService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api';

  obtenerPorWorkspace(workspaceId: number): Observable<ApiResponse<Tablero[]>> {
    return this.http.get<ApiResponse<Tablero[]>>(`${this.apiUrl}/tableros/workspace/${workspaceId}`);
  }

  obtenerPorId(id: number): Observable<ApiResponse<Tablero>> {
    return this.http.get<ApiResponse<Tablero>>(`${this.apiUrl}/tableros/${id}`);
  }

  crear(tablero: { workspaceId: number; nombre: string; color: string }): Observable<ApiResponse<Tablero>> {
    return this.http.post<ApiResponse<Tablero>>(`${this.apiUrl}/tableros`, tablero);
  }

  actualizar(id: number, datos: { nombre?: string; color?: string }): Observable<ApiResponse<Tablero>> {
    return this.http.put<ApiResponse<Tablero>>(`${this.apiUrl}/tableros/${id}`, datos);
  }
}
