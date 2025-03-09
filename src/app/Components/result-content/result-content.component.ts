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
import { Observable } from 'rxjs';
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
  allFlights: any[] = [];
  sequenceOneOfferings: any;
  sequenceTwoOfferings: any;
  identifier: any;
  selectedDeparture: { id: any; productId: any } | null = null;
  selectedReturn: { id: any; productId: any } | null = null;
  loading: boolean = false;
  carriers: any = [];
  filteredData: any[] = [];
  selectedTabIndex = 0;
  private readonly filterService = inject(FilterService);

  constructor(
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private http: HttpClient,
    private airprice: PriceService
  ) {}

  ngOnInit(): void {
    if(this.searchResults != null){
      this.sequenceOneOfferings = this.searchResults.sequenceOneOfferings || this.searchResults.SequenceOneOfferings;
      this.sequenceTwoOfferings = this.searchResults.sequenceTwoOfferings || this.searchResults.SequenceTwoOfferings;
      this.identifier = this.searchResults.identifierValue || this.searchResults.IdentifierValue;

      console.log("oneway", this.sequenceOneOfferings)
      console.log("round", this.sequenceTwoOfferings)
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
      filteredFlights = this.allFlights;
    } else {
      filteredFlights = this.allFlights.filter((offering: any) =>
        offering?.ProductBrandOptions?.some((option: any) =>
          (option?.flightRefs || []).some((flight: any) =>
            selectedCarriers.includes(flight?.operatingCarrierName || flight?.carrier)
          )
        )
      );
    }

    this.sequenceOneOfferings = [...filteredFlights.filter(flight => flight.sequence === 1)];
    this.sequenceTwoOfferings = [...filteredFlights.filter(flight => flight.sequence === 2)];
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
        this.selectedTabIndex++;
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
