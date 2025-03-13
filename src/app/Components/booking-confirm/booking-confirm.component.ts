import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-booking-confirm',
  standalone: true,
  imports: [CommonModule, HttpClientModule,MatTabsModule],
  templateUrl: './booking-confirm.component.html',
  styleUrl: './booking-confirm.component.scss',
})
export class BookingConfirmComponent {
  bookingRef = '61K2S2';
  airlineRef = 'E9ZHFW';
  status = 'Confirmed';

  flights = [
    {
      sequence: 1,
      carrier: 'QR',
      number: '2408',
      duration: '3h 7m',
      departure: { location: 'DEN', date: '2024-01-14', time: '17:50' },
      arrival: { location: 'IAD', date: '2024-01-14', time: '22:57' },
    },
    {
      sequence: 2,
      carrier: 'UL',
      number: '1940',
      duration: '2h 3m',
      departure: { location: 'IAD', date: '2024-01-15', time: '12:35' },
      arrival: { location: 'ATL', date: '2024-01-15', time: '14:38' },
    },
  ];

  traveler = {
    name: 'TESTFIRST TESTLAST',
    birthDate: '1986-11-11',
    gender: 'Male',
    phone: '+1 212456121',
    email: 'TravelerOne@gmail.com',
  };

  price = {
    currency: 'AUD',
    baseFare: 387,
    taxes: 76.3,
    total: 463.3,
  };

  travelDocument =
     {
      docNumber: 'A123123',
      docType: 'Passport',
      expireDate: '2033-12-14',
      issueCountry: 'US',
      birthDate: '1986-11-11',
      Gender: 'Male',
      PersonName: {
        Given: 'TESTFIRST',
        Surname: 'TESTLAST',
      },
    }
getAirlineLogoUrl(iataCode: string): string {
    if (iataCode === '8D') {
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
}
