import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  DonationListItem,
  PublicDonation,
  CreateDonationPayload,
} from '../models/donation.model';

@Injectable({ providedIn: 'root' })
export class DonationService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/donations`;

  list(filters: { status?: string; search?: string } = {}): Observable<DonationListItem[]> {
    let params = new HttpParams();
    if (filters.status) params = params.set('status', filters.status);
    if (filters.search) params = params.set('search', filters.search);
    return this.http.get<DonationListItem[]>(this.base, { params });
  }

  getById(id: number): Observable<PublicDonation> {
    return this.http.get<PublicDonation>(`${this.base}/${id}`);
  }

  create(payload: CreateDonationPayload): Observable<{ id: number; message: string }> {
    return this.http.post<{ id: number; message: string }>(this.base, payload);
  }

  // PROFESSIONAL/ADMIN: pendente -> aprovado|recusado, aprovado -> concluido.
  updateStatus(
    id: number,
    status: 'aprovado' | 'recusado' | 'concluido'
  ): Observable<PublicDonation> {
    return this.http.patch<PublicDonation>(`${this.base}/${id}/status`, { status });
  }

  // ADMIN: edit donation fields.
  update(id: number, payload: Partial<CreateDonationPayload>): Observable<PublicDonation> {
    return this.http.put<PublicDonation>(`${this.base}/${id}`, payload);
  }

  // Donor: delete own donation.
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
