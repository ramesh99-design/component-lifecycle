import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core'; // ✅ Correct import
import { AuthService } from '../_services/authservice';
import { take, switchMap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  return authService.currentUser$.pipe(
    take(1),
    switchMap((user) => {
      if (user?.idToken) {
        const authReq = req.clone({
          setParams: { auth: user.idToken } // ✅ Adds ?auth=token to every request
        });
        return next(authReq);
      }
      return next(req);
    })
  );
};
