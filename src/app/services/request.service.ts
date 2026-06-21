import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RequestRow, RequestStatus } from '../models/request.model';

@Injectable({ providedIn: 'root' })
export class RequestService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/requests`;

  // The current user's requests (history), with joined donation name/status.
  list(): Observable<RequestRow[]> {
    return this.http.get<RequestRow[]>(this.base);
  }

  getById(id: number): Observable<RequestRow> {
    return this.http.get<RequestRow>(`${this.base}/${id}`);
  }

  // Request an approved donation.
  create(donationId: number): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.base, { donationId });
  }

  // PROFESSIONAL/ADMIN: pendente -> aprovado|recusado, aprovado -> entregue.
  updateStatus(id: number, status: RequestStatus): Observable<RequestRow> {
    return this.http.patch<RequestRow>(`${this.base}/${id}/status`, { status });
  }

  // Owner: cancel a pending request (within the 5h window — enforced server-side).
  cancel(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
