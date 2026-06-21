import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PublicUser, UserListRow, UserStatus } from '../models/user.model';

export interface UpdateProfilePayload {
  name: string;
  phone: string;
  cep: string;
  address: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  susCardNumber: string;
  photoBase64?: string;
  photoName?: string;
  photoType?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/users`;

  // ADMIN: all users.
  list(): Observable<UserListRow[]> {
    return this.http.get<UserListRow[]>(this.base);
  }

  getById(id: number): Observable<PublicUser> {
    return this.http.get<PublicUser>(`${this.base}/${id}`);
  }

  update(id: number, payload: UpdateProfilePayload): Observable<PublicUser> {
    return this.http.put<PublicUser>(`${this.base}/${id}`, payload);
  }

  changePassword(
    id: number,
    currentPassword: string,
    newPassword: string
  ): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.base}/${id}/password`, {
      currentPassword,
      newPassword,
    });
  }

  // ADMIN: block/unblock a user.
  updateStatus(id: number, status: UserStatus): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.base}/${id}/status`, { status });
  }

  // ADMIN: link/unlink a professional to a pharmacy (partnerId = null unlinks).
  updatePartner(id: number, partnerId: number | null): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.base}/${id}/partner`, { partnerId });
  }
}
