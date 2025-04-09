import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { HttpClient } from '@angular/common/http';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-booking-confirm',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatAccordion,HttpClientModule,MatTabsModule,MatDividerModule],
  templateUrl: './booking-confirm.component.html',
  styleUrl: './booking-confirm.component.scss',
})
export class BookingConfirmComponent implements OnInit{
  bookingRef = '61K2S2';
  airlineRef = 'E9ZHFW';
  aircraftData: { aircraft_code: string; model: string; variant: string; make: string }[] = [];
  options: { name: string; code: string }[] = [];
  status = 'Confirmed';
  readonly dialog = inject(MatDialog);
  @Input() travelerResults: any;


  constructor(private http: HttpClient){}
  ngOnInit(): void {

    this.http.get<{ aircraft_code: string; model: string; variant: string; make: string }[]>(
      '../../../assets/DATA/aircraft.json'
      ).subscribe(
        (data) => {
          this.aircraftData = data;
          // You can perform additional operations if needed once data is loaded
        },
        (error) => {
          console.error('Error loading aircraft data:', error);
          // Optionally, you can provide a fallback if data cannot be loaded
          this.aircraftData = []; // Or some default data
        }
      );

      this.http
      .get<{ name: string; code: string }[]>(
        '../../../assets/DATA/airports.json'
      )
      .subscribe((data) => {
        this.options = data;
      });
  }


