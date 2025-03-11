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
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../../Services/shared/shared-data.service';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe } from '@angular/common';
import { TravelerService } from '../../Services/Traveler/traveler.service';
import { MatDividerModule } from '@angular/material/divider';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { HttpClient } from '@angular/common/http';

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
    MatButtonModule,
    MatDividerModule,
    MatAutocompleteModule
  ],
  providers: [DatePipe],
  templateUrl: './traveler-form.component.html',
  styleUrls: ['./traveler-form.component.scss'],
})
export class TravelerFormComponent implements OnInit {
  @Output() travelersSubmitted = new EventEmitter<any>();
  travelerFormGroup!: FormGroup;
  passengerData: any;
  disableSelect = true;
  minDate: Date | null = null;
  maxDate: Date | null = null;
  expiryDate: Date | undefined;
  filteredCode: any[] = [];
  filteredCountry: any[] = [];
  selectedCountry:  string = '';
  selectedCode:  string = '';
  code: string = '';
  country: string = '';

  options = [
    { country: 'Afghanistan', code: '+93' },
    { country: 'Albania', code: '+355' },
    { country: 'Algeria', code: '+213' },
    { country: 'Andorra', code: '+376' },
    { country: 'Angola', code: '+244' },
    { country: 'Antigua and Barbuda', code: '+1-268' },
    { country: 'Argentina', code: '+54' },
    { country: 'Armenia', code: '+374' },
    { country: 'Australia', code: '+61' },
    { country: 'Austria', code: '+43' },
    { country: 'Azerbaijan', code: '+994' },
    { country: 'Bahamas', code: '+1-242' },
    { country: 'Bahrain', code: '+973' },
    { country: 'Bangladesh', code: '+880' },
    { country: 'Barbados', code: '+1-246' },
    { country: 'Belarus', code: '+375' },
    { country: 'Belgium', code: '+32' },
    { country: 'Belize', code: '+501' },
    { country: 'Benin', code: '+229' },
    { country: 'Bhutan', code: '+975' },
    { country: 'Bolivia', code: '+591' },
    { country: 'Bosnia and Herzegovina', code: '+387' },
    { country: 'Botswana', code: '+267' },
    { country: 'Brazil', code: '+55' },
    { country: 'Brunei Darussalam', code: '+673' },
    { country: 'Bulgaria', code: '+359' },
    { country: 'Burkina Faso', code: '+226' },
    { country: 'Burundi', code: '+257' },
    { country: 'Cabo Verde', code: '+238' },
    { country: 'Cambodia', code: '+855' },
    { country: 'Cameroon', code: '+237' },
    { country: 'Canada', code: '+1' },
    { country: 'Central African Republic', code: '+236' },
    { country: 'Chad', code: '+235' },
    { country: 'Chile', code: '+56' },
    { country: 'China', code: '+86' },
    { country: 'Colombia', code: '+57' },
    { country: 'Comoros', code: '+269' },
    { country: 'Congo (Congo-Brazzaville)', code: '+242' },
    { country: 'Congo (Democratic Republic of the)', code: '+243' },
    { country: 'Costa Rica', code: '+506' },
    { country: 'Croatia', code: '+385' },
    { country: 'Cuba', code: '+53' },
    { country: 'Cyprus', code: '+357' },
    { country: 'Czech Republic', code: '+420' },
    { country: 'Denmark', code: '+45' },
    { country: 'Djibouti', code: '+253' },
    { country: 'Dominica', code: '+1-767' },
    { country: 'Dominican Republic', code: '+1-809' },
    { country: 'Ecuador', code: '+593' },
    { country: 'Egypt', code: '+20' },
    { country: 'El Salvador', code: '+503' },
    { country: 'Equatorial Guinea', code: '+240' },
    { country: 'Eritrea', code: '+291' },
    { country: 'Estonia', code: '+372' },
    { country: 'Eswatini', code: '+268' },
    { country: 'Ethiopia', code: '+251' },
    { country: 'Fiji', code: '+679' },
    { country: 'Finland', code: '+358' },
    { country: 'France', code: '+33' },
    { country: 'Gabon', code: '+241' },
    { country: 'Gambia', code: '+220' },
    { country: 'Georgia', code: '+995' },
    { country: 'Germany', code: '+49' },
    { country: 'Ghana', code: '+233' },
    { country: 'Greece', code: '+30' },
    { country: 'Grenada', code: '+1-473' },
    { country: 'Guatemala', code: '+502' },
    { country: 'Guinea', code: '+224' },
    { country: 'Guinea-Bissau', code: '+245' },
    { country: 'Guyana', code: '+592' },
    { country: 'Haiti', code: '+509' },
    { country: 'Honduras', code: '+504' },
    { country: 'Hungary', code: '+36' },
    { country: 'Iceland', code: '+354' },
    { country: 'India', code: '+91' },
    { country: 'Indonesia', code: '+62' },
    { country: 'Iran', code: '+98' },
    { country: 'Iraq', code: '+964' },
    { country: 'Ireland', code: '+353' },
    { country: 'Israel', code: '+972' },
    { country: 'Italy', code: '+39' },
    { country: 'Jamaica', code: '+1-876' },
    { country: 'Japan', code: '+81' },
    { country: 'Jordan', code: '+962' },
    { country: 'Kazakhstan', code: '+7' },
    { country: 'Kenya', code: '+254' },
    { country: 'Kiribati', code: '+686' },
    { country: 'Korea (North)', code: '+850' },
    { country: 'Korea (South)', code: '+82' },
    { country: 'Kuwait', code: '+965' },
    { country: 'Kyrgyzstan', code: '+996' },
    { country: 'Laos', code: '+856' },
    { country: 'Latvia', code: '+371' },
    { country: 'Lebanon', code: '+961' },
    { country: 'Lesotho', code: '+266' },
    { country: 'Liberia', code: '+231' },
    { country: 'Libya', code: '+218' },
    { country: 'Liechtenstein', code: '+423' },
    { country: 'Lithuania', code: '+370' },
    { country: 'Luxembourg', code: '+352' },
    { country: 'Madagascar', code: '+261' },
    { country: 'Malawi', code: '+265' },
    { country: 'Malaysia', code: '+60' },
    { country: 'Maldives', code: '+960' },
    { country: 'Mali', code: '+223' },
    { country: 'Malta', code: '+356' },
    { country: 'Marshall Islands', code: '+692' },
    { country: 'Mauritania', code: '+222' },
    { country: 'Mauritius', code: '+230' },
    { country: 'Mexico', code: '+52' },
    { country: 'Micronesia', code: '+691' },
    { country: 'Moldova', code: '+373' },
    { country: 'Monaco', code: '+377' },
    { country: 'Mongolia', code: '+976' },
    { country: 'Montenegro', code: '+382' },
    { country: 'Morocco', code: '+212' },
    { country: 'Mozambique', code: '+258' },
    { country: 'Myanmar', code: '+95' },
    { country: 'Namibia', code: '+264' },
    { country: 'Nauru', code: '+674' },
    { country: 'Nepal', code: '+977' },
    { country: 'Netherlands', code: '+31' },
    { country: 'New Zealand', code: '+64' },
    { country: 'Nicaragua', code: '+505' },
    { country: 'Niger', code: '+227' },
    { country: 'Nigeria', code: '+234' },
    { country: 'North Macedonia', code: '+389' },
    { country: 'Norway', code: '+47' },
    { country: 'Oman', code: '+968' },
    { country: 'Pakistan', code: '+92' },
    { country: 'Palau', code: '+680' },
    { country: 'Panama', code: '+507' },
    { country: 'Papua New Guinea', code: '+675' },
    { country: 'Paraguay', code: '+595' },
    { country: 'Peru', code: '+51' },
    { country: 'Philippines', code: '+63' },
    { country: 'Poland', code: '+48' },
    { country: 'Portugal', code: '+351' },
    { country: 'Qatar', code: '+974' },
    { country: 'Romania', code: '+40' },
    { country: 'Russia', code: '+7' },
    { country: 'Rwanda', code: '+250' },
    { country: 'Saint Kitts and Nevis', code: '+1-869' },
    { country: 'Saint Lucia', code: '+1-758' },
    { country: 'Saint Vincent and the Grenadines', code: '+1-784' },
    { country: 'Samoa', code: '+685' },
    { country: 'San Marino', code: '+378' },
    { country: 'Sao Tome and Principe', code: '+239' },
    { country: 'Saudi Arabia', code: '+966' },
    { country: 'Senegal', code: '+221' },
    { country: 'Serbia', code: '+381' },
    { country: 'Seychelles', code: '+248' },
    { country: 'Sierra Leone', code: '+232' },
    { country: 'Singapore', code: '+65' },
    { country: 'Slovakia', code: '+421' },
    { country: 'Slovenia', code: '+386' },
    { country: 'Solomon Islands', code: '+677' },
    { country: 'Somalia', code: '+252' },
    { country: 'South Africa', code: '+27' },
    { country: 'South Sudan', code: '+211' },
    { country: 'Spain', code: '+34' },
    { country: 'Sri Lanka', code: '+94' },
    { country: 'Sudan', code: '+249' },
    { country: 'Suriname', code: '+597' },
    { country: 'Sweden', code: '+46' },
    { country: 'Switzerland', code: '+41' },
    { country: 'Syria', code: '+963' },
    { country: 'Taiwan', code: '+886' },
    { country: 'Tajikistan', code: '+992' },
    { country: 'Tanzania', code: '+255' },
    { country: 'Thailand', code: '+66' },
    { country: 'Timor-Leste', code: '+670' },
    { country: 'Togo', code: '+228' },
    { country: 'Tonga', code: '+676' },
    { country: 'Trinidad and Tobago', code: '+1-868' },
    { country: 'Tunisia', code: '+216' },
    { country: 'Turkey', code: '+90' },
    { country: 'Turkmenistan', code: '+993' },
    { country: 'Tuvalu', code: '+688' },
    { country: 'Uganda', code: '+256' },
    { country: 'Ukraine', code: '+380' },
    { country: 'United Arab Emirates', code: '+971' },
    { country: 'United Kingdom', code: '+44' },
    { country: 'United States', code: '+1' },
    { country: 'Uruguay', code: '+598' },
    { country: 'Uzbekistan', code: '+998' },
    { country: 'Vanuatu', code: '+678' },
    { country: 'Vatican City', code: '+379' },
    { country: 'Venezuela', code: '+58' },
    { country: 'Vietnam', code: '+84' },
    { country: 'Yemen', code: '+967' },
    { country: 'Zambia', code: '+260' },
    { country: 'Zimbabwe', code: '+263' },
  ];

