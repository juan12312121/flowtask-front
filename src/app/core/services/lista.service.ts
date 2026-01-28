import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Importar modelos desde la carpeta models
import {
  Lista,
  ListaCreateRequest,
  ListaUpdateRequest
} from '../models/Lista.model';

// ===== API RESPONSE INTERFACE =====
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class ListaService {
  private apiUrl = 'http://localhost:8080/api/tableros';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene el header con el token de autenticación
   */
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  /**
   * GET /api/tableros/{tableroId}/listas
   * Obtener todas las listas de un tablero
   */
  obtenerListasDelTablero(tableroId: number): Observable<ApiResponse<Lista[]>> {
    return this.http.get<ApiResponse<Lista[]>>(
      `${this.apiUrl}/${tableroId}/listas`,
      { headers: this.getAuthHeaders() }
    );
  }

  /**
   * POST /api/tableros/{tableroId}/listas
   * Crear una nueva lista en un tablero
   */
  crearLista(tableroId: number, lista: ListaCreateRequest): Observable<ApiResponse<Lista>> {
    return this.http.post<ApiResponse<Lista>>(
      `${this.apiUrl}/${tableroId}/listas`,
      lista,
      { headers: this.getAuthHeaders() }
    );
  }

  /**
   * PUT /api/tableros/{tableroId}/listas/{listaId}
   * Actualizar una lista existente
   */
  actualizarLista(
    tableroId: number,
    listaId: number,
    lista: ListaUpdateRequest
  ): Observable<ApiResponse<Lista>> {
    return this.http.put<ApiResponse<Lista>>(
      `${this.apiUrl}/${tableroId}/listas/${listaId}`,
      lista,
      { headers: this.getAuthHeaders() }
    );
  }

  /**
   * PATCH /api/tableros/{tableroId}/listas/{listaId}/archivar
   * Archivar una lista (soft delete)
   */
  archivarLista(tableroId: number, listaId: number): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(
      `${this.apiUrl}/${tableroId}/listas/${listaId}/archivar`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }

  /**
   * DELETE /api/tableros/{tableroId}/listas/{listaId}
   * Eliminar permanentemente una lista
   */
  eliminarLista(tableroId: number, listaId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(
      `${this.apiUrl}/${tableroId}/listas/${listaId}`,
      { headers: this.getAuthHeaders() }
    );
  }

  /**
   * PUT /api/tableros/{tableroId}/listas/reordenar
   * Reordenar las listas de un tablero
   */
  reordenarListas(tableroId: number, nuevasPositiones: number[]): Observable<ApiResponse<void>> {
    return this.http.put<ApiResponse<void>>(
      `${this.apiUrl}/${tableroId}/listas/reordenar`,
      nuevasPositiones,
      { headers: this.getAuthHeaders() }
    );
  }
}
