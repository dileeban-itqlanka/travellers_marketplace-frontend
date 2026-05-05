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
import { UtilityServiceService } from '../../Services/Admin-Services/UtilityService/utility-service.service';
import { FormsModule } from '@angular/forms';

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
    FormsModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  cms: any[] = [];
  constructor(
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private adminService: UtilityServiceService
  ) {
  }

  ngOnInit(): void {
    this.authService.requestAccessToken().subscribe({
      next: (token) => {
        // Store token, navigate, or update UI
        //console.log('Access token received:', token);
      },
      error: (err) => {
        console.error('Error fetching access token:', err);
        // Handle error, show message, or retry
      }
    });


    this.adminService.fetchCMS().subscribe({
      next: (data) => {
        this.cms = data;
      },
      error: (err) => {
        console.error("Error fetching limits:", err);
      }
    });



    if (isPlatformBrowser(this.platformId)) {
      // Array of background images to match with typed words
      const backgroundImages = [
        'url(../../../assets/hero/slider-1.jpg)',
        'url(../../../assets/hero/slider-3.jpg)',
        'url(../../../assets/hero/slider-4.jpg)',
        'url(../../../assets/article8.png)',
        'url(../../../assets/hero/slider-3.jpg)',
        'url(../../../assets/hero/slider_2.jpg)',
        'url(../../../assets/hero/slider-5.jpg)',
      ];

      // Set the default background image
      const heroBg = document.getElementById('hero-bg');
      if (heroBg) {
        heroBg.style.backgroundImage = backgroundImages[0]; // Set the initial background
      }

      // Set up Typed.js options
      const options = {
        strings: [
          'Dubai.',
          'Jordan.',
          'South America.',
          'Sri Lanka.',
          'Jordan.',
          'Spain.',
          'Greece.',
        ],
        typeSpeed: 80,
        backSpeed: 80,
        backDelay: 4000,
        startDelay: 1000,
        loop: true,
        showCursor: true,
        onStringTyped: (arrayPos: any) => {
          // Update the background image on each new word
          if (heroBg) {
            heroBg.style.transition = 'background-image 1s ease-in-out'; // Add smooth transition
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

  showCmsInquiryDialog = false;
  selectedCmsContent: any = null;
  inquiryName = '';
  inquiryContact = '';

  openCmsInquiry(content: any) {
    this.selectedCmsContent = content;
    this.inquiryName = '';
    this.inquiryContact = '';
    this.showCmsInquiryDialog = true;
  }

  sendCmsInquiryToWhatsApp() {
    const phone = '94775527914';
    const message =
      `New Package Inquiry*\n\n` +
      `Name:* ${this.inquiryName}\n` +
      `Contact:* ${this.inquiryContact}\n\n` +
      `*Package Details*\n` +
      `Package: ${this.selectedCmsContent.title}\n` +
      `Description: ${this.selectedCmsContent.description}\n` +
      `Price: ${this.selectedCmsContent.price}\n\n` +
      `Sent via booking portal`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    this.showCmsInquiryDialog = false;
  }
}
