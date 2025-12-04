import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  baseUrl = 'http://localhost:8000/api'; // adjust if different

  constructor(private http: HttpClient) {}

  // tenant login
  tenantLogin(tenantId: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/tenant-login/`, { tenantId, password });
  }

  // Tickets for tenant
  getTicketsByTenant(tenantId: string | number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/tickets/?tenant=${tenantId}`);
  }

  // single ticket
  getTicketById(id: number, tenantId: string | number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/tickets/${id}/?tenant=${tenantId}`);
  }

  // create ticket (payload must match serializer expectations)
  createTicket(payload: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/tickets/`, payload);
  }

  // delete ticket
  deleteTicket(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/tickets/${id}/`);
  }

  // Engineers for a tenant
  getEngineers(tenantId: string | number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/engineers/?tenant=${tenantId}`);
  }
}
