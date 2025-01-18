import { MatButtonModule } from '@angular/material/button';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  NgZone,
  OnInit,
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
import {MatTabsModule} from '@angular/material/tabs';
import { PriceService } from '../../Services/Price/price.service';
import { Route, Router } from '@angular/router';
import { LoaderComponent } from '../loader/loader.component';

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
  imports: [
    MatButtonModule,
    MatDividerModule,
    CommonModule,
    MatExpansionModule,
    MatTabsModule,
    LoaderComponent
  ],
  templateUrl: './result-items.component.html',
  styleUrl: './result-items.component.scss',
})
export class ResultItemsComponent {
[x: string]: any;
  @Input() flight: any;
  @Input() filteredData: any[] = [];
  @Input() Identity: any;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  allPanelsExpanded = false;
  panelState: boolean[][] = []; // Nested array for panel state
  farebreakdownState: boolean[][] = []; // Nested array for fare breakdown state
  tariffPanelState: boolean[][] = [];
  activeTabs: number[][] = [];  // For tracking active tabs
  flightOptions: any;
  i: number | undefined;
  id: string = "";
  Departure: undefined;
  Arrival: undefined;
  Brand: any;
  activeProductDetail: any;
  passengerCount: number = 0;
  loading: boolean = false; // New property for loading state


constructor(public dialog: MatDialog, private cdr: ChangeDetectorRef, private airprice: PriceService, private router: Router, private ngZone: NgZone) {}

  ngOnInit(): void {
   this.flightOptions = this.flight.CatalogProductOfferingsResponse;
   this.panelState = new Array(this.flightOptions.length).fill(false);
   this.farebreakdownState = new Array(this.flightOptions.length).fill(false);
   this.tariffPanelState = new Array(this.flightOptions.length).fill(false);

   this.activeTabs = this.flightOptions.CatalogProductOfferings.CatalogProductOffering.map(
    (offering: any) =>
      offering.ProductBrandOptions.map(() => 0)
  );
  }

  closePanel(panel: MatExpansionPanel, event: MouseEvent): void {
    event.stopPropagation();
    panel.close();
  }

  togglePanel(cardIndex: number, panelIndex: number): void {
    this.panelState[cardIndex] = this.panelState[cardIndex] || [];
    this.panelState[cardIndex][panelIndex] = !this.panelState[cardIndex][panelIndex];
  }

  toggleBreakdownPanel(cardIndex: number, panelIndex: number): void {
    this.farebreakdownState[cardIndex] = this.farebreakdownState[cardIndex] || [];
    this.farebreakdownState[cardIndex][panelIndex] = !this.farebreakdownState[cardIndex][panelIndex];
  }

  toggleTariffPanel(cardIndex: number, panelIndex: number): void {
    this.tariffPanelState[cardIndex] = this.tariffPanelState[cardIndex] || [];
    this.tariffPanelState[cardIndex][panelIndex] = !this.tariffPanelState[cardIndex][panelIndex];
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
    this.loading = true;

    const AirpriceData = {
        identifier: this.Identity,
        id: id,
        pid: productId
    };

    this.airprice.AirPrice(AirpriceData).subscribe(
        (results) => {
            this.loading = false;
            this.cdr.detectChanges(); // Force the UI to update
            if (results) {
                const error = results?.OfferListResponse?.Result?.Error;
                if (error && error.length > 0) {
                    const errorMessage = error[0]?.Message || 'An unknown error occurred.';
                    alert(`Error: ${errorMessage}`);
                    return;
                }
            }
            this.router.navigate(['/prebooking'], { state: { data: results } });
        },
        (error) => {
            this.loading = false;
            this.cdr.detectChanges(); // Force the UI to update
            console.error('Error airprice:', error);
            alert('Failed to airprice. Please try again.');
        }
    );
}

  extractData(productAir: ProductAir) {
    const flightProduct = {
      classOfService: productAir.PassengerFlight[0].FlightProduct[0].classOfService,
      cabin: productAir.PassengerFlight[0].FlightProduct[0].cabin,
      segmentSequence: productAir.FlightSegment[0].sequence,
    };

    const passengerCriteria = productAir.PassengerFlight.map((passenger) => ({
      "@type": "PassengerCriteria",
      number: passenger.passengerQuantity,
      passengerTypeCode: passenger.passengerTypeCode,
    }));

    return { flightProduct, passengerCriteria };
  }

  extractPassengerCount(passengerFlights: any[]): number {
    if (!passengerFlights || !Array.isArray(passengerFlights)) {
      return 0; // Return 0 if the data is invalid or not an array
    }

    return passengerFlights.reduce((total, flight) => {
      return total + (flight?.passengerQuantity || 0);
    }, 0);
  }

  getFormattedDuration(duration: string): string {
    if (!duration) return '';
    return duration.replace('PT', '').replace('H', ' Hours ').replace('M', ' Minutes');
  }

  print(data: any){
    console.log("data", data);
  }


}
