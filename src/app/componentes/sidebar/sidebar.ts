import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service'; // ✅ Importar AuthService

interface NavItem {
  icon: string;
  label: string;
  count?: number;
  active?: boolean;
  tooltip: string;
  route?: string;
  action?: () => void;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Input() isOpen = false;
  @Input() isCollapsed = false;
  @Output() close = new EventEmitter<void>();
  @Output() toggleCollapse = new EventEmitter<void>();

  // ✅ Opción 1: Inyección en el constructor (RECOMENDADO)
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  // ✅ Opción 2: Si prefieres usar inject(), especifica el tipo explícitamente
  // private authService = inject(AuthService);
  // private router = inject(Router);

  navSections: NavSection[] = [
    {
      title: 'Principal',
      items: [
        {
          icon: 'fas fa-th-large',
          label: 'Tableros',
          count: 12,
          active: true,
          tooltip: 'Tableros',
          route: '/inicio'
        },
        {
          icon: 'fas fa-star',
          label: 'Favoritos',
          count: 5,
          tooltip: 'Favoritos',
          route: '/inicio?filter=favoritos'
        },
        {
          icon: 'fas fa-clock',
          label: 'Recientes',
          tooltip: 'Recientes',
          route: '/inicio?filter=recientes'
        },
        {
          icon: 'fas fa-users',
          label: 'Equipos',
          count: 3,
          tooltip: 'Equipos',
          route: '/inicio?filter=equipos'
        }
      ]
    },
    {
      title: 'Espacios de trabajo',
      items: [
        {
          icon: 'fas fa-briefcase',
          label: 'Marketing',
          tooltip: 'Marketing',
          route: '/inicio?workspace=marketing'
        },
        {
          icon: 'fas fa-code',
          label: 'Desarrollo',
          tooltip: 'Desarrollo',
          route: '/inicio?workspace=desarrollo'
        },
        {
          icon: 'fas fa-paint-brush',
          label: 'Diseño',
          tooltip: 'Diseño',
          route: '/inicio?workspace=diseno'
        },
        {
          icon: 'fas fa-plus-circle',
          label: 'Crear espacio',
          tooltip: 'Crear espacio'
        }
      ]
    },
    {
      title: 'Herramientas',
      items: [
        {
          icon: 'fas fa-chart-bar',
          label: 'Reportes',
          tooltip: 'Reportes',
          route: '/reportes'
        },
        {
          icon: 'fas fa-calendar-alt',
          label: 'Calendario',
          tooltip: 'Calendario',
          route: '/calendario'
        },
        {
          icon: 'fas fa-cog',
          label: 'Configuración',
          tooltip: 'Configuración',
          route: '/configuracion'
        }
      ]
    }
  ];

  onToggleCollapse(): void {
    this.toggleCollapse.emit();
  }

  onOverlayClick(): void {
    this.close.emit();
  }

  onNavItemClick(section: NavSection, item: NavItem, event: Event): void {
    event.preventDefault();

    section.items.forEach(i => i.active = false);
    item.active = true;

    if (item.route) {
      this.router.navigateByUrl(item.route);

      if (window.innerWidth < 1024) {
        this.close.emit();
      }
    }

    if (item.action) {
      item.action();
    }

    if (!item.route && !item.action) {
      console.log('Acción no implementada para:', item.label);
    }
  }

  // ✅ Método para cerrar sesión
  onLogout(): void {
    this.authService.logout();
  }
}
