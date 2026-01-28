import { Routes } from '@angular/router';
import { Principal } from './paginas/principal/principal';
import { Login } from './autenticacion/login/login';
import { Registro } from './autenticacion/registro/registro';
import { Inicio } from './paginas/inicio/inicio';
import { Tableros } from './paginas/tableros/tableros';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: Principal,
    title: 'FlowBoard - Visualiza tu trabajo, alcanza tus metas'
  },
  {
    path: 'login',
    component: Login,
    title: 'Iniciar Sesión - FlowBoard'
  },
  {
    path: 'register',
    component: Registro,
    title: 'Registrarse - FlowBoard'
  },
  {
    path: 'inicio',
    component: Inicio,
    canActivate: [authGuard],
    title: 'Mis Tableros - FlowBoard'
  },
  {
    path: 'tablero/:id',
    component: Tableros,
    canActivate: [authGuard],
    title: 'Tablero - FlowBoard'
  },
  {
    path: 'dashboard',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
