import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { env } from 'process';


@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private apiUrl =
    'https://api.pp.travelport.com/11/air/catalog/search/catalogproductofferings';

  constructor(private http: HttpClient) {}
  searchFlights(data: any): Observable<any> {
  const tokenData = JSON.parse(sessionStorage.getItem('access_token') || '{}');
  const accessToken = tokenData.access_token;

    // const token = environment.token;


    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      XAUTH_TRAVELPORT_ACCESSGROUP: '7C6A54F8-78FF-458E-909E-194900761899',
      'Accept-Version': '11',
      'Content-Version': '11',
    });

    const requestBody = {
      CatalogProductOfferingsQueryRequest: {
        CatalogProductOfferingsRequest: {
          '@type': 'CatalogProductOfferingsRequestAir',
          maxNumberOfUpsellsToReturn: 4,
          contentSourceList: ['GDS'],
          PassengerCriteria: [
            {
              '@type': 'PassengerCriteria',
              number: 1,
              passengerTypeCode: 'ADT',
            },
          ],
          SearchCriteriaFlight: [
            {
              '@type': 'SearchCriteriaFlight',
              departureDate: data.departureDate,
              From: {
                value: data.departure,
              },
              To: {
                value: data.destination,
              },
            },
          ],
        },
      },
    };

    // Return the entire response
    return this.http.post<any>(this.apiUrl, requestBody, { headers });
  }
}
