import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { TOKEN_KEY } from './auth.interceptor';

// On 401 (expired/invalid token) clear the session and bounce to login.
// Other errors are re-thrown so each page can show its own message.
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  return next(req).pipe(
    catchError((err) => {
      if (err.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        router.navigate(['/tabs/login']);
      }
      return throwError(() => err);
    })
  );
};
