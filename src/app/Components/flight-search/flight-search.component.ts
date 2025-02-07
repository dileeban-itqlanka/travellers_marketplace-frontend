import {
  Component,
  Inject,
  PLATFORM_ID,
  OnInit,
  ElementRef,
  HostListener,
} from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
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
    MatCheckboxModule,
    MatAutocompleteModule,
    FormsModule,
  ],
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.scss',
})
export class FlightSearchComponent implements OnInit {
  @HostListener('document:click', ['$event'])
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
  loading: boolean = false;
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
  searchText = '';
  selectedDeparture: string | null = null; // Stores the name for display
  selectedDepartureCode: string | null = null; // Stores the code for actual usage
  selectedDestination: string | null = null; // Stores the name for display
  selectedDestinationCode: string | null = null; // Stores the code for actual usage

  options = [
    { name: 'Bandaranaike Intl Arpt, Colombo, Sri Lanka', code: 'CMB' },
    { name: 'Colombo, Sri Lanka - All Airports', code: 'CMB' },
    { name: 'Sri Lanka, Sri Lanka - All Airports', code: 'CMB' },
    { name: 'Dubai Intl Arpt, Dubai, UAE', code: 'DXB' },
    { name: 'Heathrow Intl Arpt, London, UK', code: 'LHR' },
    { name: 'John F. Kennedy Intl Arpt, New York, USA', code: 'JFK' },
    { name: 'Chhatrapati Shivaji Intl Arpt, Mumbai, India', code: 'BOM' },
    { name: 'Haneda Intl Arpt, Tokyo, Japan', code: 'HND' },
    { name: 'Sydney Kingsford Smith Arpt, Sydney, Australia', code: 'SYD' },
    { name: 'Frankfurt Intl Arpt, Frankfurt, Germany', code: 'FRA' },
    { name: 'Melbourne Intl Arpt, Melbourne, Australia', code: 'MEL' },
    { name: 'Los Angeles Intl Arpt, Los Angeles, USA', code: 'LAX' },
    { name: 'O\'Hare Intl Arpt, Chicago, USA', code: 'ORD' },
    { name: 'Malé Intl Arpt, Malé, Maldives', code: 'MLE' },
    { name: 'Hong Kong Intl Arpt, Hong Kong', code: 'HKG' },
    { name: 'Singapore Changi Arpt, Singapore', code: 'SIN' },
    { name: 'Beijing Capital Intl Arpt, Beijing, China', code: 'PEK' },
    { name: 'Incheon Intl Arpt, Seoul, South Korea', code: 'ICN' },
    { name: 'Toronto Pearson Intl Arpt, Toronto, Canada', code: 'YYZ' },
    { name: 'Amsterdam Schiphol Arpt, Amsterdam, Netherlands', code: 'AMS' },
    { name: 'Paris Charles de Gaulle Arpt, Paris, France', code: 'CDG' },
    { name: 'Madrid Barajas Intl Arpt, Madrid, Spain', code: 'MAD' },
    { name: 'Soekarno-Hatta Intl Arpt, Jakarta, Indonesia', code: 'CGK' },
    { name: 'Doha Hamad Intl Arpt, Doha, Qatar', code: 'DOH' },
    { name: 'Zurich Intl Arpt, Zurich, Switzerland', code: 'ZRH' },
    { name: 'Kuala Lumpur Intl Arpt, Kuala Lumpur, Malaysia', code: 'KUL' },
    { name: 'Rome Fiumicino Intl Arpt, Rome, Italy', code: 'FCO' },
    { name: 'Cairo Intl Arpt, Cairo, Egypt', code: 'CAI' },
    { name: 'São Paulo-Guarulhos Intl Arpt, São Paulo, Brazil', code: 'GRU' },
    { name: 'Mexico City Intl Arpt, Mexico City, Mexico', code: 'MEX' },
    { name: 'Mumbai Chhatrapati Shivaji Intl Arpt, Mumbai, India', code: 'BOM' },
    { name: 'Bangkok Suvarnabhumi Arpt, Bangkok, Thailand', code: 'BKK' },
    { name: 'Istanbul Airport, Istanbul, Turkey', code: 'IST' },
    { name: 'Moscow Sheremetyevo Intl Arpt, Moscow, Russia', code: 'SVO' },
    { name: 'Dubai World Central, Dubai, UAE', code: 'DWC' },
    { name: 'San Francisco Intl Arpt, San Francisco, USA', code: 'SFO' },
    { name: 'Seoul Gimpo Intl Arpt, Seoul, South Korea', code: 'GMP' },
    { name: 'Jeddah King Abdulaziz Intl Arpt, Jeddah, Saudi Arabia', code: 'JED' },
    { name: 'Dubai Al Maktoum Intl Arpt, Dubai, UAE', code: 'DWC' },
    { name: 'Jakarta Halim Perdanakusuma Intl Arpt, Jakarta, Indonesia', code: 'HLP' },
    { name: 'Nairobi Jomo Kenyatta Intl Arpt, Nairobi, Kenya', code: 'NBO' },
    { name: 'Cape Town Intl Arpt, Cape Town, South Africa', code: 'CPT' },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    { name: 'Buenos Aires Ministro Pistarini Intl Arpt, Buenos Aires, Argentina', code: 'EZE' },
    { name: 'São Paulo Congonhas Arpt, São Paulo, Brazil', code: 'CGH' },
    { name: 'Kigali Intl Arpt, Kigali, Rwanda', code: 'KGL' },
    { name: 'Lima Jorge Chávez Intl Arpt, Lima, Peru', code: 'LIM' },
    { name: 'Cairo Intl Arpt, Cairo, Egypt', code: 'CAI' },
    { name: 'King Khalid Intl Arpt, Riyadh, Saudi Arabia', code: 'RUH' },
    { name: 'Sharjah Intl Arpt, Sharjah, UAE', code: 'SHJ' },
    { name: 'Munich Intl Arpt, Munich, Germany', code: 'MUC' },
    { name: 'Tegel Intl Arpt, Berlin, Germany', code: 'TXL' },
    { name: 'Los Angeles Long Beach Arpt, Los Angeles, USA', code: 'LGB' },
    { name: 'Chengdu Shuangliu Intl Arpt, Chengdu, China', code: 'CTU' },
    { name: 'Wuhan Tianhe Intl Arpt, Wuhan, China', code: 'WUH' },
    { name: 'Delhi Indira Gandhi Intl Arpt, Delhi, India', code: 'DEL' },
    { name: 'Dusseldorf Intl Arpt, Dusseldorf, Germany', code: 'DUS' },
    { name: 'Vienna Intl Arpt, Vienna, Austria', code: 'VIE' },
    { name: 'Copenhagen Kastrup Intl Arpt, Copenhagen, Denmark', code: 'CPH' },
    { name: 'Bangladesh Shahjalal Intl Arpt, Dhaka, Bangladesh', code: 'DAC' },
    { name: 'Porto Alegre Salgado Filho Intl Arpt, Porto Alegre, Brazil', code: 'POA' },
    { name: 'São Paulo Viracopos Intl Arpt, São Paulo, Brazil', code: 'VCP' },
    { name: 'Geneva Intl Arpt, Geneva, Switzerland', code: 'GVA' },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    { name: 'Athens Eleftherios Venizelos Intl Arpt, Athens, Greece', code: 'ATH' },
    { name: 'Bangkok Don Mueang Intl Arpt, Bangkok, Thailand', code: 'DMK' },
    { name: 'Gatwick Intl Arpt, London, UK', code: 'LGW' },
    { name: 'Bucharest Henri Coandă Intl Arpt, Bucharest, Romania', code: 'OTP' },
    { name: 'Warsaw Chopin Intl Arpt, Warsaw, Poland', code: 'WAW' },
    { name: 'Helsinki-Vantaa Intl Arpt, Helsinki, Finland', code: 'HEL' },
    { name: 'Lisbon Humberto Delgado Intl Arpt, Lisbon, Portugal', code: 'LIS' },
    { name: 'Abu Dhabi Intl Arpt, Abu Dhabi, UAE', code: 'AUH' },
    { name: 'Seoul Incheon Intl Arpt, Seoul, South Korea', code: 'ICN' },
    { name: 'Manila Ninoy Aquino Intl Arpt, Manila, Philippines', code: 'MNL' },
    { name: 'Santiago Arturo Merino Benitez Intl Arpt, Santiago, Chile', code: 'SCL' },
    { name: 'JFK International Arpt, New York, USA', code: 'JFK' },
    { name: 'Chicago Midway Intl Arpt, Chicago, USA', code: 'MDW' },
    { name: 'Newark Liberty Intl Arpt, Newark, USA', code: 'EWR' },
    { name: 'Madrid Adolfo Suárez Barajas Intl Arpt, Madrid, Spain', code: 'MAD' },
    { name: 'Vienna Schwechat Intl Arpt, Vienna, Austria', code: 'VIE' },
    { name: 'Kigali International Arpt, Kigali, Rwanda', code: 'KGL' },
    { name: 'Los Angeles Ontario Intl Arpt, Ontario, USA', code: 'ONT' },
    { name: 'Stockholm Arlanda Intl Arpt, Stockholm, Sweden', code: 'ARN' },
    { name: 'Tokyo Narita Intl Arpt, Tokyo, Japan', code: 'NRT' },
    { name: 'Singapore Changi Arpt, Singapore', code: 'SIN' },
    { name: 'San Salvador Intl Arpt, San Salvador, El Salvador', code: 'SAL' },
    { name: 'Medellín José María Córdova Intl Arpt, Medellín, Colombia', code: 'MDE' },
    { name: 'Johannesburg OR Tambo Intl Arpt, Johannesburg, South Africa', code: 'JNB' },
    { name: 'Kingston Norman Manley Intl Arpt, Kingston, Jamaica', code: 'KIN' },
    { name: 'Accra Kotoka Intl Arpt, Accra, Ghana', code: 'ACC' },
    { name: 'Caracas Simón Bolívar Intl Arpt, Caracas, Venezuela', code: 'CCS' },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    { name: 'New Delhi Indira Gandhi Intl Arpt, New Delhi, India', code: 'DEL' },
    { name: 'Athens Eleftherios Venizelos Intl Arpt, Athens, Greece', code: 'ATH' },
    { name: 'Berlin Brandenburg Arpt, Berlin, Germany', code: 'BER' },
    { name: 'Nairobi Jomo Kenyatta Intl Arpt, Nairobi, Kenya', code: 'NBO' },
    { name: 'Amman Queen Alia Intl Arpt, Amman, Jordan', code: 'AMM' },
    { name: 'Antalya Intl Arpt, Antalya, Turkey', code: 'AYT' },
    { name: 'Cape Town Intl Arpt, Cape Town, South Africa', code: 'CPT' }
];

