import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../_services/authservice';
import { map, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.currentUser$.pipe(
    take(1), // ✅ Now safe — BehaviorSubject always has a value from autoLogin()
    map((user) => {
      if (user) {
        return true; // ✅ Logged in — allow access
      }
      return router.createUrlTree(['/user-auth']); // ✅ Not logged in — redirect
    })
  );
};
