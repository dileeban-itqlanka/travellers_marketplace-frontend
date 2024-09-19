import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = `${environment.apiBaseUrl}/api/token`; // Use base URL from environment

  constructor(private http: HttpClient) {}

  getToken(): Observable<any> {
    let body = new HttpParams();
    body = body.set('client_id', environment.client_id);
    body = body.set('client_secret', environment.client_secret);
    body = body.set('username', environment.username);
    body = body.set('password', environment.password);
    body = body.set('grant_type', 'password');

    // Specify Content-Type as 'application/x-www-form-urlencoded'
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    return this.http.post<any>(this.tokenUrl, body.toString(), { headers });
  }

  getTokenAndStore(): Observable<any> {
    return this.getToken().pipe(
      tap((token) => {
        localStorage.setItem('access_token', token.access_token);
      })
    );
  }
}
