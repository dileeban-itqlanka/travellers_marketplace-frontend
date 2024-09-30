import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private apiUrl =
    'https://api.pp.travelport.com/11/air/catalog/search/catalogproductofferings';

  constructor(private http: HttpClient) {}
  searchFlights(data: any): Observable<any> {
    const tokenData = sessionStorage.getItem('access_token');
    const accessToken = tokenData;

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      XAUTH_TRAVELPORT_ACCESSGROUP: '7C6A54F8-78FF-458E-909E-194900761899',
      'Accept-Version': '11',
      'Content-Version': '11',
    });

    const passengerCriteria: any[] = [];

    // Check if passengers data exists and is valid
    if (data.passengers) {
      if (data.passengers.adult && data.passengers.adult > 0) {
        passengerCriteria.push({
          '@type': 'PassengerCriteria',
          number: data.passengers.adult,
          passengerTypeCode: 'ADT',
        });
      }

      if (data.passengers.child && data.passengers.child > 0) {
        passengerCriteria.push({
          '@type': 'PassengerCriteria',
          number: data.passengers.child,
          passengerTypeCode: 'CNN',
          age: 8, // Assuming a default child age
        });
      }

      if (data.passengers.infant && data.passengers.infant > 0) {
        passengerCriteria.push({
          '@type': 'PassengerCriteria',
          number: data.passengers.infant,
          passengerTypeCode: 'INF',
          age: 1, // Assuming a default infant age
        });
      }
    } else {
      console.error('Passenger data is missing.');
    }

    const requestBody = {
      CatalogProductOfferingsQueryRequest: {
        CatalogProductOfferingsRequest: {
          '@type': 'CatalogProductOfferingsRequestAir',
          maxNumberOfUpsellsToReturn: 4,
          contentSourceList: ['GDS'],
          PassengerCriteria: passengerCriteria,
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
            SearchModifiersAir: {
                "@type": "SearchModifiersAir",
                CabinPreference: [
                    {
                        "@type": "CabinPreference",
                        preferenceType: "Permitted",
                        cabins: [
                          data.selectedClass
                        ]
                    }
                ]
            }
        },
      },
    };

    // Return the entire response
    return this.http.post<any>(this.apiUrl, requestBody, { headers });
  }
}
