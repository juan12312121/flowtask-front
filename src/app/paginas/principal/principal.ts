import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd, NavigationError, NavigationStart } from '@angular/router';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
})
export class Principal implements OnInit, OnDestroy {
  isScrolled = false;

  constructor(private router: Router) {
    // 🔍 LOG: Monitorear TODOS los eventos de navegación
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        console.log('🚀 Navegación iniciada a:', event.url);
      }
      if (event instanceof NavigationEnd) {
        console.log('✅ Navegación completada a:', event.url);
      }
      if (event instanceof NavigationError) {
        console.error('❌ Error en navegación:', event.error);
      }
    });

    console.log('🏠 Componente Principal inicializado');
  }

  ngOnInit(): void {
    console.log('🔧 ngOnInit ejecutado');
    window.addEventListener('scroll', this.onScroll.bind(this));
  }

  onScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  smoothScroll(elementId: string): void {
    console.log('📜 Scroll suave hacia:', elementId);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.warn('⚠️ Elemento no encontrado:', elementId);
    }
  }

  navigateToLogin(): void {
    console.log('🔵 INICIANDO navegación a /login');
    console.log('🔵 Estado del router antes:', this.router.url);

    this.router.navigate(['/login'])
      .then(success => {
        if (success) {
          console.log('✅ Navegación a /login EXITOSA');
          console.log('✅ URL actual:', this.router.url);
        } else {
          console.error('❌ Navegación a /login FALLÓ - retornó false');
          console.error('❌ URL actual:', this.router.url);
        }
      })
      .catch(error => {
        console.error('❌ ERROR en navegación a /login:', error);
        console.error('❌ Tipo de error:', error.constructor.name);
        console.error('❌ Mensaje:', error.message);
        console.error('❌ Stack:', error.stack);
      });
  }

  navigateToRegister(): void {
    console.log('🟢 INICIANDO navegación a /register');
    console.log('🟢 Estado del router antes:', this.router.url);

    this.router.navigate(['/register'])
      .then(success => {
        if (success) {
          console.log('✅ Navegación a /register EXITOSA');
          console.log('✅ URL actual:', this.router.url);
        } else {
          console.error('❌ Navegación a /register FALLÓ - retornó false');
          console.error('❌ URL actual:', this.router.url);
        }
      })
      .catch(error => {
        console.error('❌ ERROR en navegación a /register:', error);
        console.error('❌ Tipo de error:', error.constructor.name);
        console.error('❌ Mensaje:', error.message);
        console.error('❌ Stack:', error.stack);
      });
  }

  ngOnDestroy(): void {
    console.log('🔴 Componente Principal destruido');
    window.removeEventListener('scroll', this.onScroll.bind(this));
  }
}
