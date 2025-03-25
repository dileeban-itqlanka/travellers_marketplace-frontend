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
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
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
    MatDividerModule,
    MatProgressSpinnerModule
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
  isAirLoading: boolean = true;
  isLayLoading: boolean = true;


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
      console.log("fil option", this.filterOptions)
      this.filters.durationRange = options.durationRange;

      // Ensure both loading flags are updated here after the filter options are fully loaded
      this.isAirLoading = false;
      this.isLayLoading = false;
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

  // fetchCityName(iataCode: string): string {
  //   const airport = this.airports.find(a => a.code === iataCode.toUpperCase());
  //   if (!airport) return 'Unknown City';

  //   // Extract the city name between the first and second comma
  //   const match = airport.name.match(/^(?:[^,]+),\s*([^,]+)/);
  //   this.isLayLoading = false;
  //   return match ? match[1].trim() : 'Unknown City';
  // }

  extractIataCode(airline: string): string {
    // Remove everything in parentheses and trim extra spaces
    return airline.split(" ")[0].split("(")[0].trim();
  }

  // extractOperatingCarrier(airline: string): string {
  //   // Remove the IATA code (first word) and also everything inside parentheses
  //   console.log("airlinr", airline);
  //   const parts = airline.split(" ");
  //   if (parts.length > 1) {
  //     return airline.split("(")[1].split(")")[0].trim();
  //   }
  //   return ''; // Return an empty string if no operating carrier part is found
  // }

  fetchCityAndCountry(iataCode: string): string {
    const airport = this.airports.find(a => a.code === iataCode.toUpperCase());
    if (!airport) return iataCode;

    // Extract city and country
    const match = airport.name.match(/^(?:[^,]+),\s*([^,]+)(?:,\s*(.+))?/);
    if (match) {
        const city = match[1].trim();
        const country = match[2] ? match[2].trim() : ''; // Handle cases with no third part
        return country ? `${city}, ${country}` : city; // Return formatted string
    }
    else{
      return 'Loading...';
    }
}



  getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
    if (operatingCarrier === 'FITS AVIATION  PVT  LTD' || iataCode === '8D') {
      // Ensure the loader stops once the specific logo URL is determined
      this.isAirLoading = false;
      return '../../../assets/Fitsair_logo.png';
    } else if (iataCode === 'XY') {
      this.isAirLoading = false;
      return '../../../assets/flynaas.png';
    } else {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';
      this.isAirLoading = false;  // Hide loader after data is loaded
      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
    }
    this.isAirLoading = false;  // Hide loader after data is loaded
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
