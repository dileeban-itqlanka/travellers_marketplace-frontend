import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Utility to check the platform
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { StorageService } from '../StorageService';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = environment.apiBaseUrl; // Token API URL
  private token: any;

  constructor(
    private http: HttpClient,
    private storageService: StorageService,
    @Inject(PLATFORM_ID) private platformId: Object // To determine the platform
  ) {}

  // Fetch and store the token
  getToken(): Observable<any> {
    let body = new HttpParams()
      .set('grant_type', 'password')
      .set('username', environment.username)
      .set('password', environment.password)
      .set('client_id', environment.client_id)
      .set('client_secret', environment.client_secret)
      .set('scope', 'openid');

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    return this.http
      .post<any>(this.tokenUrl, body.toString(), { headers }) // Make the POST request
      .pipe(
        tap((response) => {
          if (response && response.access_token) {
            // Store token in localStorage if platform is browser
            this.token = response.access_token;
            console.log("12");
            this.storageService.setAccessToken(this.token);
            console.log(this.token);

          } else {
            console.error('No access token found in the response:', response);
          }
        }),
        catchError(this.handleError) // Handle errors
      );
  }

  // Simplified version of getting and storing the token
  getTokenAndStore(): Observable<any> {
    return this.getToken();
  }

  // Error handling
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(
      () => new Error('Something went wrong; please try again later.')
    );
  }

  // Check if the token is expired (or missing)
  isTokenExpired(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('access_token');
      return !token; // Returns true if token is missing (expired)
    }
    return true;
  }

  // Refresh token if needed, or return existing token
  refreshTokenIfNeeded(): Observable<any> {
    if (this.isTokenExpired()) {
      return this.getTokenAndStore(); // If expired, fetch and store new token
    }
    if (isPlatformBrowser(this.platformId)) {
      return of(localStorage.getItem('access_token')); // Return token from localStorage
    }
    return of(null); // Return null if not running in the browser
  }
}
