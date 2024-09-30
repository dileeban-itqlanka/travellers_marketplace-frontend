import { ChangeDetectionStrategy, Component, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatAccordion, MatExpansionModule, MatExpansionPanel } from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
import { ResultItemsComponent } from '../result-items/result-items.component';
import { BaggageConditionsDialogComponent } from '../baggage-conditions-dialog/baggage-conditions-dialog.component';

@Component({
  selector: 'app-result-content',
  standalone: true,
  imports: [
    ResultItemsComponent,
    CommonModule,
    MatDividerModule,
    MatExpansionModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './result-content.component.html',
  styleUrls: ['./result-content.component.scss'],
})
export class ResultContentComponent implements OnInit {
  @ViewChild('accordion') accordion!: MatAccordion;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  allPanelsExpanded = false;
  panelState: boolean[] = [];
  tariffPanelState: boolean[] = [];

  constructor(public dialog: MatDialog) {}

  togglePanel(index: number): void {
    // Collapse all panels and expand the clicked one
    this.panelState = this.panelState.map((_, i) => i === index ? !this.panelState[i] : false);
  }

  closePanel(panel: MatExpansionPanel, event: MouseEvent): void {
    event.stopPropagation();
    panel.close();
  }

 // Toggle tariff conditions panel
 toggleTariffPanel(index: number): void {
  console.log("dfv")
  this.tariffPanelState = this.tariffPanelState.map((_, i) => i === index ? !this.tariffPanelState[i] : false);
}


  openBaggageConditionsDialog(): void {
    const dialogRef = this.dialog.open(BaggageConditionsDialogComponent, {
        width: '80%',
        maxHeight: '100vh',
        panelClass: 'custom-dialog-container'
    });
}

  flightOptions: any[] = [];
  @Input() searchResults: any;

  ngOnInit(): void {
    if (this.searchResults && this.searchResults.CatalogProductOfferingsResponse && this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings) {
      this.flightOptions = this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings.CatalogProductOffering;
    }
    this.panelState = new Array(this.flightOptions.length).fill(false);
    this.tariffPanelState = new Array(this.flightOptions.length).fill(false);

  }
}
