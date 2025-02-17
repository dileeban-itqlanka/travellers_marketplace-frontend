import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ChangeDetectorRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { Route, Router } from '@angular/router';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
import { ResultItemsComponent } from '../result-items/result-items.component';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';
import { ResultSidebarComponent } from '../result-sidebar/result-sidebar.component';
import {
  StepperOrientation,
  MatStepperModule,
  MatStepper,
} from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { PriceService } from '../../Services/Price/price.service';
import { LoaderComponent } from '../loader/loader.component';

@Component({
  selector: 'app-result-content',
  standalone: true,
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false },
    },
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    ResultItemsComponent,
    CommonModule,
    MatDividerModule,
    MatExpansionModule,
    ResultSidebarComponent,
    MatStepperModule,
    MatButtonModule,
    LoaderComponent,
    MatTabsModule,
  ],
  templateUrl: './result-content.component.html',
  styleUrls: ['./result-content.component.scss'],
})
export class ResultContentComponent implements OnInit {
  @ViewChild('accordion') accordion!: MatAccordion;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  @ViewChild('stepper') stepper!: MatStepper; // Reference to the stepper
  allPanelsExpanded = false;
  panelState: boolean[] = [];
  tariffPanelState: boolean[] = [];
  flightOptions: any;
  @Input() searchResults: any;
  transactionId: any;
  data$: Observable<any[]> | undefined;
  allFlights: any[] = []; // Original flight data
  sequenceOneOfferings: any;
  sequenceTwoOfferings: any;
  identifier: any;
  selectedDeparture: { id: any; productId: any } | null = null;
  selectedReturn: { id: any; productId: any } | null = null;
  loading: boolean = false; // New property for loading state
  carriers: any = [];
  filteredData: any[] = []; // Data to be filtered based on selected carriers

  constructor(
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private http: HttpClient,
    private airprice: PriceService
  ) {}

