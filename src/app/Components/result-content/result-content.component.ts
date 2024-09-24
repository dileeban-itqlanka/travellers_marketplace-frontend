import { Component, Input, OnInit } from '@angular/core';
import { ResultItemsComponent } from '../result-items/result-items.component';
import { CommonModule } from '@angular/common';
import {MatDividerModule} from '@angular/material/divider';
@Component({
  selector: 'app-result-content',
  standalone: true,
  imports: [ResultItemsComponent, CommonModule, MatDividerModule],
  templateUrl: './result-content.component.html',
  styleUrl: './result-content.component.scss',
})
export class ResultContentComponent implements OnInit {
  flightOptions: any[] = []; // Change to 'any[]' to handle raw data
  @Input() searchResults: any;

  ngOnInit(): void {
  this.flightOptions = this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings.CatalogProductOffering;
  }
}
