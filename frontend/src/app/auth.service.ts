import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { SiteSetting } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'atelier-aurea.admin.auth';

  constructor(private readonly http: HttpClient) {}

  login(username: string, password: string): Observable<boolean> {
    const token = btoa(`${username}:${password}`);
    const headers = new HttpHeaders({ Authorization: `Basic ${token}` });

    return this.http.get<SiteSetting>('/api/admin/settings', { headers }).pipe(
      tap(() => localStorage.setItem(this.storageKey, token)),
      map(() => true),
      catchError(() => of(false))
    );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }

  isLoggedIn(): boolean {
    return Boolean(localStorage.getItem(this.storageKey));
  }

  headers(): HttpHeaders {
    const token = localStorage.getItem(this.storageKey);
    return token ? new HttpHeaders({ Authorization: `Basic ${token}` }) : new HttpHeaders();
  }
}
