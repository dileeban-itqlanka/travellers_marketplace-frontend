import { Component, inject, OnInit, viewChild, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  FormArray,
} from '@angular/forms';
import { BreakpointObserver } from '@angular/cdk/layout';
import {
  StepperOrientation,
  MatStepperModule,
  MatStepper,
} from '@angular/material/stepper';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AsyncPipe } from '@angular/common';
import { WorkbenchService } from '../../Services/Workbench/workbench.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { TravelerFormComponent } from '../../Components/traveler-form/traveler-form.component';
import { TravelerService } from '../../Services/Traveler/traveler.service';
import { BookingService } from '../../Services/Booking/booking.service';
import { Router } from '@angular/router';
import { MatAccordion, MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-prbooking',
  standalone: true,
  imports: [
    CommonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    TravelerFormComponent,
    MatExpansionModule,
    MatAccordion,
    MatDividerModule,
    MatTabsModule,
    MatIconModule,
    AsyncPipe,
  ],
  templateUrl: './pre-booking.component.html',
  styleUrl: './pre-booking.component.scss',
})
export class PreBookingComponent implements OnInit {
  accordion = viewChild.required(MatAccordion);
  priceResponse: any;
  identifierValue: string | undefined;
  workbenchId: any;
  restrictions: string = '';
  private _formBuilder = inject(FormBuilder);
  travelerFormGroup: FormGroup;
  maxTravelers = 3; // Maximum number of travelers allowed
  @ViewChild('stepper') stepper!: MatStepper; // Reference to the stepper
  selectedTabIndex = 0; // Controls active tab index

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  thirdFormGroup = this._formBuilder.group({
    thirdCtrl: ['', Validators.required],
  });
  stepperOrientation: Observable<StepperOrientation>;
  stepperDisabled = true; // Initially disabled

  // offer = {
  //   transactionId: "4a6beb6b-64ac-4236-a2b2-0a454afd8041:p",
  //   price: {
  //     base: 590800,
  //     taxes: 33771,
  //     total: 624571,
  //     currency: "LKR"
  //   },
  //   flights: [
  //     {
  //       carrier: "SriLankan Airlines",
  //       flightNumber: "UL 151",
  //       departure: { location: "CMB", date: "2025-03-10", time: "02:50" },
  //       arrival: { location: "KHI", date: "2025-03-10", time: "05:45" },
  //       duration: "3h 25m",
  //       equipment: "A320",
  //     },
  //     {
  //       carrier: "flydubai",
  //       flightNumber: "FZ 330",
  //       departure: { location: "KHI", date: "2025-03-10", time: "23:45" },
  //       arrival: { location: "DXB", date: "2025-03-11", time: "01:10" },
  //       duration: "2h 25m",
  //       equipment: "7M8",
  //     }
  //   ],
  //   baggage: [
  //     { type: "Checked Bag", allowance: "30kg" },
  //     { type: "Carry-On", allowance: "7kg" }
  //   ],
  //   restrictions: [
  //     "Valid on UL only",
  //     "Change fee may apply",
  //     "No changes/refunds within 24hrs"
  //   ]
  // };

  constructor(
    private workbenchService: WorkbenchService,
    private fb: FormBuilder,
    private travelService: TravelerService,
    private bookingService: BookingService,
    private router: Router
  ) {
    const breakpointObserver = inject(BreakpointObserver);

    this.stepperOrientation = breakpointObserver
      .observe('(min-width: 800px)')
      .pipe(map(({ matches }) => (matches ? 'horizontal' : 'vertical')));

    this.travelerFormGroup = this.fb.group({
      travelers: this.fb.array([
        this.fb.group({
          given: ['', Validators.required],
          middle: [''],
          surname: ['', Validators.required],
          suffix: [''],
          gender: ['', Validators.required],
          birthDate: ['', Validators.required],
          countryCode: ['', Validators.required],
          areaCityCode: [''],
          phoneNumber: ['', Validators.required],
          extension: [''],
          telephoneId: ['', Validators.required],
          phoneRole: ['', Validators.required],
          email: ['', Validators.required],
          docNumber: ['', Validators.required],
          docType: ['', Validators.required],
          expireDate: ['', Validators.required],
          issueCountry: ['', Validators.required],
          docBirthDate: ['', Validators.required],
          birthCountry: [''], // Required for INF
          docGender: ['', Validators.required],
          docGiven: ['', Validators.required],
          docSurname: ['', Validators.required],
        }),
      ]),
    });
  }

  ngOnInit(): void {
    this.priceResponse = history.state.data.OfferListResponse;
    this.identifierValue = this.priceResponse.Identifier.value;
    if (
      this.priceResponse?.OfferID?.[0]?.TermsAndConditionsFullAir?.[0]
        ?.Restriction
    ) {
      this.restrictions =
        this.priceResponse.OfferID[0].TermsAndConditionsFullAir[0].Restriction.map(
          (restriction: any) => restriction.value
        ).join(', ');
    }
  }

  onConfirmClick() {
    this.workbenchService.StartSession().subscribe(
      (results) => {
        console.log('Session started:', results);
        this.workbenchId =
          results.ReservationResponse?.Reservation?.Identifier?.value;
          this.selectedTabIndex++; // Move to the next tab
          console.log('workbenchid', this.workbenchId);
        // this.addOffer(results.id);
      },
      (error) => {
        console.error('Error starting session:', error);
        alert('Failed to start session. Please try again.');
      }
    );
  }

  // addOffer(workbenchId: any) {
  //   this.workbenchService.AddOffer(workbenchId, this.priceResponse).subscribe(
  //     (results) => {
  //       this.selectedTabIndex++; // Move to the next tab
  //     },
  //     (error) => {
  //       console.error('Error adding offer:', error);
  //       alert('Failed to add offer. Please try again.');
  //     }
  //   );
  // }

  getAirlineLogoUrl(iataCode: string, operatingCarrier: string): string {
    if (operatingCarrier === 'FITS AVIATION  PVT  LTD' || iataCode === '8D') {
      return '../../../assets/Fitsair_logo.png';
    } else {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';

      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
    }
  }

  getFormattedDuration(duration: string): string {
    if (!duration) return '';
    return duration
      .replace('PT', '')
      .replace('H', ' Hours ')
      .replace('M', ' Minutes');
  }
  // Getter for the travelers FormArray
  get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
  }

  onTravelersSubmitted(travelersData: any): void {
    console.log('Received Travelers Data:', travelersData);

    // Call the service function to submit the data to the backend
    this.travelService.AddTraveler(travelersData, this.workbenchId).subscribe(
      (results) => {
        console.log('Travelers submitted successfully:', results);
        this.bookingService.Commit().subscribe(
          (results) => {
            console.log('commit response', results);
            this.stepper.next();
          },
          (error) => {
            console.error('Error submitting travelers:', error);
            alert('Failed to submit travelers. Please try again.');
          }
        );
      },
      (error) => {
        console.error('Error submitting travelers:', error);
        alert('Failed to submit travelers. Please try again.');
      }
    );
  }
}
