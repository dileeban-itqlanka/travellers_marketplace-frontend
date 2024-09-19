import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = 'https://oauth.pp.travelport.com/oauth/oauth20/token' // Use base URL from environment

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
