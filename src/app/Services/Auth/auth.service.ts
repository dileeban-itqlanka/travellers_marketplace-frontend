import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getToken(): Observable<any> {
    let body = new HttpParams()
      .set('grant_type', 'password')
      .set('username', environment.username)
      .set('password', environment.password)
      .set('client_id', environment.client_id)
      .set('client_secret', environment.client_secret)
      .set('scope', 'openid');

    // Specify Content-Type as 'application/x-www-form-urlencoded'
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    return this.http
      .post<any>(this.tokenUrl, body.toString(), { headers })
      .pipe(
        tap((token) => {
          localStorage.setItem('access_token', token.access_token);
        }),
        catchError(this.handleError) // Add error handling
      );
  }

  getTokenAndStore(): Observable<any> {
    return this.getToken().pipe(
      tap((token) => {
        localStorage.setItem('access_token', token.access_token);
      })
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(
      () => new Error('Something went wrong; please try again later.')
    );
  }

  isTokenExpired(): boolean {
    const token = localStorage.getItem('access_token');
    if (!token) return true;

    // Decode and check token expiration here (you may use JWT libraries if required)
    return false; // Return true if expired
  }

  refreshTokenIfNeeded(): Observable<any> {
    if (this.isTokenExpired()) {
      return this.getTokenAndStore(); // Refresh token
    }
    return of(localStorage.getItem('access_token')); // Return current token
  }
}