  // data: any = [
  //   {
  //     "ReservationResponse": {
  //         "@type": "ReservationResponse",
  //         "Reservation": {
  //             "@type": "Reservation",
  //             "Offer": [
  //                 {
  //                     "@type": "Offer",
  //                     "id": "o0",
  //                     "Identifier": {
  //                         "authority": "Travelport",
  //                         "value": "17e218cd-9f6c-4dca-b021-6f8f57bdcb6f"
  //                     },
  //                     "Product": [
  //                         {
  //                             "@type": "ProductAir",
  //                             "totalDuration": "PT2H26M",
  //                             "id": "p0",
  //                             "Identifier": {
  //                                 "authority": "Travelport",
  //                                 "value": "6329586d-ca41-45f2-884b-4464286bcfa5"
  //                             },
  //                             "FlightSegment": [
  //                                 {
  //                                     "@type": "FlightSegment",
  //                                     "id": "s1",
  //                                     "sequence": 1,
  //                                     "Flight": {
  //                                         "@type": "FlightDetail",
  //                                         "distance": 903,
  //                                         "duration": "PT2H26M",
  //                                         "carrier": "UA",
  //                                         "number": "1898",
  //                                         "operatingCarrier": "UA",
  //                                         "operatingCarrierName": "United Airlines Inc",
  //                                         "equipment": "753",
  //                                         "id": "f1",
  //                                         "Identifier": {
  //                                             "authority": "Travelport",
  //                                             "value": "bcd31062-c17b-4bf5-a374-84e9f3b42e23"
  //                                         },
  //                                         "Departure": {
  //                                             "@type": "Departure",
  //                                             "location": "DEN",
  //                                             "date": "2024-01-20",
  //                                             "time": "17:34:00"
  //                                         },
  //                                         "Arrival": {
  //                                             "@type": "Arrival",
  //                                             "location": "ORD",
  //                                             "date": "2024-01-20",
  //                                             "time": "21:00:00"
  //                                         },
  //                                         "AvailabilitySourceCode": "S"
  //                                     }
  //                                 }
  //                             ],
  //                             "PassengerFlight": [
  //                                 {
  //                                     "@type": "PassengerFlight",
  //                                     "passengerQuantity": 1,
  //                                     "passengerTypeCode": "ADT",
  //                                     "FlightProduct": [
  //                                         {
  //                                             "@type": "FlightProduct",
  //                                             "segmentSequence": [
  //                                                 1
  //                                             ],
  //                                             "classOfService": "K",
  //                                             "cabin": "Economy",
  //                                             "fareBasisCode": "KAK2AWDN",
  //                                             "fareType": "PublicFare",
  //                                             "Brand": {
  //                                                 "@type": "Brand"
  //                                             }
  //                                         }
  //                                     ]
  //                                 }
  //                             ]
  //                         },
  //                         {
  //                             "@type": "ProductAir",
  //                             "totalDuration": "PT2H49M",
  //                             "id": "p1",
  //                             "Identifier": {
  //                                 "authority": "Travelport",
  //                                 "value": "99bec44b-a759-4040-afc0-7fd88c468940"
  //                             },
  //                             "FlightSegment": [
  //                                 {
  //                                     "@type": "FlightSegment",
  //                                     "id": "s2",
  //                                     "sequence": 1,
  //                                     "Flight": {
  //                                         "@type": "FlightDetail",
  //                                         "distance": 903,
  //                                         "duration": "PT2H49M",
  //                                         "carrier": "UA",
  //                                         "number": "711",
  //                                         "operatingCarrier": "UA",
  //                                         "operatingCarrierName": "United Airlines Inc",
  //                                         "equipment": "753",
  //                                         "id": "f2",
  //                                         "Identifier": {
  //                                             "authority": "Travelport",
  //                                             "value": "9822c4ec-9950-4258-8bd4-4356439a4941"
  //                                         },
  //                                         "Departure": {
  //                                             "@type": "Departure",
  //                                             "location": "ORD",
  //                                             "date": "2024-01-27",
  //                                             "time": "07:10:00"
  //                                         },
  //                                         "Arrival": {
  //                                             "@type": "Arrival",
  //                                             "location": "DEN",
  //                                             "date": "2024-01-27",
  //                                             "time": "08:59:00"
  //                                         },
  //                                         "AvailabilitySourceCode": "Q"
  //                                     }
  //                                 }
  //                             ],
  //                             "PassengerFlight": [
  //                                 {
  //                                     "@type": "PassengerFlight",
  //                                     "passengerQuantity": 1,
  //                                     "passengerTypeCode": "ADT",
  //                                     "FlightProduct": [
  //                                         {
  //                                             "@type": "FlightProduct",
  //                                             "segmentSequence": [
  //                                                 1
  //                                             ],
  //                                             "classOfService": "K",
  //                                             "cabin": "Economy",
  //                                             "fareBasisCode": "KAK2AWDN",
  //                                             "fareType": "PublicFare",
  //                                             "Brand": {
  //                                                 "@type": "Brand"
  //                                             }
  //                                         }
  //                                     ]
  //                                 }
  //                             ]
  //                         }
  //                     ],
  //                     "Price": {
  //                         "@type": "PriceDetail",
  //                         "id": "PriceDetail_1",
  //                         "CurrencyCode": {
  //                             "value": "AUD"
  //                         },
  //                         "Base": 306,
  //                         "TotalTaxes": 70.2,
  //                         "TotalFees": 0,
  //                         "TotalPrice": 376.2,
  //                         "PriceBreakdown": [
  //                             {
  //                                 "@type": "PriceBreakdownAir",
  //                                 "quantity": 1,
  //                                 "requestedPassengerType": "ADT",
  //                                 "Amount": {
  //                                     "@type": "Amount",
  //                                     "currencySource": "Charged",
  //                                     "approximateInd": true,
  //                                     "CurrencyCode": {
  //                                         "decimalPlace": 2,
  //                                         "value": "AUD"
  //                                     },
  //                                     "Base": 306,
  //                                     "Taxes": {
  //                                         "@type": "TaxesDetail",
  //                                         "TotalTaxes": 70.2,
  //                                         "Tax": [
  //                                             {
  //                                                 "currencyCode": "AUD",
  //                                                 "taxCode": "AY",
  //                                                 "value": 17.8
  //                                             },
  //                                             {
  //                                                 "currencyCode": "AUD",
  //                                                 "taxCode": "US",
  //                                                 "value": 23
  //                                             },
  //                                             {
  //                                                 "currencyCode": "AUD",
  //                                                 "taxCode": "XF",
  //                                                 "value": 14.2
  //                                             },
  //                                             {
  //                                                 "currencyCode": "AUD",
  //                                                 "taxCode": "ZP",
  //                                                 "value": 15.2
  //                                             }
  //                                         ]
  //                                     },
  //                                     "Total": 376.2
  //                                 },
  //                                 "FiledAmount": {
  //                                     "currencyCode": "USD",
  //                                     "decimalPlace": 2,
  //                                     "value": 193.48
  //                                 }
  //                             }
  //                         ]
  //                     },
  //                     "TermsAndConditionsFull": [
  //                         {
  //                             "@type": "TermsAndConditionsFullAir",
  //                             "secureFlightPassengerDataRequiredInd": true,
  //                             "ExpiryDate": "2023-12-22T23:59:00Z",
  //                             "BaggageAllowance": [
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "url": "http://VIEWTRIP.TRAVELPORT.COM/BAGGAGEPOLICY/UA",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "FirstCheckedBag",
  //                                     "ProductRef": [
  //                                         "p0"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 55.27
  //                                             },
  //                                             "Text": "UPTO50LB/23KG AND UPTO62LI/158LCM"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "0P"
  //                                     ]
  //                                 },
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "url": "http://VIEWTRIP.TRAVELPORT.COM/BAGGAGEPOLICY/UA",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "SecondCheckedBag",
  //                                     "ProductRef": [
  //                                         "p0"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 71.06
  //                                             },
  //                                             "Text": "UPTO50LB/23KG AND UPTO62LI/158LCM"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "0P"
  //                                     ]
  //                                 },
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "url": "http://VIEWTRIP.TRAVELPORT.COM/BAGGAGEPOLICY/UA",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "FirstCheckedBag",
  //                                     "ProductRef": [
  //                                         "p1"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 55.27
  //                                             },
  //                                             "Text": "UPTO50LB/23KG AND UPTO62LI/158LCM"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "0P"
  //                                     ]
  //                                 },
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "url": "http://VIEWTRIP.TRAVELPORT.COM/BAGGAGEPOLICY/UA",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "SecondCheckedBag",
  //                                     "ProductRef": [
  //                                         "p1"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 71.06
  //                                             },
  //                                             "Text": "UPTO50LB/23KG AND UPTO62LI/158LCM"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "0P"
  //                                     ]
  //                                 },
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "CarryOn",
  //                                     "ProductRef": [
  //                                         "p0"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 0
  //                                             },
  //                                             "Text": "CARRY ON HAND BAGGAGE"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "1P"
  //                                     ]
  //                                 },
  //                                 {
  //                                     "@type": "BaggageAllowanceDetail",
  //                                     "passengerTypeCodes": [
  //                                         "ADT"
  //                                     ],
  //                                     "baggageType": "CarryOn",
  //                                     "ProductRef": [
  //                                         "p1"
  //                                     ],
  //                                     "BaggageItem": [
  //                                         {
  //                                             "@type": "BaggageItem",
  //                                             "quantity": 1,
  //                                             "BaggageFee": {
  //                                                 "code": "AUD",
  //                                                 "approximateInd": true,
  //                                                 "value": 0
  //                                             },
  //                                             "Text": "CARRY ON HAND BAGGAGE"
  //                                         }
  //                                     ],
  //                                     "SegmentSequenceList": [
  //                                         1
  //                                     ],
  //                                     "Text": [
  //                                         "1P"
  //                                     ]
  //                                 }
  //                             ],
  //                             "Restriction": [
  //                                 {
  //                                     "value": "NONREF/0VALUAFTDPT"
  //                                 }
  //                             ],
  //                             "ValidatingAirline": [
  //                                 {
  //                                     "@type": "ValidatingAirline",
  //                                     "ValidatingAirline": "UA"
  //                                 }
  //                             ],
  //                             "TicketingAgency": [
  //                                 {
  //                                     "@type": "TicketingAgency",
  //                                     "Code": "XB7"
  //                                 }
  //                             ],
  //                             "PaymentTimeLimit": "2023-12-22T23:59:00Z",
  //                             "FareGuaranteePolicy": [
  //                                 {
  //                                     "@type": "FareGuaranteePolicy",
  //                                     "Code": {
  //                                         "value": "G"
  //                                     }
  //                                 }
  //                             ]
  //                         }
  //                     ]
  //                 }
  //             ],
  //             "Traveler": [
  //                 {
  //                     "@type": "Traveler",
  //                     "birthDate": "1986-11-11",
  //                     "gender": "Male",
  //                     "passengerTypeCode": "ADT",
  //                     "id": "travelerRefId_1",
  //                     "Identifier": {
  //                         "authority": "Travelport",
  //                         "value": "85c8063f-6398-4c13-af6e-b13eee293c0e"
  //                     },
  //                     "PersonName": {
  //                         "@type": "PersonName",
  //                         "Given": "TESTFIRST",
  //                         "Surname": "TESTLAST"
  //                     },
  //                     "Telephone": [
  //                         {
  //                             "@type": "TelephoneDetail",
  //                             "countryAccessCode": "1",
  //                             "phoneNumber": "212456121",
  //                             "id": "telephone_1",
  //                             "cityCode": "ORD",
  //                             "role": "Home"
  //                         }
  //                     ],
  //                     "Email": [
  //                         {
  //                             "value": "TravelerOne@gmail.com"
  //                         }
  //                     ],
  //                     "TravelDocument": [
  //                         {
  //                             "@type": "TravelDocumentDetail",
  //                             "docNumber": "A123123",
  //                             "docType": "Passport",
  //                             "expireDate": "2033-12-20",
  //                             "issueCountry": "US",
  //                             "birthDate": "1986-11-11",
  //                             "Gender": "Male",
  //                             "PersonName": {
  //                                 "@type": "PersonName",
  //                                 "Given": "TESTFIRST",
  //                                 "Surname": "TESTLAST"
  //                             }
  //                         }
  //                     ]
  //                 }
  //             ],
  //             "Receipt": [
  //                 {
  //                     "@type": "ReceiptConfirmation",
  //                     "Identifier": {
  //                         "authority": "Travelport",
  //                         "value": "e6b52005-49c3-40d7-a253-0297ed763a48"
  //                     },
  //                     "Confirmation": {
  //                         "@type": "ConfirmationHold",
  //                         "Locator": {
  //                             "source": "1G",
  //                             "creationDate": "2023-12-20",
  //                             "value": "61KPS3"
  //                         },
  //                         "OfferStatus": {
  //                             "@type": "OfferStatusAir",
  //                             "StatusAir": [
  //                                 {
  //                                     "flightRefs": [
  //                                         "Flight_01",
  //                                         "Flight_02"
  //                                     ],
  //                                     "code": "HK",
  //                                     "value": "Confirmed"
  //                                 }
  //                             ]
  //                         }
  //                     }
  //                 },
  //                 {
  //                     "@type": "ReceiptConfirmation",
  //                     "Identifier": {
  //                         "authority": "Travelport",
  //                         "value": "cf40fe6e-4f2a-4168-ac18-4b1362cbae93"
  //                     },
  //                     "Confirmation": {
  //                         "@type": "ConfirmationHold",
  //                         "Locator": {
  //                             "source": "UA",
  //                             "value": "HE430C"
  //                         }
  //                     }
  //                 }
  //             ],
  //             "ReservationDisplaySequence": {
  //                 "@type": "ReservationDisplaySequence",
  //                 "DisplaySequence": [
  //                     {
  //                         "@type": "DisplaySequence",
  //                         "displaySequence": 1,
  //                         "OfferRef": "offer_1",
  //                         "ProductRef": "product_1",
  //                         "Sequence": 1
  //                     },
  //                     {
  //                         "@type": "DisplaySequence",
  //                         "displaySequence": 2,
  //                         "OfferRef": "offer_1",
  //                         "ProductRef": "product_2",
  //                         "Sequence": 2
  //                     }
  //                 ]
  //             }
  //         }
  //     }
  // }
  // ]


  getAircraftInfo(code: string): string {
    const aircraft = this.aircraftData.find((a: any) => a.aircraft_code === code);
    if (aircraft) {
      return `${aircraft.make} ${aircraft.variant}`;
    } else {
      return code; // In case of no match
    }
  }

  getAirportInfo(code: string): string {
    const aircraft = this.options.find((a: any) => a.code === code);
    if (aircraft) {
      return `${aircraft.name} - ${aircraft.code}`;
    } else {
      return code; // In case of no match
    }
  }

getAirlineLogoUrl(iataCode: string): string {
    if (iataCode === '8D') {
      return '../../../assets/Fitsair_logo.png';
    } else {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';

      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
    }
  }

  getFormattedDuration(duration: string): string {
    if (!duration) return '';
    return duration
      .replace('PT', '')
      .replace('H', ' Hours ')
      .replace('M', ' Minutes');
  }
}
