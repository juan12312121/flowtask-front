import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Header } from '../../componentes/header/header';
import { Sidebar } from '../../componentes/sidebar/sidebar';
import { BoardCard, Board } from '../../componentes/board-card/board-card';
import { BoardsSection } from '../../componentes/boards-section/boards-section';
import { CreateBoardModal } from '../../componentes/create-board-modal/create-board-modal';
import { AuthService } from '../../core/services/auth.service';
import { TableroService } from '../../core/services/tablero.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, Header, Sidebar, BoardCard, BoardsSection, CreateBoardModal],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  // Servicios inyectados
  private authService = inject(AuthService);
  private tableroService = inject(TableroService);
  private router = inject(Router);

  sidebarOpen = false;
  sidebarCollapsed = false;
  activeView = 'grid';
  showCreateModal = false;
  isLoading = false;

  // Todos los tableros (se cargarán desde el backend)
  allBoards: Board[] = [];

  ngOnInit(): void {
    // Verificar autenticación
    if (!this.authService.isAuthenticated()) {
      console.warn('Usuario no autenticado');
      this.authService.logout();
      return;
    }

    // Obtener información del usuario
    const currentUser = this.authService.currentUserValue;
    console.log('Usuario actual:', currentUser);

    // Cargar tableros del usuario desde el backend
    this.cargarTableros();
  }

  // ✅ Tableros destacados = Solo los favoritos
  get featuredBoards(): Board[] {
    const favorites = this.allBoards.filter(board => board.isFavorite);
    return favorites;
  }

  // ✅ Tableros recientes = Todos los no-favoritos (o todos si no hay favoritos)
  get recentBoards(): Board[] {
    // Si hay favoritos, excluirlos de recientes para no duplicar
    const nonFavorites = this.allBoards.filter(board => !board.isFavorite);

    // Si NO hay favoritos, mostrar todos como recientes
    if (this.featuredBoards.length === 0) {
      return this.allBoards;
    }

    // Si hay favoritos, solo mostrar los no-favoritos en recientes
    return nonFavorites;
  }

  // Header events
  onMenuToggle(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  // Sidebar events
  onSidebarClose(): void {
    this.sidebarOpen = false;
  }

  onSidebarToggle(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  // Board events
  onBoardClick(board: Board): void {
    console.log('Opening board:', board);
    this.router.navigate(['/tablero', board.id]);
  }

  onFavoriteToggle(board: Board): void {
    const boardIndex = this.allBoards.findIndex(b => b.id === board.id);
    if (boardIndex !== -1) {
      this.allBoards[boardIndex].isFavorite = !this.allBoards[boardIndex].isFavorite;
    }
    console.log('Toggle favorite:', board);
    // TODO: Actualizar en el backend
  }

  onCreateBoard(): void {
    this.showCreateModal = true;
    console.log('Opening create board modal');
  }

  onCloseModal(): void {
    this.showCreateModal = false;
  }

  onBoardCreated(boardData: { nombre: string; color: string; workspaceId: number }): void {
    // Verificar autenticación
    if (!this.authService.isAuthenticated()) {
      console.error('Usuario no autenticado');
      this.authService.logout();
      return;
    }

    this.isLoading = true;

    // Crear tablero en el backend
    this.tableroService.crear({
      workspaceId: boardData.workspaceId,
      nombre: boardData.nombre,
      color: boardData.color
    }).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('✅ Tablero creado exitosamente:', response.data);

          // Obtener iniciales del usuario actual
          const currentUser = this.authService.currentUserValue;
          const userInitials = currentUser
            ? `${currentUser.nombre.charAt(0)}${currentUser.apellido.charAt(0)}`.toUpperCase()
            : 'TU';

          // Agregar el tablero a la vista local
          const newBoard: Board = {
            id: response.data.id || Date.now(),
            title: response.data.nombre,
            description: response.data.workspaceNombre || '',
            gradient: this.getGradientClass(boardData.color),
            isFavorite: false,
            members: [
              {
                initials: userInitials,
                color: boardData.color.startsWith('#') ? boardData.color : '#0079bf'
              }
            ],
            tasksCount: 0,
            attachmentsCount: 0,
            category: 'marketing'
          };

          // Agregar al inicio del array (más reciente primero)
          this.allBoards.unshift(newBoard);

          // Cerrar modal
          this.showCreateModal = false;
          this.isLoading = false;

          console.log('✅ Tablero agregado a la vista como RECIENTE');
        }
      },
      error: (error) => {
        console.error('❌ Error al crear tablero:', error);
        this.isLoading = false;

        if (error.status === 401) {
          console.error('Token inválido o expirado');
          alert('Tu sesión ha expirado. Por favor, inicia sesión nuevamente.');
          this.authService.logout();
        } else {
          const errorMsg = error.error?.message || 'Error desconocido al crear el tablero';
          console.error('Error del servidor:', errorMsg);
          alert(`Error al crear tablero: ${errorMsg}`);
        }
      }
    });
  }

  onViewAll(): void {
    console.log('View all boards');
  }

  // View toggle events
  setView(view: 'grid' | 'list'): void {
    this.activeView = view;
    console.log('View changed to:', view);
  }

  // Cargar tableros desde el backend
  private cargarTableros(): void {
    const currentUser = this.authService.currentUserValue;
    if (!currentUser) return;

    const workspaceId = 1;

    this.isLoading = true;

    this.tableroService.obtenerPorWorkspace(workspaceId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('✅ Tableros cargados desde el backend:', response.data);

          this.allBoards = response.data.map(tablero => ({
            id: tablero.id || 0,
            title: tablero.nombre,
            description: tablero.workspaceNombre || '',
            gradient: this.getGradientClass(tablero.color),
            isFavorite: false,
            members: [
              {
                initials: `${currentUser.nombre.charAt(0)}${currentUser.apellido.charAt(0)}`.toUpperCase(),
                color: tablero.color.startsWith('#') ? tablero.color : '#0079bf'
              }
            ],
            tasksCount: 0,
            attachmentsCount: 0,
            category: 'marketing'
          }));

          this.isLoading = false;
          console.log(`✅ ${this.allBoards.length} tableros cargados`);
        }
      },
      error: (error) => {
        console.error('❌ Error al cargar tableros:', error);
        this.isLoading = false;

        if (error.status === 401) {
          console.error('Token inválido o expirado');
          this.authService.logout();
        } else {
          console.error('Error del servidor:', error.error?.message || 'Error desconocido');
        }
      }
    });
  }

  private getGradientClass(color: string): string {
    if (color.startsWith('linear-gradient')) {
      const hash = color.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const gradientNumber = (hash % 5) + 1;
      return `gradient-${gradientNumber}`;
    }
    return '';
  }
}
