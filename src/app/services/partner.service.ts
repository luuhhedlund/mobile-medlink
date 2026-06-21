import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PartnerRow, CreatePartnerPayload } from '../models/partner.model';

@Injectable({ providedIn: 'root' })
export class PartnerService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/partners`;

  // Active partners (pharmacies).
  list(): Observable<PartnerRow[]> {
    return this.http.get<PartnerRow[]>(this.base);
  }

  getById(id: number): Observable<PartnerRow> {
    return this.http.get<PartnerRow>(`${this.base}/${id}`);
  }

  // Public registration — created with status 'pendente'.
  create(payload: CreatePartnerPayload): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.base, payload);
  }
}
