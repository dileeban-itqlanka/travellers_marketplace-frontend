import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { env } from 'process';


@Injectable({
  providedIn: 'root'
})
export class PriceService {
  private apiUrl =
    'https://api.pp.travelport.com/11/air/price/offers/buildfromproducts';

  constructor(private http: HttpClient) {}

  AirPrice(data:any): Observable<any> {
    const tokenData = sessionStorage.getItem('access_token');
    const accessToken = tokenData;
      // const token = environment.token;
console.log("data", data)

      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
        XAUTH_TRAVELPORT_ACCESSGROUP: '7C6A54F8-78FF-458E-909E-194900761899',
        'Accept-Version': '11',
        'Content-Version': '11',
      });

      const requestBody = {
        "OfferQueryBuildFromProducts": {
            "BuildFromProductsRequest": {
                "@type": "BuildFromProductsRequestAir",
                "PassengerCriteria": [
                    {
                        "@type": "PassengerCriteria",
                        "number": 1,
                        "passengerTypeCode": "ADT"
                    }
                ],
                "ProductCriteriaAir": [
                    {
                        "SpecificFlightCriteria": [
                            {
                                "flightNumber": "217",
                                "carrier": "UL",
                                "departureDate": "2024-12-20",
                                "departureTime": "18:55:00",
                                "arrivalDate": "2024-12-20",
                                "arrivalTime": "21:25:00",
                                "from": "CMB",
                                "to": "DOH",
                                "classOfService": "Y",
                                "cabin": "Economy",
                                "segmentSequence": 1,
                                "brandTier": "6",
                                "AvailabilitySourceCode": "A",
                                "ContentSource": "GDS"
                            }
                        ],
                        "sequence": 1
                    }
                ]
            },
            "validateInventoryInd": true
        }
      };

      // Return the entire response
      return this.http.post<any>(this.apiUrl, requestBody, { headers });
    }
  }



