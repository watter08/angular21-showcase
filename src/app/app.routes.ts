import { Routes } from '@angular/router';
import { authGuard } from './core/guards/authenticate/auth-guard-guard';
import { publicGuard } from './core/guards/authenticate/public-guard-guard';
export const routes: Routes = [

  // 🔓 Públicas
  {
    path: 'login',
    loadComponent: () => import('./features/authentication/login/login')
      .then(m => m.LoginComponent)
  },

  // 🔐 Protegidas
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./features/home/home')
      .then(m => m.HomeComponent)
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];