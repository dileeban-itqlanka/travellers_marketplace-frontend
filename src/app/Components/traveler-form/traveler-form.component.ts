import { Component, OnInit } from '@angular/core';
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
  templateUrl: './traveler-form.component.html',
  styleUrls: ['./traveler-form.component.scss'],
})
export class TravelerFormComponent implements OnInit {
  travelerFormGroup!: FormGroup;
  passengerData: any;
  disableSelect  = true;

  constructor(
    private fb: FormBuilder,
    private sharedDataService: SharedDataService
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
  }

  // Getter for the travelers FormArray
  get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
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
      passengerTypeCode: [passengerTypeCode, Validators.required],
      given: ['', Validators.required],
      surname: ['', Validators.required],
      gender: ['', Validators.required],
      birthDate: [null, Validators.required],
      phoneNumber: ['', Validators.required],
      email: ['', [Validators.email]],
      docNumber: ['', Validators.required],
      docType: ['', Validators.required],
      expireDate: [null, Validators.required],
    });

    this.travelers.push(travelerForm);
  }

  // Method to submit the form
  submitTravelers(): void {
    if (this.travelerFormGroup.valid) {
      console.log('Submitted Travelers:', this.travelerFormGroup.value);
    } else {
      console.error('Form is invalid.');
    }
  }
}
