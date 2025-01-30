import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import Typed from 'typed.js';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultPageComponent } from '../result-page/result-page.component';
import { RouterModule } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../Services/Auth/auth.service';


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
  constructor(
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngOnInit(): void {
    this.authService.requestAccessToken().subscribe(
      (success) => {
        console.log('success', success);
      },
      (error) => {
        console.log('Authentication failed');
      }
    );


    if (isPlatformBrowser(this.platformId)) {
      // Array of background images to match with typed words
      const backgroundImages = [
        'url(../../../assets/hero/dubai.jpg)',
        'url(../../../assets/hero/slider-5.jpg)',
        'url(../../../assets/hero/hero-slider-1.jpg)',
        'url(../../../assets/hero/maldives.jpg)',
        'url(../../../assets/hero/Sigiriya.jpg)',
        'url(../../../assets/hero/slider_2.jpg)',
        'url(../../../assets/hero/turkey.jpg)'
      ];

  // Set up Typed.js options
  const options = {
    strings: [
      'Dubai.',
      'Greece.',
      'San Francisco.',
      'Maldives.',
      'Sigiriya.',
      'Spain.',
      'Turkey.'
    ],
    typeSpeed: 80,
    backSpeed: 80,
    backDelay: 4000,
    startDelay: 1000,
    loop: true,
    showCursor: true,
    onStringTyped: (arrayPos: any) => {
      // Update the background image on each new word
      const heroBg = document.getElementById('hero-bg');
      if (heroBg) {
        heroBg.style.backgroundImage = backgroundImages[arrayPos];
      }
    },
  };


      // Initialize Typed.js
      new Typed('.typed-words', options);
    }

  }

  updateSlides(slides: NodeListOf<HTMLImageElement>, activeIndex: number) {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === activeIndex);
    });
  }

}
