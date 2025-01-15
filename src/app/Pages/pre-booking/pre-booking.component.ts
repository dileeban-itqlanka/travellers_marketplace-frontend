import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule, FormControl, FormGroup, FormArray} from '@angular/forms';
import {BreakpointObserver} from '@angular/cdk/layout';
import {StepperOrientation, MatStepperModule} from '@angular/material/stepper';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {AsyncPipe} from '@angular/common';
import { WorkbenchService } from '../../Services/Workbench/workbench.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-prbooking',
  standalone: true,
  imports: [CommonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    AsyncPipe,],
  templateUrl: './pre-booking.component.html',
  styleUrl: './pre-booking.component.scss'
})
export class PreBookingComponent implements OnInit {
  priceResponse: any;
  identifierValue: string | undefined;
  restrictions: string = '';
  private _formBuilder = inject(FormBuilder);
  travelerFormGroup: FormGroup;
  maxTravelers = 3; // Maximum number of travelers allowed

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

  constructor(private workbenchService: WorkbenchService, private fb: FormBuilder) {
    const breakpointObserver = inject(BreakpointObserver);

    this.stepperOrientation = breakpointObserver
      .observe('(min-width: 800px)')
      .pipe(map(({matches}) => (matches ? 'horizontal' : 'vertical')));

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

      // this.travelerFormGroup = this.fb.group({
      //   given: ['', Validators.required],
      //   surname: ['', Validators.required],
      //   birthDate: ['', Validators.required],
      //   gender: ['', Validators.required],
      //   phoneNumber: ['', Validators.required],
      //   countryCode: [''],
      //   email: ['', [Validators.required, Validators.email]],
      //   docNumber: ['', Validators.required],
      //   docType: ['', Validators.required],
      //   issueCountry: ['', Validators.required],
      //   expireDate: ['', Validators.required]
      // });
  }

  ngOnInit(): void {
    this.priceResponse = history.state.data.OfferListResponse;
    this.identifierValue = this.priceResponse.Identifier.value;
    if (this.priceResponse?.OfferID?.[0]?.TermsAndConditionsFullAir?.[0]?.Restriction) {
      this.restrictions = this.priceResponse.OfferID[0].TermsAndConditionsFullAir[0].Restriction
        .map((restriction: any) => restriction.value)
        .join(', ');
    }
  }

  getFormattedDuration(duration: string): string {
    if (!duration) return '';
    return duration.replace('PT', '').replace('H', ' Hours ').replace('M', ' Minutes');
  }

  onConfirmClick() {
    this.workbenchService.StartSession().subscribe(
      (results) => {
        console.log("result", results);
        this.addOffer(results.id);
      },
      (error) => {
        console.error('Error airprice:', error);
        alert('Failed to airprice. Please try again.');
      }
    )
  }

  addOffer(workbenchId: any) {
    this.workbenchService.AddOffer(workbenchId, this.priceResponse).subscribe(
      (results) => {
        console.log("result", results);
        this.stepperDisabled = false;
      },
      (error) => {
        console.error('Error airprice:', error);
        alert('Failed to airprice. Please try again.');
      }
    )
  }

   // Getter for the travelers FormArray
   get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
  }

  // Create a new traveler FormGroup
  // createTravelerForm(): FormGroup {
  //   return this.fb.group({
  //     given: ['', Validators.required],
  //     surname: ['', Validators.required],
  //     birthDate: ['', Validators.required],
  //     gender: ['', Validators.required],
  //     phoneNumber: ['', Validators.required],
  //     countryCode: [''],
  //     email: ['', [Validators.required, Validators.email]],
  //     docNumber: ['', Validators.required],
  //     docType: ['', Validators.required],
  //     issueCountry: ['', Validators.required],
  //     expireDate: ['', Validators.required]
  //   });
  // }

  addTraveler(): void {
    // if (this.travelers.length < this.maxTravelers) {
    //   this.travelers.push(this.createTravelerForm());
    // }
  }

  // Remove a traveler
  removeTraveler(index: number): void {
    if (this.travelers.length > 1) {
      this.travelers.removeAt(index);
    }
  }

  setDynamicValidators(type: string, travelerGroup: FormGroup) {
    // if (type === 'ADT') {
    //   travelerGroup.get('countryCode').setValidators(Validators.required);
    //   travelerGroup.get('email').setValidators(Validators.required);
    // } else {
    //   travelerGroup.get('countryCode').clearValidators();
    //   travelerGroup.get('email').clearValidators();
    // }

    // if (type === 'INF') {
    //   travelerGroup.get('birthCountry').setValidators(Validators.required);
    // } else {
    //   travelerGroup.get('birthCountry').clearValidators();
    // }

    // travelerGroup.updateValueAndValidity();
  }

  submitTravelers(){

  }

}