  constructor(
    private fb: FormBuilder,
    private sharedDataService: SharedDataService,
    private datePipe: DatePipe,
    private travelService: TravelerService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    // this.http
    // .get<[]>(
    //   '../../../assets/DATA/contact.json'
    // )
    // .subscribe((data) => {
    //   this.options = data;
    // });

    this.passengerData = this.sharedDataService.getPassengerData();
    console.log('Retrieved Passenger Data:', this.passengerData);

    this.travelerFormGroup = this.fb.group({
      travelers: this.fb.array([]),
    });

    if (this.passengerData) {
      this.createFormsFromPassengerData(this.passengerData);
    }

    const today = new Date();
    const maxExpireDate = new Date(today);
    maxExpireDate.setMonth(today.getMonth() + 3);
    this.expiryDate = maxExpireDate;
  }

  get travelers(): FormArray {
    return this.travelerFormGroup.get('travelers') as FormArray;
  }

  getDateRangeForPassengerType(passengerType: string): {
    min: Date;
    max: Date;
  } {
    const today = new Date();
    switch (passengerType) {
      case 'ADT':
        return {
          min: new Date(
            today.getFullYear() - 120,
            today.getMonth(),
            today.getDate()
          ),
          max: new Date(
            today.getFullYear() - 12,
            today.getMonth(),
            today.getDate()
          ),
        };
      case 'CNN':
        return {
          min: new Date(
            today.getFullYear() - 11,
            today.getMonth(),
            today.getDate()
          ),
          max: new Date(
            today.getFullYear() - 2,
            today.getMonth(),
            today.getDate()
          ),
        };
      case 'INF':
        return {
          min: new Date(
            today.getFullYear() - 2,
            today.getMonth(),
            today.getDate()
          ),
          max: today,
        };
      default:
        return {
          min: new Date(
            today.getFullYear() - 120,
            today.getMonth(),
            today.getDate()
          ),
          max: new Date(
            today.getFullYear() - 12,
            today.getMonth(),
            today.getDate()
          ),
        };
    }
  }

