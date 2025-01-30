import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { UtilityService } from '../../Services/Utility/utility.service';
import { Router, RouterModule } from '@angular/router';
import { ResultPageComponent } from '../../Pages/result-page/result-page.component';
import { FlightService } from '../../Services/Flight/flight.service';
import { HttpClient } from '@angular/common/http';
import { LoaderComponent } from '../loader/loader.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SharedDataService } from '../../Services/shared/shared-data.service';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [
    RouterModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
    CommonModule,
    LoaderComponent,
    ResultPageComponent,
    MatCheckboxModule,
    FormsModule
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
  isReturnDropdownOpen = false;
  loading: boolean = false; // New property for loading state
  readonly maxAdults = 5;
  readonly maxChildren = 3;
  readonly maxInfants = 2;
  readonly maxStudents = 2;
  airports: any[] = [];
  minDate: Date | undefined;
  totalTravellers = 0;
  departureMatchesDestination: boolean = false;
  departureMatchesReturnDestination: boolean = false;
  warningMessage: string | null = null;
  defaultAirports = [
    { iata: 'DXB', country: 'UAE' },
    { iata: 'LHR', country: 'LON' },
    { iata: 'CMB', country: 'LK' },
    { iata: 'CCU', country: 'Kolkata' },
    { iata: 'PBH', country: 'Nepal' },
  ];

  airportss = [
    { iata: 'ORD', country: 'USA' },
    { iata: 'LHR', country: 'LON' },
    { iata: 'DEN', country: 'USA' },
    { iata: 'SYD', country: 'Australia' },
    { iata: 'DXB', country: 'UAE' },
  ];
  searchText = '';
  filteredAirports = this.allAirports;
  selectedAirport: string | null = null;

  constructor(
    private flightService: FlightService,
    private utilityService: UtilityService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder,
    private shared: SharedDataService
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.fetch();
    this.minDate = new Date();

    this.oneWayForm.valueChanges.subscribe((values) => {
      const { onewaydeparture, onewaydestination } = values;
      this.departureMatchesDestination = onewaydeparture === onewaydestination;
    });
    this.returnForm.valueChanges.subscribe((values) => {
      const { returndeparture, returndestination } = values;
      this.departureMatchesReturnDestination =
        returndeparture === returndestination;
    });
  }

  fetch() {
    this.utilityService.fetchAirports().subscribe(
      (data) => {
        this.airports = data;
      },
      (error) => {
        console.error('Error fetching airport data', error);
      }
    );
  }

  get allAirports() {
    return [...this.defaultAirports, ...this.airportss];
  }

  initializeForms() {
    this.oneWayForm = this.fb.group({
      onewaydeparture: ['', Validators.required],
      onewaydestination: ['', Validators.required],
      onewaydepartureDate: ['', Validators.required],
      onewayflexibility: [0],
      onewaydirectFlights: [false],
      passengers: this.fb.group(
        {
          adult: [0],
          child: [0],
          infant: [0],
          student: [0],
        },
        { validators: this.passengerValidator() }
      ),
      selectedClass: [this.selectedClass],
    });

    this.returnForm = this.fb.group({
      returndeparture: ['', Validators.required],
      returndestination: ['', Validators.required],
      returndepartureDate: ['', Validators.required],
      returnreturnDate: ['', Validators.required],
      returnflexibility: [0],
      returndirectFlights: [false],
      passengers: this.fb.group(
        {
          adult: [0],
          child: [0],
          infant: [0],
          student: [0],
        },
        { validators: this.passengerValidator() }
      ),
      selectedClass: [this.selectedClass],
    });
  }

  passengerValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const passengers = control.value;
      const totalPassengers =
        (passengers.adult || 0) +
        (passengers.child || 0) +
        (passengers.infant || 0) +
        (passengers.student || 0);

      return totalPassengers >= 1 ? null : { noPassengers: true }; // Return error if no passengers
    };
  }

  onSubmitOneWay(): void {
    if (this.oneWayForm.valid) {
      this.loading = true; // Start loading
      const formattedData = {
        ...this.oneWayForm.value,
        departureDate: this.formatDate(
          this.oneWayForm.value.onewaydepartureDate
        ),
        passengers: {
          adult: this.oneWayForm.get(['passengers', 'adult'])?.value || 0,
          child: this.oneWayForm.get(['passengers', 'child'])?.value || 0,
          infant: this.oneWayForm.get(['passengers', 'infant'])?.value || 0,
          student: this.oneWayForm.get(['passengers', 'student'])?.value || 0,
        },
      };
      const departure = this.oneWayForm.get('onewaydeparture')?.value;
      const destination = this.oneWayForm.get('onewaydestination')?.value;

      if (departure && destination && departure === destination) {
        console.warn('Departure and Destination are the same.');
        this.oneWayForm.get('onewaydestination')?.setErrors({ sameAsDeparture: true });
        return; // Prevent submission
      }

      this.shared.setPassengerData(formattedData.passengers);
      console.log('passed Passenger Data:', formattedData.passengers);

      this.flightService.bookOneWayFlight(formattedData).subscribe(
        (results) => {
          this.loading = false;
          this.router.navigate(['/result'], { state: { data: results } });
        },
        (error) => {
          this.loading = false;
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
      this.loading = true; // Start loading
      const departureDate = new Date(this.returnForm.value.returndepartureDate);
      const returnDate = new Date(this.returnForm.value.returnreturnDate);

      if (returnDate <= departureDate) {
        console.error('Return date must be greater than departure date.');
        alert('Return date must be after the departure date.');
        return;
      }

      const formattedData = {
        ...this.returnForm.value,
        departureDate: this.formatDate(
          this.returnForm.value.returndepartureDate
        ),
        returnDate: this.formatDate(this.returnForm.value.returnreturnDate),
        passengers: {
          adult: this.returnForm.get(['passengers', 'adult'])?.value || 0,
          child: this.returnForm.get(['passengers', 'child'])?.value || 0,
          infant: this.returnForm.get(['passengers', 'infant'])?.value || 0,
          student: this.returnForm.get(['passengers', 'student'])?.value || 0,
        },
      };
      const departure = this.returnForm.get('returndeparture')?.value;
      const destination = this.returnForm.get('returndestination')?.value;

      if (departure && destination && departure === destination) {
        console.warn('Departure and Destination are the same.');
        this.returnForm.get('returndestination')?.setErrors({ sameAsDeparture: true });
        return; // Prevent submission
      }

      this.shared.setPassengerData(formattedData.passengers);
      this.flightService.bookReturnFlight(formattedData).subscribe(
        (results) => {
          this.loading = false; // Stop loading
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

  // increment(type: string, form: FormGroup): void {
  //   const control = form.get(['passengers', type]);
  //   if (control) {
  //     control.setValue(control.value + 1);
  //     this.updateTotalTravellers(form);
  //   }
  // }

  // decrement(type: string, form: FormGroup): void {
  //   const control = form.get(['passengers', type]);
  //   if (control && control.value > 0) {
  //     control.setValue(control.value - 1);
  //     this.updateTotalTravellers(form);
  //   }
  // }

increment(type: string, form: FormGroup): void {
  const control = form.get(['passengers', type]);
  const adultControl = form.get(['passengers', 'adult']);

  if (control) {
    if (type === 'infant' && (adultControl?.value || 0) === 0) {
      this.warningMessage = 'An infant must be accompanied by at least one adult.';
      setTimeout(() => (this.warningMessage = null), 3000); // Clear message after 3 seconds
      return;
    }

    control.setValue(control.value + 1);
    this.updateTotalTravellers(form);
  }
}

decrement(type: string, form: FormGroup): void {
  const control = form.get(['passengers', type]);
  const infantControl = form.get(['passengers', 'infant']);
  const adultControl = form.get(['passengers', 'adult']);

  if (control && control.value > 0) {
    if (type === 'adult' && control.value === 1 && (infantControl?.value || 0) > 0) {
      this.warningMessage = 'You cannot remove the last adult when there are infants.';
      setTimeout(() => (this.warningMessage = null), 3000); // Clear message after 3 seconds
      return;
    }

    control.setValue(control.value - 1);
    this.updateTotalTravellers(form);
  }
}


  updateTotalTravellers(form: FormGroup): void {
    const passengers = form.get('passengers')?.value;
    this.totalTravellers =
      passengers.adult +
      passengers.child +
      passengers.infant +
      passengers.student;
  }

  selectClass(cabinClass: string, form: FormGroup): void {
    form.get('selectedClass')?.setValue(cabinClass);
    this.selectedClass = cabinClass;
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  toggleReturnDropdown(): void {
    this.isReturnDropdownOpen = !this.isReturnDropdownOpen;
  }
}
