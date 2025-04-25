import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { HttpClient } from '@angular/common/http';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-booking-confirm',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatAccordion, HttpClientModule,MatTabsModule,MatDividerModule],
  templateUrl: './booking-confirm.component.html',
  styleUrl: './booking-confirm.component.scss',
})
export class BookingConfirmComponent implements OnInit{
  bookingRef = '61K2S2';
  airlineRef = 'E9ZHFW';
  aircraftData: { aircraft_code: string; model: string; variant: string; make: string }[] = [];
  options: { name: string; code: string }[] = [];
  status = 'Confirmed';
  readonly dialog = inject(MatDialog);
  @Input() travelerResults: any;
  ResponseData: any[] = []; // Ensure it is always an array

  constructor(private http: HttpClient){}
  ngOnInit(): void {
  this.ResponseData = this.travelerResults;
  console.log("response", this.ResponseData);
    this.http.get<{ aircraft_code: string; model: string; variant: string; make: string }[]>(
      '../../../assets/DATA/aircraft.json'
      ).subscribe(
        (data) => {
          this.aircraftData = data;
          // You can perform additional operations if needed once data is loaded
        },
        (error) => {
          console.error('Error loading aircraft data:', error);
          // Optionally, you can provide a fallback if data cannot be loaded
          this.aircraftData = []; // Or some default data
        }
      );

      this.http
      .get<{ name: string; code: string }[]>(
        '../../../assets/DATA/airports.json'
      )
      .subscribe((data) => {
        this.options = data;
      });
  }


  getAircraftInfo(code: string): string {
    const aircraft = this.aircraftData.find((a: any) => a.aircraft_code === code);
    if (aircraft) {
      return `${aircraft.make} ${aircraft.variant}`;
    } else {
      return code; // In case of no match
    }
  }

  getAirportInfo(code: string): string {
    const aircraft = this.options.find((a: any) => a.code === code);
    if (aircraft) {
      return `${aircraft.name} - ${aircraft.code}`;
    } else {
      return code; // In case of no match
    }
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
