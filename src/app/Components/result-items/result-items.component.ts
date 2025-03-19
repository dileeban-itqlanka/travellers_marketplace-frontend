import { MatButtonModule } from '@angular/material/button';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  NgZone,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
import { BaggageConditionsDialogComponent } from '../baggage-conditions-dialog/baggage-conditions-dialog.component';
import { MatTabsModule } from '@angular/material/tabs';
import { PriceService } from '../../Services/Price/price.service';
import { Route, Router } from '@angular/router';
import { LoaderComponent } from '../loader/loader.component';
import { FilterService } from '../../Services/Filter/filter.service';
import { Subscription } from 'rxjs';

interface FlightDetail {
  carrier: string;
  number: string;
  id: string;
  Departure: {
    location: string;
    date: string;
    time: string;
  };
  Arrival: {
    location: string;
    date: string;
    time: string;
  };
  AvailabilitySourceCode: string;
}

interface FlightProduct {
  classOfService: string;
  cabin: string;
  segmentSequence: number[];
  fareBasisCode: string;
  fareType: string;
  fareTypeCode: string;
}

interface PassengerFlight {
  passengerQuantity: number;
  passengerTypeCode: string;
  FlightProduct: FlightProduct[];
}

interface ProductAir {
  totalDuration: string;
  id: string;
  Quantity: number;
  FlightSegment: {
    sequence: number;
  }[];
  PassengerFlight: PassengerFlight[];
}

@Component({
  selector: 'app-result-items',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    MatButtonModule,
    MatDividerModule,
    CommonModule,
    MatExpansionModule,
    MatTabsModule,
    LoaderComponent,
  ],
  templateUrl: './result-items.component.html',
  styleUrl: './result-items.component.scss',
})
export class ResultItemsComponent {
  [x: string]: any;
  @Input() sequence: number | undefined;
  @Input() flight: any;
  @Input() filteredData: any[] = [];
  @Input() Identity: any;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  @Output() flightSelected = new EventEmitter<{ id: any; productId: any }>();
  allPanelsExpanded = false;
  panelState: boolean[][] = [];
  farebreakdownState: boolean[][] = [];
  tariffPanelState: boolean[][] = [];
  activeTabs: number[][] = [];
  flightOptions: any;
  originalFlightOptions: any;
  i: number | undefined;
  id: string = '';
  Departure: undefined;
  Arrival: undefined;
  Brand: any;
  activeProductDetail: any;
  passengerCount: number = 0;
  loading: boolean = false;
  profitType: string = 'Rate';
  Percentage: number = 1.1;
  Rate: number = 1000;
  @Input() carriers: string[] = [];
  @Output() filtersChanged = new EventEmitter<any>();
  private filterSubscription: Subscription | undefined;

  constructor(
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private airprice: PriceService,
    private router: Router,
    private ngZone: NgZone,
    private filterService: FilterService
  ) {}

  ngOnInit(): void {
    this.flightOptions = this.flight;
    this.panelState = new Array(this.flightOptions.length).fill(false);
    this.farebreakdownState = new Array(this.flightOptions.length).fill(false);
    this.tariffPanelState = new Array(this.flightOptions.length).fill(false);
    this.originalFlightOptions = [...this.flightOptions];

    this.activeTabs = (this.flightOptions ?? []).map(
      (offering: any) => (offering.ProductBrandOptions ?? []).map(() => 0)
    );
      this.filterSubscription = this.filterService.selectedFilters$.subscribe((filters: any) => {
      this.applyFilters(filters);
    });
    this.cdr.detectChanges();
  }

  ngOnDestroy() {
    if (this.filterSubscription) {
      this.filterSubscription.unsubscribe();
    }
  }