  filteredOptions: { name: string; code: string }[] = [...this.options];
  selectedOption: string | null = null;
  showDropdown: boolean = false;

  constructor(
    private flightService: FlightService,
    private utilityService: UtilityService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder,
    private shared: SharedDataService,
    private elementRef: ElementRef
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.fetch();
    this.minDate = new Date();

    this.oneWayForm.valueChanges.subscribe((values) => {
      if (values) {
        const { onewaydeparture, onewaydestination } = values || {};
        this.departureMatchesDestination =
          onewaydeparture && onewaydestination
            ? onewaydeparture === onewaydestination
            : false;
      }
    });

    this.returnForm.valueChanges.subscribe((values) => {
      if (values) {
        const { returndeparture, returndestination } = values || {};
        this.departureMatchesReturnDestination =
          returndeparture && returndestination
            ? returndeparture === returndestination
            : false;
      }
    });
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event): void {
    if (
      this.isDropdownOpen &&
      !this.elementRef.nativeElement.contains(event.target)
    ) {
      this.isDropdownOpen = false;
    }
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
    console.log(this.oneWayForm.value);

    const departure = this.selectedDeparture;
    const destination = this.selectedDestination;

    if (this.oneWayForm.valid) {
      console.log(this.oneWayForm.value);
      this.loading = true; // Start loading

      // Format data
      const formattedData = {
        ...this.oneWayForm.value,
        departureDate: this.formatDate(this.oneWayForm.value.onewaydepartureDate),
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

      // Call flight service to book flight
      this.flightService.bookOneWayFlight(formattedData).subscribe(
        (results) => {
          this.loading = false;

        this.flightService.setFlightData({
          results: results,
          formattedData: formattedData
        });

        // Navigate only if the user is NOT already on the results page
        if (this.router.url !== '/result') {
          this.router.navigate(['/result'], {
            state: { data: results, formattedData: formattedData },
            replaceUrl: true,
          });
        }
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
        this.returnForm
          .get('returndestination')
          ?.setErrors({ sameAsDeparture: true });
        return; // Prevent submission
      }

      this.shared.setPassengerData(formattedData.passengers);
      this.flightService.bookReturnFlight(formattedData).subscribe(
        (results) => {
          this.loading = false; // Stop loading

          this.flightService.setFlightData({
            results: results,
            formattedData: formattedData
          });

          // Navigate only if the user is NOT already on the results page
          if (this.router.url !== '/result') {
            this.router.navigate(['/result'], {
              state: { data: results, formattedData: formattedData },
              replaceUrl: true,
            });
          }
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

  increment(type: string, form: FormGroup): void {
    const control = form.get(['passengers', type]);
    const adultControl = form.get(['passengers', 'adult']);

    if (control) {
      if (type === 'infant' && (adultControl?.value || 0) === 0) {
        this.warningMessage =
          'An infant must be accompanied by at least one adult.';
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
      if (
        type === 'adult' &&
        control.value === 1 &&
        (infantControl?.value || 0) > 0
      ) {
        this.warningMessage =
          'You cannot remove the last adult when there are infants.';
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

  toggleDropdownn(show: boolean) {
    this.showDropdown = show;
  }

  filterOptions(event: Event): void {
    const input = event.target as HTMLInputElement; // Cast to HTMLInputElement
    if (input && input.value) {
      // Perform the filtering logic here
      this.filteredOptions = this.options.filter(
        (option) =>
          option.name.toLowerCase().includes(input.value.toLowerCase()) ||
          option.code.toLowerCase().includes(input.value.toLowerCase())
      );
    }
  }

  selectOption(option: any, type: string): void {
    if (type === 'departure') {
      this.selectedDeparture = option.name; // Set the name to display
      this.selectedDepartureCode = option.code; // Set the code for backend usage
    } else if (type === 'destination') {
      this.selectedDestination = option.name; // Set the name to display
      this.selectedDestinationCode = option.code; // Set the code for backend usage
    }
  }
}