  ngOnInit(): void {
    if (
      this.searchResults.CatalogProductOfferingsResponse.Result['@type'] ===
      'Result'
    ) {
      console.log('raw data', this.searchResults);
      const catalogProductOfferings =
        this.searchResults.CatalogProductOfferingsResponse
          .CatalogProductOfferings?.CatalogProductOffering || [];
      this.transactionId =
        this.searchResults.CatalogProductOfferingsResponse.transactionId;
      this.identifier =
        this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings?.Identifier?.value;

      const brandReferenceList =
        this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[3]
          ?.Brand || [];
      const ReferenceTermsList =
        this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[2]
          ?.TermsAndConditions || [];
      const ReferenceProductList =
        this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[1]
          ?.Product || [];

      catalogProductOfferings.forEach((CatalogProductOffering: any) => {
        const productBrandOptions =
          CatalogProductOffering.ProductBrandOptions || [];
        if (Array.isArray(productBrandOptions)) {
          productBrandOptions.forEach((option) => {
            if (option.flightRefs) {
              const flightRefs = option?.flightRefs || [];
              const referenceListFlight =
                this.searchResults.CatalogProductOfferingsResponse
                  .ReferenceList?.[0]?.Flight || [];
              const matchedFlights = Array.isArray(flightRefs)
                ? flightRefs.map((ref: any) =>
                    referenceListFlight.find((flight: any) => flight.id === ref)
                  )
                : [];
              option.flightRefs = matchedFlights;
              matchedFlights.forEach((flight: any) => {
                if (flight?.operatingCarrierName) {
                  if (!this.carriers.includes(flight.operatingCarrierName)) {
                    this.carriers.push(flight.operatingCarrierName);
                  }
                } else {
                  const carrierName = flight?.carrier || 'Unknown Carrier';
                  if (!this.carriers.includes(carrierName)) {
                    this.carriers.push(carrierName);
                  }
                }
              });
              console.log('Carriers:', this.carriers);
            }
          });

          const productBrandOfferings =
            CatalogProductOffering?.ProductBrandOptions || [];

          if (Array.isArray(productBrandOfferings)) {
            productBrandOfferings.forEach((BrandOffering: any) => {
              const BrandReff = BrandOffering?.ProductBrandOffering || [];

              if (Array.isArray(BrandReff)) {
                BrandReff.forEach((brand: any) => {
                  if (brand?.Brand) {
                    const brandmapref = brand.Brand.BrandRef || 'b0';
                    const matchedBrand = Array.isArray(brandmapref)
                      ? brandmapref.map((ref: any) =>
                          brandReferenceList.find((b: any) => b.id === ref)
                        )
                      : brandReferenceList.find(
                          (b: any) => b.id === brandmapref
                        );
                    brand.Brand.BrandRef = Array.isArray(matchedBrand)
                      ? matchedBrand
                      : [matchedBrand];
                  }

                  if (brand?.TermsAndConditions) {
                    const TermsRef =
                      brand.TermsAndConditions.termsAndConditionsRef || [];
                    const matchedTerm = Array.isArray(TermsRef)
                      ? TermsRef.map((ref: any) =>
                          ReferenceTermsList.find(
                            (term: any) => term.id === ref
                          )
                        )
                      : ReferenceTermsList.find(
                          (term: any) => term.id === TermsRef
                        );
                    brand.TermsAndConditions.termsAndConditionsRef =
                      matchedTerm;
                  }

                  if (Array.isArray(brand?.Product) && brand.Product[0]) {
                    const ProductRef = brand.Product[0].productRef || null;
                    const matchedProduct = Array.isArray(ProductRef)
                      ? ProductRef.map((ref: any) =>
                          ReferenceProductList.find(
                            (prod: any) => prod.id === ref
                          )
                        )
                      : ReferenceProductList.find(
                          (prod: any) => prod.id === ProductRef
                        );
                    brand.Product[0].productRef = matchedProduct;
                  }
                });
              }
            });
          }
        }

        if (CatalogProductOffering.sequence === 1) {
          this.sequenceOneOfferings = [
            ...(this.sequenceOneOfferings || []),
            CatalogProductOffering,
          ];
        } else if (CatalogProductOffering.sequence === 2) {
          this.sequenceTwoOfferings = [
            ...(this.sequenceTwoOfferings || []),
            CatalogProductOffering,
          ];
        }
      });
      this.allFlights = [
        ...(this.sequenceOneOfferings || []),
        ...(this.sequenceTwoOfferings || []),
      ];

      this.flightOptions = this.searchResults;
      console.log('Final data after processing:', this.flightOptions);
      console.log('Sequence 1 Offerings:', this.sequenceOneOfferings);
      console.log('Sequence 2 Offerings:', this.sequenceTwoOfferings);
    } else {
      console.log('No Flight Results for your Requirements');
    }
  }

  hasResults(): boolean {
    return (
      (this.sequenceOneOfferings && this.sequenceOneOfferings.length > 0) ||
      (this.sequenceTwoOfferings && this.sequenceTwoOfferings.length > 0)
    );
  }

  // updateFilters(selectedCarriers: string[]) {
  //   console.log('Selected carriers:', selectedCarriers);

  //   if (!this.allFlights.length) {
  //     console.warn('No flights available for filtering.');
  //     return;
  //   }

  //   if (selectedCarriers.length === 0) {
  //     this.sequenceOneOfferings = this.allFlights.filter(
  //       (flight) => flight.sequence === 1
  //     );
  //     this.sequenceTwoOfferings = this.allFlights.filter(
  //       (flight) => flight.sequence === 2
  //     );
  //     this.cdr.detectChanges();
  //     return;
  //   }

  //   const filteredFlights = this.allFlights.filter((offering: any) => {
  //     return offering?.ProductBrandOptions?.some((option: any) => {
  //       return (option?.flightRefs || []).some((flight: any) =>
  //         selectedCarriers.includes(
  //           flight?.operatingCarrierName || flight?.carrier
  //         )
  //       );
  //     });
  //   });

