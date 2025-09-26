import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export function roleGuard(role: 'admin' | 'user'): CanActivateFn {
  return () => inject(AuthService).user()?.role === role;
}
