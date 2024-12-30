import { MatButtonModule } from '@angular/material/button';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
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
import { FlightService } from '../../Services/Flight/flight.service';
import {MatTabsModule} from '@angular/material/tabs';

@Component({
  selector: 'app-result-items',
  standalone: true,
  imports: [
    MatButtonModule,
    MatDividerModule,
    CommonModule,
    MatExpansionModule,
    MatTabsModule,
  ],
  templateUrl: './result-items.component.html',
  styleUrl: './result-items.component.scss',
})
export class ResultItemsComponent {
[x: string]: any;
  @Input() flight: any;
  @Input() filteredData: any[] = [];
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


  constructor(public dialog: MatDialog, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
   this.flightOptions = this.flight.CatalogProductOfferingsResponse;
   console.log(" data ", this.flightOptions);
   this.panelState = new Array(this.flightOptions.length).fill(false);
   this.farebreakdownState = new Array(this.flightOptions.length).fill(false);
   this.tariffPanelState = new Array(this.flightOptions.length).fill(false);

   this.activeTabs = this.flightOptions.CatalogProductOfferings.CatalogProductOffering.map(
    (offering: any) =>
      offering.ProductBrandOptions.map(() => 0) // Default to the first tab for each card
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
    // Ensure the array exists
    this.farebreakdownState[cardIndex] = this.farebreakdownState[cardIndex] || [];
    // Toggle the specific breakdown state
    this.farebreakdownState[cardIndex][panelIndex] = !this.farebreakdownState[cardIndex][panelIndex];
  }

  toggleTariffPanel(cardIndex: number, panelIndex: number): void {
    this.tariffPanelState[cardIndex] = this.tariffPanelState[cardIndex] || [];
    this.tariffPanelState[cardIndex][panelIndex] = !this.tariffPanelState[cardIndex][panelIndex];
  }

  openBaggageConditionsDialog(baggageDetails: any): void {
    const dialogRef = this.dialog.open(BaggageConditionsDialogComponent, {
      width: '80%',
      maxHeight: '100vh',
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

}
