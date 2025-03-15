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

  filters: any = {
    airline: '',
    durationRange: [0, 300],
    destination: '',
    departure: ''
  };

  filterOptions: any = { airlines: [], destinations: [], departures: [], durationRange: [0, 300] };
  constructor(private filterService: FilterService, private FlightService:FlightService) {}

  ngOnInit() {
    this.filterService.filters$.subscribe(options => {
      this.filterOptions = options;
      this.filters.durationRange = options.durationRange;
    });
  }

  applyFilter() {
    this.filterService.updateFilters(this.filters);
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

  getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
    if (iataCode === 'FITS AVIATION  PVT  LTD' || iataCode === '8D') {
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
