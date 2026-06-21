import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { PublicUser, RegisterPayload } from '../models/user.model';
import { TOKEN_KEY } from './auth.interceptor';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/auth`;

  // Cached current user, populated by login()/me(). Drives role-based UI.
  currentUser: PublicUser | null = null;

  // Logs in, stores the JWT, then loads the profile so the caller receives the
  // full user. Errors (401 invalid credentials, 403 blocked) propagate to the
  // subscriber's error callback.
  login(email: string, password: string): Observable<PublicUser> {
    return this.http
      .post<{ token: string }>(`${this.base}/login`, { email, password })
      .pipe(
        tap((res) => localStorage.setItem(TOKEN_KEY, res.token)),
        switchMap(() => this.me())
      );
  }

  register(payload: RegisterPayload): Observable<{ id: number; message: string }> {
    return this.http.post<{ id: number; message: string }>(
      `${this.base}/register`,
      payload
    );
  }

  me(): Observable<PublicUser> {
    return this.http
      .get<PublicUser>(`${this.base}/me`)
      .pipe(tap((user) => (this.currentUser = user)));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.currentUser = null;
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'ADMIN';
  }
}
