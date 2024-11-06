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

  private apiUrl = environment.apiUrl;  // Assuming the base URL is stored in the environment file

  constructor(private http: HttpClient) {}

  // Method to book a one-way flight
  bookOneWayFlight(request: OneWayFlightRequest): Observable<any> {
    const url = 'https://localhost:7028/api/FlightSearch/one-way'
    return this.http.post(url, request);
  }

  // Method to book a return flight
  bookReturnFlight(request: ReturnFlightRequest): Observable<any> {
    const url = `${this.apiUrl}flight/return`;  // API endpoint for return flight booking
    return this.http.post(url, request);
  }
}
