import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface FlightProduct {
  classOfService: string;
  cabin: string;
  segmentSequence: number;
}

export interface PassengerCriteria {
  number: number;
  passengerTypeCode: string;
}

export interface FlightRequest {
  flightProduct: FlightProduct;
  passengerCriteria: PassengerCriteria[];
}


@Injectable({
  providedIn: 'root',
})
export class PriceService {
  private apiUrl = environment.apiUrl; // Assuming the base URL is stored in the environment file

  constructor(private http: HttpClient) {}

  get(key: string): any | null {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null; // Parse JSON or return null if not found
  }

  AirPrice(data: FlightRequest): Observable<any> {
    const token = this.get('accessToken'); // Replace with the actual token
    // Define headers
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token.token}`,
    });

    const url = `${this.apiUrl}AirPrice/air-price`;
    return this.http.post(url, data, { headers });
  }
}