  setDateRange(passengerType: string): void {
    const range = this.getDateRangeForPassengerType(passengerType);
    this.minDate = range.min;
    this.maxDate = range.max;
  }

  createFormsFromPassengerData(data: {
    adult: number;
    child: number;
    infant: number;
    student: number;
  }): void {
    this.addPassengers('ADT', data.adult);
    this.addPassengers('CNN', data.child);
    this.addPassengers('INF', data.infant);
    this.addPassengers('STU', data.student);
  }

  addPassengers(passengerTypeCode: string, count: number): void {
    for (let i = 0; i < count; i++) {
      this.addTraveler(passengerTypeCode);
    }
  }

  addTraveler(passengerTypeCode: string): void {
    const travelerForm = this.fb.group({
      passengerTypeCode: [
         passengerTypeCode,
        Validators.required,
      ],
      given: ['', [Validators.required, Validators.maxLength(20)]],
      surname: ['', [Validators.required, Validators.maxLength(20)]],
      gender: ['', Validators.required],
      birthDate: [null, Validators.required],
      prefix: ['', Validators.required],
      phoneNumber: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{10}$')],
      ],
      email: ['', [Validators.email]],
      docNumber: ['', Validators.required],
      docType: ['', Validators.required],
      expireDate: [null, Validators.required],
      minDate: [null as Date | null],
      maxDate: [null as Date | null],
      countryAccessCode: ['', Validators.required],
      issueCountry: ['', Validators.required]
    });
    const range = this.getDateRangeForPassengerType(passengerTypeCode);
    travelerForm.get('minDate')?.setValue(range.min);
    travelerForm.get('maxDate')?.setValue(range.max);

    this.travelers.push(travelerForm);
  }


  submitTravelers(): void {
    if (this.travelerFormGroup.valid) {
      console.log(
        'Submitted Travelers:',
        this.travelerFormGroup.value
      );

      this.travelersSubmitted.emit(this.travelerFormGroup.value);
    } else {
      console.error('Form is invalid.');
    }
  }

  selectOption(option: any, type: string): void {
    if (type === 'code') {
      this.code = option.code;
      this.travelers.controls.forEach((control) => {
        control.get('code')?.setValue(this.code);
      });
    } else if (type === 'country') {
      this.country = option.country;
      this.travelers.controls.forEach((control) => {
        control.get('country')?.setValue(this.country);
      });
    }
  }


  filterOptions(event: Event, type: string): void {
    const input = event.target as HTMLInputElement;

    if (input && input.value && type === 'code') {
      this.filteredCode = this.options.filter(
        (option: any) =>
          option.country.toLowerCase().includes(input.value.toLowerCase()) ||
          option.code.toLowerCase().includes(input.value.toLowerCase())
      );
    }
    else if (input && input.value && type === 'country') {
      this.filteredCountry = this.options.filter(
        (option: any) => option.country.toLowerCase().includes(input.value.toLowerCase()))
    }
  }




}