  applyFilters(filters: any) {
    console.log("filter", filters);

    this.ngZone.run(() => {
      if (!this.originalFlightOptions?.length) {
        console.warn('Original flight options are empty.');
        return;
      }

      let updatedFlightOptions = JSON.parse(JSON.stringify(this.originalFlightOptions));

      updatedFlightOptions = updatedFlightOptions.map((flight: any) => {
        if (flight.productBrandOptions) {
          flight.productBrandOptions = flight.productBrandOptions.map((option: any) => {
            if (option.flightRefsDetails) {
              option.flightRefsDetails = option.flightRefsDetails.filter((detail: any) => {
                return (
                  (filters.airlines.length === 0 ||
                    filters.airlines.includes(detail.carrier) ||
                    (detail.operatingCarrierName === "FITS AVIATION  PVT  LTD" && filters.airlines.includes("8D"))
                  ) &&
                  (filters.destinations.length === 0 || filters.destinations.includes(detail.destination)) &&
                  (filters.departures.length === 0 || filters.departures.includes(detail.departure)) &&
                  (filters.layoverCounts.length === 0 || filters.layoverCounts.includes(detail.layoverCount)) &&
                  (filters.layoverDestinations.length === 0 || filters.layoverDestinations.includes(detail.arrival.location))
                );
              });
            }
            return option;
          }).filter((option: any) => option.flightRefsDetails.length > 0);
        }
        return flight;
      }).filter((flight: any) => flight.productBrandOptions.length > 0);

      this.flightOptions = updatedFlightOptions;
      this.cdr.markForCheck();
      setTimeout(() => this.cdr.detectChanges(), 0);  // Delayed trigger for stability
    });
  }


  trackByFlight(index: number, offering: any): any {
    return offering.id || index;  // Ensure offering has a unique identifier like id
  }


  closePanel(panel: MatExpansionPanel, event: MouseEvent): void {
    event.stopPropagation();
    panel.close();
  }

  togglePanel(cardIndex: number, panelIndex: number): void {
    this.panelState[cardIndex] = this.panelState[cardIndex] || [];
    this.panelState[cardIndex][panelIndex] =
      !this.panelState[cardIndex][panelIndex];
  }

  openBaggageConditionsDialog(baggageDetails: any): void {
    const dialogRef = this.dialog.open(BaggageConditionsDialogComponent, {
      width: '90vw',
      maxHeight: '80vh',
      panelClass: 'custom-dialog-container',
      data: baggageDetails,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Dialog result:', result);
      }
    });
  }

  setActiveTab(cardIndex: number, groupIndex: number, tabIndex: number): void {
    this.activeTabs[cardIndex] = this.activeTabs[cardIndex] || [];
    this.activeTabs[cardIndex][groupIndex] = tabIndex;
  }

  chooseflight(id: any, productId: any) {
    console.log("id", id, " prodcut id", productId)
    this.flightSelected.emit({ id, productId });
  }

  getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
    if (operatingCarrier === 'FITS AVIATION  PVT  LTD' || iataCode === '8D') {
      return '../../../assets/Fitsair_logo.png';
    } else if (iataCode === 'XY') {
      return '../../../assets/flynaas.png';
    } else {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';

      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
    }
  }

  extractData(productAir: ProductAir) {
    const flightProduct = {
      classOfService:
        productAir.PassengerFlight[0].FlightProduct[0].classOfService,
      cabin: productAir.PassengerFlight[0].FlightProduct[0].cabin,
      segmentSequence: productAir.FlightSegment[0].sequence,
    };

    const passengerCriteria = productAir.PassengerFlight.map((passenger) => ({
      '@type': 'PassengerCriteria',
      number: passenger.passengerQuantity,
      passengerTypeCode: passenger.passengerTypeCode,
    }));

    return { flightProduct, passengerCriteria };
  }

  extractPassengerCount(passengerFlights: any[]): number {
    if (!passengerFlights || !Array.isArray(passengerFlights)) {
      return 0;
    }

    return passengerFlights.reduce((total, flight) => {
      return total + (flight?.passengerQuantity || 0);
    }, 0);
  }

  getFormattedDuration(duration: string): string {
    if (!duration) return '';
    return duration
      .replace('PT', '')
      .replace('H', ' Hours ')
      .replace('M', ' Minutes');
  }

  activeTab = 'Flight-Info';

  openCity(cityName: string) {
    this.activeTab = cityName;
  }


}
