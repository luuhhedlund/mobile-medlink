import { HttpInterceptorFn } from '@angular/common/http';

export const TOKEN_KEY = 'medlink_token';

// Attaches the JWT (if present) as a Bearer token on every outgoing request.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }
  return next(req);
};
