import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { TableroService } from '../../core/services/tablero.service';
import { ListaService } from '../../core/services/lista.service';
import { Sidebar } from '../../componentes/sidebar/sidebar';
import { Header } from '../../componentes/header/header';
import { Lista, ListaCreateRequest } from '../../core/models/Lista.model';

@Component({
  selector: 'app-tableros',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Sidebar, Header],
  templateUrl: './tableros.html',
  styleUrl: './tableros.css',
})
export class Tableros implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);
  private tableroService = inject(TableroService);
  private listaService = inject(ListaService);

  tableroId: number | null = null;
  tableroNombre: string = '';
  tableroColor: string = '#0079bf';
  isLoading = true;
  sidebarOpen = false;
  sidebarCollapsed = false;
  creandoLista = false; // ✅ Estado para mostrar loading al crear
  modoCrearLista = false; // ✅ Muestra el input inline
  nombreNuevaLista = ''; // ✅ Valor del input

  // ✅ Listas del tablero
  listas: Lista[] = [];

  ngOnInit(): void {
    // Verificar autenticación
    if (!this.authService.isAuthenticated()) {
      console.warn('Usuario no autenticado');
      this.authService.logout();
      return;
    }

    // Obtener el ID del tablero desde la URL
    this.route.params.subscribe(params => {
      this.tableroId = +params['id'];
      console.log('Tablero ID:', this.tableroId);

      if (this.tableroId) {
        this.cargarTablero();
      } else {
        console.error('ID de tablero inválido');
        this.router.navigate(['/inicio']);
      }
    });
  }

  private cargarTablero(): void {
    if (!this.tableroId) return;

    this.isLoading = true;

    this.tableroService.obtenerPorId(this.tableroId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('✅ Tablero cargado:', response.data);
          this.tableroNombre = response.data.nombre;
          this.tableroColor = response.data.color;

          // ✅ Cargar las listas del tablero
          this.cargarListas();
        }
      },
      error: (error) => {
        console.error('❌ Error al cargar tablero:', error);
        this.isLoading = false;

        if (error.status === 401) {
          console.error('Token inválido o expirado');
          this.authService.logout();
        } else if (error.status === 404) {
          console.error('Tablero no encontrado');
          alert('El tablero no existe o no tienes acceso a él');
          this.router.navigate(['/inicio']);
        } else {
          console.error('Error del servidor:', error.error?.message || 'Error desconocido');
          alert('Error al cargar el tablero');
        }
      }
    });
  }

  // ✅ CARGAR LISTAS DEL TABLERO
  private cargarListas(): void {
    if (!this.tableroId) return;

    this.listaService.obtenerListasDelTablero(this.tableroId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('✅ Listas cargadas:', response.data);
          this.listas = response.data;
          this.isLoading = false;
        }
      },
      error: (error) => {
        console.error('❌ Error al cargar listas:', error);
        this.listas = [];
        this.isLoading = false;
      }
    });
  }

  // ✅ NAVEGACIÓN
  volverAInicio(): void {
    this.router.navigate(['/inicio']);
  }

  // ✅ EVENTOS DEL HEADER
  onMenuToggle(): void {
    this.sidebarOpen = !this.sidebarOpen;
    console.log('Sidebar toggle desde header:', this.sidebarOpen);
  }

  // ✅ EVENTOS DEL SIDEBAR
  onSidebarClose(): void {
    this.sidebarOpen = false;
    console.log('Sidebar cerrado');
  }

  onSidebarToggle(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    console.log('Sidebar collapsed:', this.sidebarCollapsed);
  }

  // ✅ ACCIONES DE LISTAS
  onAddCard(listaId: number): void {
    console.log('Añadir tarjeta a lista:', listaId);
    // TODO: Abrir modal para crear tarjeta
  }

  // ✅ ACTIVAR MODO CREAR LISTA
  onAddList(): void {
    this.modoCrearLista = true;
    this.nombreNuevaLista = '';

    // Enfocar el input después de renderizar
    setTimeout(() => {
      const input = document.querySelector('.new-list-input') as HTMLInputElement;
      if (input) {
        input.focus();
      }
    }, 100);
  }

  // ✅ CREAR NUEVA LISTA
  crearLista(): void {
    if (!this.tableroId) {
      console.error('No hay tablero seleccionado');
      return;
    }

    // Validar que no esté vacío
    if (!this.nombreNuevaLista || this.nombreNuevaLista.trim() === '') {
      console.log('El nombre no puede estar vacío');
      return;
    }

    // Crear objeto de petición (solo con las propiedades que acepta el modelo)
    const nuevaLista: ListaCreateRequest = {
      nombre: this.nombreNuevaLista.trim()
    };

    console.log('📤 Creando lista:', nuevaLista);
    this.creandoLista = true;

    // Llamar al servicio
    this.listaService.crearLista(this.tableroId, nuevaLista).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('✅ Lista creada exitosamente:', response.data);

          // Agregar la nueva lista al array
          this.listas.push(response.data);

          // Resetear estado
          this.creandoLista = false;
          this.modoCrearLista = false;
          this.nombreNuevaLista = '';
        }
      },
      error: (error) => {
        console.error('❌ Error al crear lista:', error);
        this.creandoLista = false;

        if (error.status === 401) {
          alert('Sesión expirada. Por favor inicia sesión nuevamente.');
          this.authService.logout();
        } else if (error.status === 404) {
          alert('Endpoint no encontrado. Verifica que el backend esté correcto.');
        } else {
          alert(error.error?.message || 'Error al crear la lista. Intenta nuevamente.');
        }
      }
    });
  }

  // ✅ CANCELAR CREACIÓN DE LISTA
  cancelarCrearLista(): void {
    this.modoCrearLista = false;
    this.nombreNuevaLista = '';
  }

  onListOptions(listaId: number): void {
    console.log('Opciones de lista:', listaId);
    // TODO: Mostrar menú de opciones (editar, archivar, eliminar)
  }
}
