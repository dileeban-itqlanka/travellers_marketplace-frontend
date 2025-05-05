import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { HttpClient } from '@angular/common/http';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { WorkbenchService } from '../../Services/Workbench/workbench.service';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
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
  reservationIdDevKit: any ='';
  aircraftData: { aircraft_code: string; model: string; variant: string; make: string }[] = [];
  options: { name: string; code: string }[] = [];
  readonly dialog = inject(MatDialog);
  @Input() travelerResults: any;
  @Input() iata: boolean = false;
  ResponseData: any[] = []; // Ensure it is always an array

  constructor(private http: HttpClient, private ticketService:WorkbenchService,private router: Router){}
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

  goHome() {
    this.router.navigate(['/']);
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
            authority: data.commit.ReservationResponse.Reservation.Identifier.authority,
            identifier: data.commit.ReservationResponse.Reservation.Identifier.value,
            code: data.commit.ReservationResponse.Reservation.Offer[0].Price.CurrencyCode.value,
            amount: data.commit.ReservationResponse.Reservation.Offer[0].Price.TotalPrice,
            paymentIdentifier: 'A0656EFF-FAF4-456F-B061-0161008D6A5E',
            formOfPaymentIdentifier: data.commit.ReservationResponse.Reservation.Offer[0].Identifier.value,
            offerIdentifier: data.commit.ReservationResponse.Reservation.Offer[0].id,
          };

          // this.payNow();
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

  // payNow() {
  //   const paymentData = {
  //     merchant_id: 'YourMerchantID',
  //     return_url: 'https://yourdomain.com/payment-success',
  //     cancel_url: 'https://yourdomain.com/payment-cancel',
  //     notify_url: 'https://yourdomain.com/api/payhere/notify',
  //     order_id: 'ORDER123',
  //     items: 'My Item',
  //     amount: '1000.00',
  //     currency: 'LKR',
  //     first_name: 'John',
  //     last_name: 'Doe',
  //     email: 'john@example.com',
  //     phone: '0771234567',
  //     address: '123, Main Street',
  //     city: 'Colombo',
  //     country: 'Sri Lanka'
  //   };

  //   this.http.post('payhere/generate-hash', paymentData).subscribe((res: any) => {
  //     // paymentData['hash'] = res.hash;
  //     // paymentData['sandbox'] = true;

  //     (window as any).payhere.onCompleted = (orderId: any) => {
  //       console.log("Payment completed. OrderID:" + orderId);
  //       // Fetch status from DB or show a loading screen until notify_url updates DB
  //     };

  //     (window as any).payhere.onDismissed = () => {
  //       console.log("Payment dismissed");
  //     };

  //     (window as any).payhere.onError = (error: any) => {
  //       console.log("Error:" + error);
  //     };

  //     (window as any).payhere.startPayment(paymentData);
  //   });
  // }

}
