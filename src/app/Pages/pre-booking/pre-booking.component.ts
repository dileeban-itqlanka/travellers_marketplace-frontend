import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pre-booking',
  standalone: true,
  imports: [],
  templateUrl: './pre-booking.component.html',
  styleUrl: './pre-booking.component.scss'
})
export class PreBookingComponent implements OnInit {
  priceResponse: any = {
    "@type": "OfferListResponse",
    "transactionId": "32736753-2f32-4691-8653-091ba2e7231b:p",
    "OfferID": [
        {
            "@type": "Offer",
            "id": "o0",
            "Product": [
                {
                    "@type": "ProductAir",
                    "totalDuration": "PT4H40M",
                    "id": "p0",
                    "FlightSegment": [
                        {
                            "@type": "FlightSegment",
                            "id": "s1",
                            "sequence": 1,
                            "Flight": {
                                "@type": "FlightDetail",
                                "distance": 2043,
                                "duration": "PT4H40M",
                                "carrier": "UL",
                                "number": "225",
                                "operatingCarrier": "UL",
                                "operatingCarrierName": "SriLankan Airlines",
                                "id": "f1",
                                "Departure": {
                                    "@type": "Departure",
                                    "location": "CMB",
                                    "date": "2025-01-04",
                                    "time": "18:40:00"
                                },
                                "Arrival": {
                                    "@type": "Arrival",
                                    "location": "DXB",
                                    "date": "2025-01-04",
                                    "time": "21:50:00"
                                },
                                "AvailabilitySourceCode": "S"
                            }
                        }
                    ],
                    "PassengerFlight": [
                        {
                            "@type": "PassengerFlight",
                            "passengerQuantity": 1,
                            "passengerTypeCode": "ADT",
                            "FlightProduct": [
                                {
                                    "@type": "FlightProduct",
                                    "segmentSequence": [
                                        1
                                    ],
                                    "classOfService": "I",
                                    "cabin": "Business",
                                    "fareBasisCode": "IOWLK",
                                    "fareType": "PublicFare",
                                    "fareTypeCode": "BR"
                                }
                            ]
                        }
                    ]
                }
            ],
            "Price": {
                "@type": "PriceDetail",
                "id": "price0",
                "CurrencyCode": {
                    "decimalPlace": 0,
                    "value": "LKR"
                },
                "Base": 253400,
                "TotalTaxes": 33199,
                "TotalFees": 0,
                "TotalPrice": 286599,
                "PriceBreakdown": [
                    {
                        "@type": "PriceBreakdownAir",
                        "quantity": 1,
                        "requestedPassengerType": "ADT",
                        "Amount": {
                            "@type": "Amount",
                            "CurrencyCode": {
                                "decimalPlace": 0,
                                "value": "LKR"
                            },
                            "Base": 253400,
                            "Taxes": {
                                "@type": "TaxesDetail",
                                "TotalTaxes": 33199,
                                "Tax": [
                                    {
                                        "taxCode": "LK",
                                        "value": 17887
                                    },
                                    {
                                        "taxCode": "ZR",
                                        "value": 406
                                    },
                                    {
                                        "taxCode": "YQ",
                                        "value": 14906
                                    }
                                ]
                            },
                            "Fees": {
                                "@type": "FeesDetail",
                                "TotalFees": 0
                            },
                            "Total": 286599
                        },
                        "FiledAmount": {
                            "currencyCode": "USD",
                            "decimalPlace": 2,
                            "value": 850
                        },
                        "FareCalculation": "CMB UL DXB 850.00IOWLK NUC850.00END ROE1.0"
                    }
                ]
            },
            "TermsAndConditionsFull": [
                {
                    "@type": "TermsAndConditionsFullAir",
                    "secureFlightPassengerDataRequiredInd": true,
                    "ExpiryDate": "2025-01-04T00:00:00Z",
                    "BaggageAllowance": [
                        {
                            "@type": "BaggageAllowanceDetail",
                            "url": "http://VIEWTRIP.TRAVELPORT.COM/BAGGAGEPOLICY/UL",
                            "passengerTypeCodes": [
                                "ADT"
                            ],
                            "baggageType": "FirstCheckedBag",
                            "ProductRef": [
                                "p0"
                            ],
                            "BaggageItem": [
                                {
                                    "@type": "BaggageItem",
                                    "quantity": 2,
                                    "Measurement": [
                                        {
                                            "measurementType": "Weight",
                                            "unit": "Kilograms",
                                            "value": 40
                                        }
                                    ],
                                    "Text": "CHGS MAY APPLY IF BAGS EXCEED TTL WT ALLOWANCE"
                                }
                            ],
                            "SegmentSequenceList": [
                                1
                            ],
                            "Text": [
                                "40K"
                            ]
                        },
                        {
                            "@type": "BaggageAllowanceDetail",
                            "passengerTypeCodes": [
                                "ADT"
                            ],
                            "baggageType": "CarryOn",
                            "ProductRef": [
                                "p0"
                            ],
                            "BaggageItem": [
                                {
                                    "@type": "BaggageItem",
                                    "quantity": 2,
                                    "BaggageFee": {
                                        "code": "LKR",
                                        "approximateInd": true,
                                        "value": 0
                                    },
                                    "Text": "CARRYON HAND BAGGAGE ALLOWANCE"
                                }
                            ],
                            "SegmentSequenceList": [
                                1
                            ],
                            "Text": [
                                "2P"
                            ]
                        }
                    ],
                    "Restriction": [
                        {
                            "value": "VALID ON UL ONLY"
                        },
                        {
                            "value": "CHANGE FEE MAY APPLY"
                        }
                    ],
                    "ValidatingAirline": [
                        {
                            "@type": "ValidatingAirline",
                            "ValidatingAirline": "UL"
                        }
                    ],
                    "TicketingAgency": [
                        {
                            "@type": "TicketingAgency",
                            "Code": "790T"
                        }
                    ],
                    "PaymentTimeLimit": "2025-01-04T16:40:00Z",
                    "FareGuaranteePolicy": [
                        {
                            "@type": "FareGuaranteePolicy",
                            "Code": {
                                "value": "G"
                            }
                        }
                    ]
                }
            ]
        }
    ],
    "Identifier": {
        "value": "32736753-2f32-4691-8653-091ba2e7231b:p_PC"
    }
  };
  identifierValue = this.priceResponse.Identifier.value;

  ngOnInit(): void {
    this.priceResponse = history.state.data;
    console.log("price response", this.priceResponse)
  }
}