  //   this.sequenceOneOfferings = filteredFlights.filter(
  //     (flight) => flight.sequence === 1
  //   );
  //   this.sequenceTwoOfferings = filteredFlights.filter(
  //     (flight) => flight.sequence === 2
  //   );

  //   console.log('Filtered Departure Flights:', this.sequenceOneOfferings);
  //   console.log('Filtered Return Flights:', this.sequenceTwoOfferings);

  //   this.cdr.detectChanges();
  // }

  updateFilters(selectedCarriers: string[]) {
    console.log('Selected carriers:', selectedCarriers);

    if (!this.allFlights.length) {
      console.warn('No flights available for filtering.');
      return;
    }

    // 🛠 Reset offerings before filtering to prevent unwanted mutations
    this.sequenceOneOfferings = [];
    this.sequenceTwoOfferings = [];

    // 🟢 If no filters are selected, reset to the original dataset
    if (selectedCarriers.length === 0) {
      this.sequenceOneOfferings = this.allFlights.filter(
        (flight) => flight.sequence === 1
      );
      this.sequenceTwoOfferings = this.allFlights.filter(
        (flight) => flight.sequence === 2
      );
      this.cdr.detectChanges(); // Force UI update
      return;
    }

    // 🟢 Apply filtering on the full dataset (allFlights)
    const filteredFlights = this.allFlights.filter((offering: any) =>
      offering?.ProductBrandOptions?.some((option: any) =>
        (option?.flightRefs || []).some((flight: any) =>
          selectedCarriers.includes(
            flight?.operatingCarrierName || flight?.carrier
          )
        )
      )
    );

    this.sequenceOneOfferings = filteredFlights.filter(
      (flight) => flight.sequence === 1
    );
    this.sequenceTwoOfferings = filteredFlights.filter(
      (flight) => flight.sequence === 2
    );

    console.log('Filtered Departure Flights:', this.sequenceOneOfferings);
    console.log('Filtered Return Flights:', this.sequenceTwoOfferings);

    this.cdr.markForCheck();
    this.cdr.detectChanges();
  }

  trackByFlight(index: number, flight: any): string {
    return flight.id;
  }

  onFlightSelected(selection: { id: any; productId: any }, sequence: number) {
    if (sequence === 1) {
      this.selectedDeparture = selection;
      console.log(this.selectedDeparture);

      if (
        !this.sequenceTwoOfferings ||
        this.sequenceTwoOfferings.length === 0
      ) {
        console.log('No return flights available, proceed with API call');
        // No return flights available, proceed with API call
        this.makeApiCall(selection.id, selection.productId);
      } else {
        this.stepper.next();
      }
    } else if (sequence === 2) {
      if (!this.selectedDeparture) {
        console.error('Departure flight must be selected first.');
        return;
      }

      this.selectedReturn = selection;
      console.log(this.selectedReturn);

      this.makeApiCall(
        this.selectedDeparture.id,
        this.selectedDeparture.productId,
        selection.id,
        selection.productId
      );
    }
  }

  makeApiCall(
    departureId: any,
    departurePid: any,
    returnId?: any,
    returnPid?: any
  ) {
    const airpriceData = {
      identifier: this.identifier,
      departureId,
      departurePid,
      returnId,
      returnPid,
    };
    console.log('data', airpriceData);
    this.loading = true;
    this.airprice.AirPrice(airpriceData).subscribe(
      (results) => {
        this.loading = false;
        this.cdr.detectChanges(); // Force the UI to update
        if (results) {
          const error = results?.OfferListResponse?.Result?.Error;
          if (error && error.length > 0) {
            const errorMessage =
              error[0]?.Message || 'An unknown error occurred.';
            alert(`Error: ${errorMessage}`);
            return;
          }
        }
        this.router.navigate(['/prebooking'], { state: { data: results } });
      },
      (error) => {
        this.loading = false;
        this.cdr.detectChanges();
        console.error('Error airprice:', error);
        alert('Failed to airprice. Please try again.');
      }
    );
  }
}
