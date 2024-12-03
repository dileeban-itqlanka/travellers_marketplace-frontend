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
  flightOptions: any[] = [];
  @Input() searchResults: any;
  transactionId: any;

  constructor(public dialog: MatDialog) {}

  ngOnInit(): void {
    if (this.searchResults && this.searchResults.CatalogProductOfferingsResponse && this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings) {
      this.flightOptions = this.searchResults.CatalogProductOfferingsResponse;
      this.transactionId = this.searchResults.CatalogProductOfferingsResponse.transactionId;
      console.log("flightttt", this.flightOptions)
      console.log("transid", this.transactionId)
    }
  }
}
