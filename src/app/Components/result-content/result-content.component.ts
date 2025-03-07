import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ChangeDetectorRef,
  OnInit,
  ViewChild,
  inject,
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
import { Observable } from 'rxjs'; // Corrected import
import { HttpClient } from '@angular/common/http';
import { ResultSidebarComponent } from '../result-sidebar/result-sidebar.component';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { PriceService } from '../../Services/Price/price.service';
import { LoaderComponent } from '../loader/loader.component';
import { FilterService } from '../../Services/Filter/filter.service';

@Component({
  selector: 'app-result-content',
  standalone: true,
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false },
    },
  ],
  changeDetection: ChangeDetectionStrategy.Default, // Ensure this is set
  imports: [
    ResultItemsComponent,
    CommonModule,
    MatDividerModule,
    MatExpansionModule,
    ResultSidebarComponent,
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
  @ViewChild(MatTabGroup) tabGroup!: MatTabGroup;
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
  selectedTabIndex = 0; // Controls active tab index
  private readonly filterService = inject(FilterService); // Inject FilterService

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
      // this.filterService.setFlights(this.sequenceOneOfferings, this.sequenceTwoOfferings);  // Save original flights in FilterService
    } else {
      alert('No Flight Results for your Requirements');
    }
  }

  hasResults(): boolean {
    return (
      (this.sequenceOneOfferings && this.sequenceOneOfferings.length > 0) ||
      (this.sequenceTwoOfferings && this.sequenceTwoOfferings.length > 0)
    );
  }


  updateFilters(selectedCarriers: string[]) {
    if (!this.allFlights.length) {
      console.warn('No flights available for filtering.');
      return;
    }

    let filteredFlights;

    if (selectedCarriers.length === 0) {
      // Reset to all flights if no filter is applied
      filteredFlights = this.allFlights;
    } else {
      // Apply filtering logic
      filteredFlights = this.allFlights.filter((offering: any) =>
        offering?.ProductBrandOptions?.some((option: any) =>
          (option?.flightRefs || []).some((flight: any) =>
            selectedCarriers.includes(flight?.operatingCarrierName || flight?.carrier)
          )
        )
      );
    }

    // Update the sequences with new references
    this.sequenceOneOfferings = [...filteredFlights.filter(flight => flight.sequence === 1)];
    this.sequenceTwoOfferings = [...filteredFlights.filter(flight => flight.sequence === 2)];

    // Trigger change detection
    console.log('Triggering change detection...');
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    console.log('Filtered Departure Flights:', this.sequenceOneOfferings);
    console.log('Filtered Return Flights:', this.sequenceTwoOfferings);
  }


  onFlightSelected(selection: { id: any; productId: any }, sequence: number) {
    if (sequence === 1) {
      this.selectedDeparture = selection;

      if (
        !this.sequenceTwoOfferings ||
        this.sequenceTwoOfferings.length === 0
      ) {
        this.makeApiCall(selection.id, selection.productId);
      } else {
        //shipt code here
        this.selectedTabIndex++; // Move to the next tab
      }
    } else if (sequence === 2) {
      if (!this.selectedDeparture) {
        console.error('Departure flight must be selected first.');
        return;
      }

      this.selectedReturn = selection;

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
    this.loading = true;
    this.airprice.AirPrice(airpriceData).subscribe(
      (results) => {
        this.loading = false;
        this.cdr.detectChanges();
        if (results) {
          const error = results?.OfferListResponse?.Result?.Error;
          if (error && error.length > 0) {
            const errorMessage =
              error[0]?.Message || 'An unknown error occurred.';
              //remove this on live
              this.router.navigate(['/prebooking'], { state: { data: results } });
            alert(`Error: ${errorMessage}`);
            // return;
          }
        }
        this.router.navigate(['/prebooking'], { state: { data: results } });
      },
      (error) => {
        this.loading = false;
        this.cdr.detectChanges();
        alert('Failed to airprice. Please try again.');
      }
    );
  }
}
