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
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../Services/Auth/auth.service';
import { FlightService } from '../../Services/Flight/flight.service';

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

  constructor(
    private authService: AuthService,
    private flightService: FlightService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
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
    this.oneWayForm = this.fb.group({
      departure: [''],
      destination: [''],
      departureDate: [''],
      flexibility: [0],
      directFlights: [false],
    });

    this.returnForm = this.fb.group({
      departure: [''],
      destination: [''],
      departureDate: [''],
      returnDate: [''],
      flexibility: [''],
      directFlights: [false],
    });

    this.authService.getTokenAndStore().subscribe(
      (success) => {
        // Token is stored, now make another request to fetch data
        this.fetchBookings();
      },
      (error) => {
        console.log('Authentication failed');
      }
    );
  }

  updateSlides(slides: NodeListOf<HTMLImageElement>, activeIndex: number) {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === activeIndex);
    });
  }

  onSubmitOneWay(): void {
    if (this.oneWayForm.valid) {
      console.log('formdata', this.oneWayForm.value);
      const formattedData = {
        ...this.oneWayForm.value,
        departureDate: this.formatDate(this.oneWayForm.value.departureDate),
      };
      this.flightService.searchFlights(formattedData).subscribe(
        (results) => {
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

  onSubmitReturn() {
    const queryParams = this.returnForm.value;
    const queryString = new URLSearchParams(queryParams).toString();
    window.open(`/result?${queryString}`, '_blank');
  }

  fetchBookings() {
    // this.authService.getBookings().subscribe(
    //   bookings => {
    //     console.log(bookings);
    //   },
    //   error => {
    //     console.log('Error fetching bookings');
    //   }
    // );
    console.log('tokenn');
  }

  get totalTravellers(): number {
    return (
      this.passengers.adult + this.passengers.child + this.passengers.infant
    );
  }

  increment(type: 'adult' | 'child' | 'infant'): void {
    this.passengers[type]++;
  }

  decrement(type: 'adult' | 'child' | 'infant'): void {
    if (this.passengers[type] > 0) {
      this.passengers[type]--;
    }
  }

  selectClass(cabinClass: string): void {
    this.selectedClass = cabinClass;
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
}
