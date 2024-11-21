import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface OneWayFlightRequest {
  onewaydeparture: string;
  onewaydestination: string;
  onewaydepartureDate: string;
  onewayflexibility: number;
  onewaydirectFlights: boolean;
  passengers: {
    adult: number;
    child: number;
    infant: number;
  };
  selectedClass: string;
}

interface ReturnFlightRequest {
  returndeparture: string;
  returndestination: string;
  returndepartureDate: string;
  returnreturnDate: string;
  returnflexibility: number;
  returndirectFlights: boolean;
  passengers: {
    adult: number;
    child: number;
    infant: number;
  };
  selectedClass: string;
}

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private apiUrl = environment.apiUrl; // Assuming the base URL is stored in the environment file

  constructor(private http: HttpClient) {}

  get(key: string): any | null {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null; // Parse JSON or return null if not found
  }

  // Method to book a one-way flight
  bookOneWayFlight(request: OneWayFlightRequest): Observable<any> {
    const token = this.get('accessToken'); // Replace with the actual token
    console.log("token try", token.access_token);
    // Define headers
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token.access_token}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      XAUTH_TRAVELPORT_ACCESSGROUP: '{{XAUTH_TRAVELPORT_ACCESSGROUP_1G}}',
      'Accept-Version': '11',
      'Content-Version': '11',
      taxBreakDown: 'true',
    });

    const url = `${this.apiUrl}FlightSearch/one-way`;
    return this.http.post(url, request, { headers });
  }

  // Method to book a return flight
  bookReturnFlight(request: ReturnFlightRequest): Observable<any> {
    const url = `${this.apiUrl}FlightSearch/return`; // API endpoint for return flight booking
    return this.http.post(url, request);
  }
}
