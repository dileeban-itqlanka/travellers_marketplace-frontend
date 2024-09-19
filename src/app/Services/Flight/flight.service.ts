import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private apiUrl = 'https://api.pp.travelport.com/11/air/catalog/search/catalogproductofferings';  // Adjust with your actual API URL

  constructor(private http: HttpClient) { }

  searchFlights(data: any): Observable<any> {
    const token = environment.token; // Or get it from an authentication service

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      'XAUTH_TRAVELPORT_ACCESSGROUP': '7C6A54F8-78FF-458E-909E-194900761899',  // Replace 'someAccessGroupValue' as needed
      'Accept-Version': '11',  // Specify the version as needed
      'Content-Version': '11'
    });

    const requestBody = {
      "CatalogProductOfferingsQueryRequest": {
        "CatalogProductOfferingsRequest": {
          "@type": "CatalogProductOfferingsRequestAir",
          "maxNumberOfUpsellsToReturn": 4,
          "contentSourceList": [
            "GDS"
          ],
          "PassengerCriteria": [
            {
              "@type": "PassengerCriteria",
              "number": 1,
              "passengerTypeCode": "ADT"
            }
          ],
          "SearchCriteriaFlight": [
            {
              "@type": "SearchCriteriaFlight",
              "departureDate": data.departureDate,
              "From": {
                "value": data.departure
              },
              "To": {
                "value": data.destination
              }
            }
          ]
        }
      }
    };

    return this.http.post<any>(this.apiUrl, requestBody, { headers });
  }
}
