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
import { HttpClient } from '@angular/common/http';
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
  maxTravelers = 3;
  @ViewChild('stepper') stepper!: MatStepper;
  selectedTabIndex = 0;
  currentActiveTab = 0;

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
  stepperDisabled = true;

  constructor(
    private workbenchService: WorkbenchService,
    private fb: FormBuilder,
    private travelService: TravelerService,
    private bookingService: BookingService,
    private router: Router,
    private http: HttpClient
  ) {
    const breakpointObserver = inject(BreakpointObserver);

    this.stepperOrientation = breakpointObserver
      .observe('(min-width: 800px)')
      .pipe(map(({ matches }) => (matches ? 'horizontal' : 'vertical')));

    this.travelerFormGroup = this.fb.group({
      travelers: this.fb.array([
        this.fb.group({
          passengerTypeCode: ['', Validators.required],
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
    // this.http.get('../../../assets/DATA/test.json').subscribe((data: any) => {
    //   this.priceResponse = data.OfferListResponse;
    //   console.log(this.priceResponse)
    // });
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
          this.selectedTabIndex++;
          console.log('workbenchid', this.workbenchId);
          this.enableNextTab();
      },
      (error) => {
        console.error('Error starting session:', error);
        alert('Failed to start session. Please try again.');
      }
    );
  }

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
  get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
  }

  onTravelersSubmitted(travelersData: any): void {
    console.log('Received Travelers Data:', travelersData);
    this.travelService.AddTraveler(travelersData, "496a40e6-e1a7-4bfc-9d9a-04d8e2690520").subscribe(
      (results) => {
        console.log('Travelers submitted successfully:', results);
        this.bookingService.Commit().subscribe(
          (results) => {
            console.log('commit response', results);
            this.selectedTabIndex++;
            this.enableNextTab();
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

  enableNextTab() {
    if (this.currentActiveTab < 2) {
      this.currentActiveTab++; // Enable the next tab
    }
  }
}
