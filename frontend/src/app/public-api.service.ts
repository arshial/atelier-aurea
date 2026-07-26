import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { demoHome } from './demo-content';
import { HomeResponse, Inquiry } from './models';

@Injectable({ providedIn: 'root' })
export class PublicApiService {
  constructor(private readonly http: HttpClient) {}

  getHome(): Observable<HomeResponse> {
    return this.http.get<HomeResponse>('/api/public/home').pipe(
      catchError(() => of(demoHome))
    );
  }

  sendInquiry(inquiry: Inquiry): Observable<Inquiry> {
    return this.http.post<Inquiry>('/api/public/inquiries', inquiry);
  }
}
