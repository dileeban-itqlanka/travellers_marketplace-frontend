import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private apiUrl = 'https://your-backend-api.com/flights';  // Adjust with your actual API URL

  constructor(private http: HttpClient) { }

  searchFlights(data: any): Observable<any> {
    const params = new HttpParams()
      .set('departure', data.departure)
      .set('destination', data.destination)
      .set('departureDate', data.departureDate)
      .set('directFlights', data.directFlights)
      .set('flexibility', data.flexibility);

    return this.http.get<any>(this.apiUrl, { params });
  }
}
