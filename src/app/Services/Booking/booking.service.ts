import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = environment.apiUrl; // Assuming the base URL is stored in the environment file

  constructor(private http: HttpClient) {}

  get(key: string): any | null {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null; // Parse JSON or return null if not found
  }

  Commit(workbenchId: any): Observable<any> {
    const token = this.get('accessToken');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token.token}`,
      reservationIdDevKit: workbenchId
    });

    const url = `${this.apiUrl}AddTraveller/commit`;
    return this.http.post(url, null, { headers, withCredentials: true });
  }

  // Commit(workbenchId: any) {
  //   const token = this.get('accessToken');

  //   const headers = new HttpHeaders({
  //     'Accept': 'application/json',
  //     'XAUTH_TRAVELPORT_ACCESSGROUP': 'E41F154B-04FC-46AD-9089-011C0C9C4089',
  //     'Content-Version': '11',
  //     'Accept-Version': '6',
  //     'Authorization': `Bearer ${token.token}`,
  //     'Cookie': 'akaalb_API_PP=1745232427~op=TESTING_API_PP:api_pp_zu2|~rv=8~m=api_pp_zu2:0|~os=70385e00aec375405facb619cb3d7c12~id=711dc31498d09101f288f3ec17641348'
  //   });

  //   return this.http.post(`this.apiUrl${workbenchId}`, {}, { headers });
  // }

}
