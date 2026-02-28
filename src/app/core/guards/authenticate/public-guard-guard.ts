import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/authenticate/auth-service';
import { inject } from '@angular/core';

export const publicGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return !authService.isLoggedIn()
    ? true
    : router.createUrlTree(['/home']);
};