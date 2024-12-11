import { MatButtonModule } from '@angular/material/button';
import {
  ChangeDetectionStrategy,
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

@Component({
  selector: 'app-result-items',
  standalone: true,
  imports: [
    MatButtonModule,
    MatDividerModule,
    CommonModule,
    MatExpansionModule,
  ],
  templateUrl: './result-items.component.html',
  styleUrl: './result-items.component.scss',
})
export class ResultItemsComponent {
  @Input() flight: any; // Accept the flight object
  @Input() index: number | undefined; // Accept the index  @ViewChild('accordion') accordion!: MatAccordion;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  allPanelsExpanded = false;
  panelState: boolean[] = [];
  farebreakdownState: boolean[] = [];
  tariffPanelState: boolean[] = [];
  flightOptions: any;
  i: number | undefined;
  id: string = "";
  Departure: undefined;
  Arrival: undefined;
  Brand: any;


  constructor(public dialog: MatDialog) {}

  ngOnInit(): void {
   this.flightOptions = this.flight;
   this.Arrival = this.flightOptions.Arrival;
   this.Departure = this.flightOptions.Departure;
   console.log("arraival", this.Arrival, "Dept", this.Departure);
   console.log("flight-item ", this.index, " data ", this.flightOptions);
   this.i = this.index;
   this.panelState = new Array(this.flightOptions.length).fill(false);
   this.tariffPanelState = new Array(this.flightOptions.length).fill(false);
  }

  closePanel(panel: MatExpansionPanel, event: MouseEvent): void {
    event.stopPropagation();
    panel.close();
  }

  toggleBreakdownPanel(index: number | undefined): void {
    if (index === undefined) {
      console.error('Index is undefined. Cannot toggle panel.');
      return;
    }
    // Ensure that the array is large enough to hold the index
    if (this.farebreakdownState[index] === undefined) {
      this.farebreakdownState[index] = false;  // Initialize the state if it's undefined
    }
    this.farebreakdownState[index] = !this.farebreakdownState[index];
  }
  // togglePanel(): void {
  //   this.panelState[1] = !this.panelState;
  // }
  togglePanel(index: number | undefined): void {
    if (index === undefined) {
      console.error('Index is undefined. Cannot toggle panel.');
      return;
    }
    // Toggle the panel state for the given index
    this.panelState[index] = !this.panelState[index];
  }

  toggleTariffPanel(): void {
    this.tariffPanelState[1] = !this.tariffPanelState[1];
  }

  // togglePanel(index: number): void {
  //   this.panelState[index] = !this.panelState[index];
  // }

  // toggleTariffPanel(index: number): void {
  //   this.tariffPanelState[index] = !this.tariffPanelState[index];
  // }

  openBaggageConditionsDialog(): void {
    const dialogRef = this.dialog.open(BaggageConditionsDialogComponent, {
      width: '80%',
      maxHeight: '100vh',
      panelClass: 'custom-dialog-container',
    });
  }
}
