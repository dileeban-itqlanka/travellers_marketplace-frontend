import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultSidebarComponent } from '../../Components/result-sidebar/result-sidebar.component';
import { ResultItemsComponent } from '../../Components/result-items/result-items.component';
import { OptionPanelComponent } from '../../Components/option-panel/option-panel.component';
import { ResultContentComponent } from '../../Components/result-content/result-content.component';
import { MatAccordion } from '@angular/material/expansion';
import { MatExpansionModule } from '@angular/material/expansion';
import { FlightService } from '../../Services/Flight/flight.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-result-page',
  standalone: true,
  imports: [
    FlightSearchComponent,
    ResultSidebarComponent,
    ResultItemsComponent,
    OptionPanelComponent,
    ResultContentComponent,
    MatExpansionModule,
    MatAccordion,
    CommonModule,
  ],
  templateUrl: './result-page.component.html',
  styleUrl: './result-page.component.scss',
})
export class ResultPageComponent implements OnInit {
  formData: any;
  searchResults: any;
  showResultPage: boolean = true;
  payload: any;
  isPanelOpen = false;

  constructor(private route: ActivatedRoute, private flightService: FlightService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.flightService.flightData$.subscribe((data) => {
      if (data) {
        this.payload = data.formattedData;
        this.searchResults = data.results;
        console.log("payload", this.payload);
        console.log("search", this.searchResults);
        // this.refreshResultPage();
        this.cdr.detectChanges(); // Refresh UI
      }
    });
  }


  refreshResultPage() {
    this.showResultPage = false; // Remove from DOM
    this.cdr.detectChanges(); // Force update

    setTimeout(() => {
      this.showResultPage = true; // Reinsert into DOM
      this.cdr.detectChanges();
    }, 0);
  }

  togglePanel() {
    console.log('open');
    this.isPanelOpen = !this.isPanelOpen;
  }
}
