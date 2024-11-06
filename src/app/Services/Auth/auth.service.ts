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
  private tokenUrl = environment.apiUrl; // Token API URL

  constructor(
    private http: HttpClient,
    private storageService: StorageService,
    @Inject(PLATFORM_ID) private platformId: Object // To determine the platform
  ) {}

  /**
   * Request access token from the sub API using PCC.
   * @param pcc The PCC of the sub-agent.
   * @returns Observable with the access token response.
   */

  set(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  requestAccessToken(): Observable<any> {
    // Endpoint URL for requesting the token
    const apiUrl = `${this.tokenUrl}Auth/authorize`;

    // Prepare the request payload with PCC and any other credentials
    const requestPayload = {
      pcc: environment.agency_pcc,
    };

    // Send the POST request to the sub API
    return this.http.post<any>(apiUrl, requestPayload).pipe(
      tap((response) => {
        // Handle the response, such as saving the access token
        console.log('Access token response:', response);
        // Optionally, you can store the access token in localStorage/sessionStorage or your custom service
        this.set('accessToken', response.accessToken);
      }),
      catchError((error) => {
        console.error('Error requesting access token', error);
        return throwError(error); // Propagate the error
      })
    );
  }
}
