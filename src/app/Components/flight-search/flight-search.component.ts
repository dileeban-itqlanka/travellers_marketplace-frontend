import { Component } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { NgZone } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    CommonModule,
    MatSelectModule,
    RouterModule,
  ],
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.scss',
})
export class FlightSearchComponent {
  departureDate: Date | null = null;
  returnDate: Date | null = null;
  departureAirport: string | null = null;
  destinationAirport: string | null = null;
  days: number = 0;
  selectedClass: string = 'ECONOMY';
  totalPassengers: number = 1;
  isDropdownVisible: boolean = false;

  passengerTypes = [
    { label: 'Adult', count: 1 },
    { label: 'Infant', count: 0 },
    { label: 'Child', count: 0 },
    { label: 'Youth', count: 0 },
    { label: 'Senior', count: 0 },
  ];
  constructor(private ngZone: NgZone) {}

  togglePassengerDropdown() {
    this.ngZone.run(() => {
      this.isDropdownVisible = !this.isDropdownVisible;
    });
  }

  increment(passenger: any) {
    passenger.count++;
    this.updateTotalPassengers();
  }

  decrement(passenger: any) {
    if (passenger.count > 0) {
      passenger.count--;
      this.updateTotalPassengers();
    }
  }

  updateTotalPassengers() {
    this.totalPassengers = this.passengerTypes.reduce(
      (sum, passenger) => sum + passenger.count,
      0
    );
  }

  done() {
    this.isDropdownVisible = false;
  }

  incrementDays() {
    if (this.days < 3) {
      this.days++;
    }
  }

  decrementDays() {
    if (this.days > 0) {
      this.days--;
    }
  }
}
