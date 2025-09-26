import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const appRoutes: Routes = [
  { path: '', loadChildren: () => import('./features/catalog/catalog.routes').then(m => m.CATALOG_ROUTES) },
  { path: 'login', loadChildren: () => import('./features/auth/login.routes').then(m => m.LOGIN_ROUTES) },
  { path: 'register', loadChildren: () => import('./features/auth/register.routes').then(m => m.REGISTER_ROUTES) },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('admin')],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  { path: '**', redirectTo: '' }
];
