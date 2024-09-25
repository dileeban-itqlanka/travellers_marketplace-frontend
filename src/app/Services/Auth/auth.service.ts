import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Import this utility
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = environment.apiBaseUrl;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object // Inject PLATFORM_ID
  ) {}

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
          if (isPlatformBrowser(this.platformId)) {
            // Check if running in the browser before using localStorage
            localStorage.setItem('access_token', token.access_token);
          }
        }),
        catchError(this.handleError)
      );
  }

  getTokenAndStore(): Observable<any> {
    return this.getToken().pipe(
      tap((token) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('access_token', token.access_token);
        }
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
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('access_token');
      if (!token) return true;
      // Decode and check token expiration here (use JWT libraries if required)
      return false; // Return true if expired
    }
    return true; // Consider expired if not running in the browser
  }

  refreshTokenIfNeeded(): Observable<any> {
    if (this.isTokenExpired()) {
      return this.getTokenAndStore(); // Refresh token
    }
    if (isPlatformBrowser(this.platformId)) {
      return of(localStorage.getItem('access_token')); // Return current token
    }
    return of(null);
  }
}
