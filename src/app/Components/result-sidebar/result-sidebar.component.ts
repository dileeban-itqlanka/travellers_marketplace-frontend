import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  OnInit,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { FilterService } from '../../Services/Filter/filter.service';
import { FlightService } from '../../Services/Flight/flight.service';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Component({
  selector: 'app-result-sidebar',
  standalone: true,
  imports: [
    MatIconModule,
    CommonModule,
    MatButtonModule,
    MatCheckboxModule,
    FormsModule,
    MatTabsModule,
    MatSliderModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatDividerModule
  ],
  templateUrl: './result-sidebar.component.html',
  styleUrl: './result-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSidebarComponent implements OnInit {
  @Input() carriers: any[] = [];
  @Input() stops: number[] = [];
  @Input() departureTimes: string[] = [];
  selectedFilters: any = { airlines: [], layoverCounts: [], layoverDestinations: [] };
  airportData: any = null;
  iataCode: string = '';
  private airports: any[] = [];
  private processedLogos: Set<string> = new Set();

  filters: any = {
    airline: '',
    durationRange: [0, 300],
    destination: '',
    departure: ''
  };

  filterOptions: any = { airlines: [], destinations: [], departures: [], durationRange: [0, 300] };
  constructor(private filterService: FilterService, private FlightService:FlightService,private http: HttpClient) {
    this.loadAirports();
  }

  ngOnInit() {
    this.filterService.filters$.subscribe(options => {
      this.filterOptions = options;
      this.filters.durationRange = options.durationRange;
    });
  }

  applyFilter() {
    this.filterService.updateFilters(this.filters);
  }

  private loadAirports() {
    this.http.get<any[]>('../../../assets/DATA/airports.json').subscribe(data => {
      this.airports = data;
    });
  }

  fetchCityName(iataCode: string): string {
    const airport = this.airports.find(a => a.code === iataCode.toUpperCase());
    if (!airport) return 'Unknown City';

    // Extract the city name between the first and second comma
    const match = airport.name.match(/^(?:[^,]+),\s*([^,]+)/);
    return match ? match[1].trim() : 'Unknown City';
  }


  // onCarrierChange(carrier: string, event: Event) {
  //   const inputElement = event.target as HTMLInputElement;
  //   if (inputElement.checked) {
  //     this.selectedCarriers.push(carrier);
  //   } else {
  //     this.selectedCarriers = this.selectedCarriers.filter(c => c !== carrier);
  //   }
  //   this.filterService.filterFlights(this.selectedCarriers);
  // }

  extractIataCode(airline: string): string {
    // Remove everything in parentheses and trim extra spaces
    return airline.split(" ")[0].split("(")[0].trim();
  }

  extractOperatingCarrier(airline: string): string {
    // Remove the IATA code (first word) and also everything inside parentheses
    const parts = airline.split(" ");
    if (parts.length > 1) {
      return airline.split("(")[1].split(")")[0].trim();
    }
    return ''; // Return an empty string if no operating carrier part is found
  }


  // getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
  //   console.log(iataCode, operatingCarrier)
  //   if (operatingCarrier === 'FITS AVIATION  PVT  LTD' || iataCode === '8D') {
  //     return '../../../assets/Fitsair_logo.png';
  //   } else if (iataCode === 'XY') {
  //     return '../../../assets/flynaas.png';
  //   } else {
  //     const baseUrl = 'https://images.daisycon.io/airline/';
  //     const width = 400;
  //     const height = 250;
  //     const color = 'ffffff';

  //     return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
  //   }
  // }

  getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
    // Combine the IATA code and operating carrier to form a unique key
    const uniqueKey = `${iataCode}-${operatingCarrier}`;

    // If the logo for this airline has already been processed, skip it
    if (this.processedLogos.has(uniqueKey)) {
      return ''; // Return an empty string or null to indicate no need to generate again
    }

    // Otherwise, add the unique key to the processedLogos set
    this.processedLogos.add(uniqueKey);

    console.log(iataCode, operatingCarrier);

    // Custom logic for specific carriers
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

  onFilterChange(filterName: string, value: any, event: Event) {
    // Cast the event target to HTMLInputElement to access the 'checked' property
    const input = event.target as HTMLInputElement;
    const checked = input.checked; // Now TypeScript knows 'checked' exists

    if (checked) {
      this.selectedFilters[filterName].push(value);
    } else {
      const index = this.selectedFilters[filterName].indexOf(value);
      if (index !== -1) {
        this.selectedFilters[filterName].splice(index, 1);
      }
    }

    // Update the filters in the service
    this.filterService.updateFilters(this.selectedFilters);
  }


}
