import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import Typed from 'typed.js';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultPageComponent } from '../result-page/result-page.component';
import { RouterModule } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../Services/Auth/auth.service';
import { FlightService } from '../../Services/Flight/flight.service';
import { StorageService } from '../../Services/StorageService';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatSelectModule,
    CommonModule,
    FlightSearchComponent,
    ResultPageComponent,
    RouterModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  articlePosts: any[] = [];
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

  constructor(
    private storageService: StorageService,
    private authService: AuthService,
    private flightService: FlightService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.authService.getTokenAndStore().subscribe(
      (success) => {
        console.log('success', success);
      },
      (error) => {
        console.log('Authentication failed');
      }
    );

    this.http.get<any[]>('assets/articles.json').subscribe((data) => {
      this.articlePosts = data;
    });

    if (isPlatformBrowser(this.platformId)) {
      const slides = document.querySelectorAll(
        '.slides img'
      ) as NodeListOf<HTMLImageElement>;
      let activeIndex = 0;

      // Define the Typed.js options
      const options = {
        strings: [
          'San Francisco.',
          'Paris.',
          'New Zealand.',
          'Maui.',
          'London.',
        ],
        typeSpeed: 80,
        backSpeed: 80,
        backDelay: 4000,
        startDelay: 1000,
        loop: true,
        showCursor: true,
        onStringTyped: (arrayPos: number) => {
          activeIndex = arrayPos;
          this.updateSlides(slides, activeIndex);
        },
      };

      // Initialize Typed.js
      new Typed('.typed-words', options);
    }

    this.initializeForms();
  }

  updateSlides(slides: NodeListOf<HTMLImageElement>, activeIndex: number) {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === activeIndex);
    });
  }

  initializeForms() {
    this.oneWayForm = this.fb.group({
      departure: ['', Validators.required],
      destination: ['', Validators.required],
      departureDate: ['', Validators.required],
      flexibility: [0],
      directFlights: [false],
      passengers: this.fb.group({
        adult: [1],
        child: [0],
        infant: [0],
      }),
      selectedClass: ['Economy', Validators.required],
    });

    this.returnForm = this.fb.group({
      departure: ['', Validators.required],
      destination: ['', Validators.required],
      departureDate: ['', Validators.required],
      returnDate: ['', Validators.required],
      flexibility: [0],
      directFlights: [false],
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
        departureDate: this.formatDate(this.oneWayForm.value.departureDate),
        passengers: {
          adult: this.oneWayForm.get(['passengers', 'adult'])?.value || 1,
          child: this.oneWayForm.get(['passengers', 'child'])?.value || 0,
          infant: this.oneWayForm.get(['passengers', 'infant'])?.value || 0,
        },
      };
      this.flightService.searchFlights(formattedData).subscribe(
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
        departureDate: this.formatDate(this.returnForm.value.departureDate),
        returnDate: this.formatDate(this.returnForm.value.returnDate),
      };

      this.flightService.searchFlights(formattedData).subscribe(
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
