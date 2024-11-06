import { Component, Inject, PLATFORM_ID, OnInit} from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { UtilityService } from '../../Services/Utility/utility.service';
import { Router, RouterModule } from '@angular/router';
import { ResultPageComponent } from '../../Pages/result-page/result-page.component';
import { FlightService } from '../../Services/Flight/flight.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [
    ResultPageComponent,
    RouterModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
    CommonModule,
  ],
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.scss',
})
export class FlightSearchComponent implements OnInit {
  oneWayForm!: FormGroup;
  returnForm!: FormGroup;
  passengers = {
    adult: 1,
    child: 0,
    infant: 0,
  };
  cabinClasses: string[] = ['Economy', 'Premium Economy', 'Business', 'First'];
  selectedClass = 'Economy';
  isDropdownOpen = false;
  readonly maxAdults = 5;
  readonly maxChildren = 3;
  readonly maxInfants = 2;
  airports: any[] = [];
  minDate: Date | undefined;



  constructor(
    private flightService: FlightService,
    private utilityService: UtilityService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder
  ) {}


  ngOnInit(): void {
      this.initializeForms();
      this.fetch();
      this.minDate = new Date();
  }

  fetch(){
    this.utilityService.fetchAirports().subscribe(
      (data) => {
        this.airports = data;
      },
      (error) => {
        console.error('Error fetching airport data', error);
      }
    );
  }

  initializeForms() {
    this.oneWayForm = this.fb.group({
      onewaydeparture: ['', Validators.required],
      onewaydestination: ['', Validators.required],
      onewaydepartureDate: ['', Validators.required],
      onewayflexibility: [0],
      onewaydirectFlights: [false],
      passengers: this.fb.group({
        adult: [1],
        child: [0],
        infant: [0],
      }),
      selectedClass: ['Economy', Validators.required],
    });

    this.returnForm = this.fb.group({
      returndeparture: ['', Validators.required],
      returndestination: ['', Validators.required],
      returndepartureDate: ['', Validators.required],
      returnreturnDate: ['', Validators.required],
      returnflexibility: [0],
      returndirectFlights: [false],
      passengers: this.fb.group({
        adult: [1],
        child: [0],
        infant: [0],
      }),
      selectedClass: ['Economy', Validators.required],
    });
  }

  onSubmitOneWay(): void {
    if (this.oneWayForm.valid) {
      console.log('formdata', this.oneWayForm.value);
      const formattedData = {
        ...this.oneWayForm.value,
        departureDate: this.formatDate(this.oneWayForm.value.onewaydepartureDate),
        passengers: {
          adult: this.oneWayForm.get(['passengers', 'adult'])?.value || 1,
          child: this.oneWayForm.get(['passengers', 'child'])?.value || 0,
          infant: this.oneWayForm.get(['passengers', 'infant'])?.value || 0,
        },
      };
      this.flightService.bookOneWayFlight(formattedData).subscribe(
        (results) => {
          console.log('3');
          console.log('Search Results:', results);
          this.router.navigate(['/result'], { state: { data: results } });
        },
        (error) => {
          console.error('Error searching flights:', error);
        }
      );
    }
  }

  private formatDate(date: Date): string {
    const istDate = new Date(date.getTime() + (5 * 3600 + 30 * 60) * 1000);
    const dateString = istDate.toISOString().slice(0, 10);
    return dateString;
  }

  onSubmitReturn(): void {
    if (this.returnForm.valid) {
      const formattedData = {
        ...this.returnForm.value,
        departureDate: this.formatDate(this.returnForm.value.returndepartureDate),
        returnDate: this.formatDate(this.returnForm.value.returnreturnDate),
      };

      this.flightService.bookReturnFlight(formattedData).subscribe(
        (results) => {
          console.log('Search Results:', results);
          this.router.navigate(['/result'], { state: { data: results } });
        },
        (error) => {
          console.error('Error searching return flights:', error);
          alert('Failed to search return flights. Please try again.');
        }
      );
    } else {
      console.error('Return form is invalid');
      alert('Please fill out all required fields.');
    }
  }

  get totalTravellers(): number {
    return (
      (this.oneWayForm.get(['passengers', 'adult'])?.value || 0) +
      (this.oneWayForm.get(['passengers', 'child'])?.value || 0) +
      (this.oneWayForm.get(['passengers', 'infant'])?.value || 0)
    );
  }

  increment(type: 'adult' | 'child' | 'infant', form: FormGroup): void {
    const currentValue = form.get(['passengers', type])?.value || 0;

    // Check for maximum limits before incrementing
    if (type === 'adult' && currentValue >= this.maxAdults) {
      return;
    }
    if (type === 'child' && currentValue >= this.maxChildren) {
      return;
    }
    if (type === 'infant' && currentValue >= this.maxInfants) {
      return;
    }
    form.get(['passengers', type])?.setValue(currentValue + 1);
  }

  decrement(type: 'adult' | 'child' | 'infant', form: FormGroup): void {
    const currentValue = form.get(['passengers', type])?.value || 0;
    if (currentValue > 0) {
      form.get(['passengers', type])?.setValue(currentValue - 1);
    }
  }

  selectClass(cabinClass: string, form: FormGroup): void {
    form.get('selectedClass')?.setValue(cabinClass);
  }


  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

}
