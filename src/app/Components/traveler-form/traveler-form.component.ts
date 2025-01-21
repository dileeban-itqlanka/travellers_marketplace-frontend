import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../../Services/shared/shared-data.service';
import {MatButtonModule} from '@angular/material/button';
import { DatePipe } from '@angular/common';
import { TravelerService } from '../../Services/Traveler/traveler.service';

@Component({
  selector: 'app-traveler-form',
  standalone: true,
  imports: [
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    CommonModule,
    MatButtonModule
  ],
  providers: [DatePipe],
  templateUrl: './traveler-form.component.html',
  styleUrls: ['./traveler-form.component.scss'],
})
export class TravelerFormComponent implements OnInit {
  @Output() travelersSubmitted = new EventEmitter<any>();  // EventEmitter to notify the parent
  travelerFormGroup!: FormGroup;
  passengerData: any;
  disableSelect  = true;
  minDate: Date | null = null;
  maxDate: Date | null = null;
  expiryDate: Date | undefined;

  constructor(
    private fb: FormBuilder,
    private sharedDataService: SharedDataService,
    private datePipe: DatePipe,
    private travelService: TravelerService
  ) {}

  ngOnInit(): void {
    // Retrieve passenger data from the shared service
    this.passengerData = this.sharedDataService.getPassengerData();
    console.log('Retrieved Passenger Data:', this.passengerData);

    // Initialize the form group
    this.travelerFormGroup = this.fb.group({
      travelers: this.fb.array([]),
    });

    // Add travelers based on passenger data
    if (this.passengerData) {
      this.createFormsFromPassengerData(this.passengerData);
    }

    const today = new Date();
    const maxExpireDate = new Date(today);
    maxExpireDate.setMonth(today.getMonth() + 3);
    this.expiryDate = maxExpireDate;
  }

  // Getter for the travelers FormArray
  get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
  }

  getDateRangeForPassengerType(passengerType: string): { min: Date; max: Date } {
    const today = new Date();
    switch (passengerType) {
      case 'ADT': // Adults (12 years and older)
        return {
          min: new Date(today.getFullYear() - 120, today.getMonth(), today.getDate()), // Max age 120
          max: new Date(today.getFullYear() - 12, today.getMonth(), today.getDate()),  // Min age 12
        };
      case 'CNN': // Children (2–11 years)
        return {
          min: new Date(today.getFullYear() - 11, today.getMonth(), today.getDate()),  // Max age 11
          max: new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()),   // Min age 2
        };
      case 'INF': // Infants (under 2 years)
        return {
          min: new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()),   // Max age 2
          max: today,                                                                 // Current date
        };
      default:
        return {
          min: new Date(today.getFullYear() - 120, today.getMonth(), today.getDate()), // Max age 120
          max: new Date(today.getFullYear() - 12, today.getMonth(), today.getDate()),  // Min age 12
        };
    }
  }

  setDateRange(passengerType: string): void {
    const range = this.getDateRangeForPassengerType(passengerType);
    this.minDate = range.min;
    this.maxDate = range.max;
  }


  // Create forms based on passenger data
  createFormsFromPassengerData(data: { adult: number; child: number; infant: number; student: number }): void {
    this.addPassengers('ADT', data.adult); // Adults
    this.addPassengers('CNN', data.child); // Children
    this.addPassengers('INF', data.infant); // Infants
    this.addPassengers('STU', data.student); // Students
  }

  // Method to add travelers based on count
  addPassengers(passengerTypeCode: string, count: number): void {
    for (let i = 0; i < count; i++) {
      this.addTraveler(passengerTypeCode);
    }
  }


  // Method to add a single traveler to the FormArray
  addTraveler(passengerTypeCode: string): void {
    const travelerForm = this.fb.group({
      passengerTypeCode: [{ value: passengerTypeCode, disabled: true }, Validators.required],
      given: ['', [Validators.required, Validators.maxLength(20)]],
      surname: ['', [Validators.required, Validators.maxLength(20)]],
      gender: ['', Validators.required],
      birthDate: [null, Validators.required],
      phoneNumber: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{10}$')] // Validates 10-digit phone number
      ],
      email: ['', [Validators.email]],
      docNumber: ['', Validators.required],
      docType: ['', Validators.required],
      expireDate: [null, Validators.required],
      minDate: [null as Date | null],  // Define minDate as Date | null
      maxDate: [null as Date | null],
    });
    const range = this.getDateRangeForPassengerType(passengerTypeCode);
    travelerForm.get('minDate')?.setValue(range.min);
    travelerForm.get('maxDate')?.setValue(range.max);

    this.travelers.push(travelerForm);
  }

  submitTravelers(): void {
    if (this.travelerFormGroup.valid) {
      console.log('Submitted Travelers:', this.travelerFormGroup.value.travelers);

      // Emit the form data to the parent component
      this.travelersSubmitted.emit(this.travelerFormGroup.value);
    } else {
      console.error('Form is invalid.');
    }
  }

  // Method to submit the form
  // submitTravelers(): void {
  //   if (this.travelerFormGroup.valid) {
  //     console.log('Submitted Travelers:', this.travelerFormGroup.value);
  //     this.travelService.AddTraveler(this.travelerFormGroup.value).subscribe(
  //       (results) => {
  //         console.log('Submitted Travelers:', results);
  //       },
  //       (error) => {
  //         console.error('Error Submitted:', error);
  //         alert('Failed to Submit. Please try again.');
  //       }
  //     );
  //   } else {
  //     console.error('Form is invalid.');
  //   }
  // }


}
