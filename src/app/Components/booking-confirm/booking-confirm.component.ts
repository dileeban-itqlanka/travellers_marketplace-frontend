import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { HttpClient } from '@angular/common/http';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { WorkbenchService } from '../../Services/Workbench/workbench.service';
import { MatButtonModule } from '@angular/material/button';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-booking-confirm',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatAccordion, HttpClientModule,MatTabsModule,MatDividerModule,MatButtonModule],
  templateUrl: './booking-confirm.component.html',
  styleUrl: './booking-confirm.component.scss',
})
export class BookingConfirmComponent implements OnInit{
  @Output() paymentmade = new EventEmitter<any>();
  bookingRef = '61K2S2';
  airlineRef = 'E9ZHFW';
  reservationIdDevKit: any ='';
  aircraftData: { aircraft_code: string; model: string; variant: string; make: string }[] = [];
  options: { name: string; code: string }[] = [];
  status = 'Confirmed';
  readonly dialog = inject(MatDialog);
  @Input() travelerResults: any;
  @Input() iata: boolean = false;
  ResponseData: any[] = []; // Ensure it is always an array

  constructor(private http: HttpClient, private ticketService:WorkbenchService){}
  ngOnInit(): void {
  this.ResponseData = this.travelerResults;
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

  issueTicket(pnr: any) {
    this.ticketService.StartPNRSession(pnr).subscribe({
      next: (data: any) => {
        if (data?.fop) {
          this.reservationIdDevKit = data.identifier;

          const body = {
            identifier: data.identifier,
            paymentIdentifier: 'PAY12345', // Replace with real logic
            formOfPaymentIdentifier: data.fop,
            offerIdentifier: 'OFF45678', // Replace with real offer
            amount: '100.00' // Replace with actual amount
          };

          // Open demo payment gateway if FOP response exists
          // window.open('https://sandbox.payhere.lk/pay/o2d63036', '_blank');
          this.paymentmade.emit(body);
        } else {
          console.error('FOP not found in response');
        }
      },
      error: (err) => {
        console.error('Failed to start session and FOP:', err);
        alert('Something went wrong while processing the ticket.');
      }
    });
  }
}
