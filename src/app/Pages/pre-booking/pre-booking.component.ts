import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pre-booking',
  standalone: true,
  imports: [],
  templateUrl: './pre-booking.component.html',
  styleUrl: './pre-booking.component.scss'
})
export class PreBookingComponent implements OnInit {
  priceResponse: any;

  ngOnInit(): void {
    this.priceResponse = history.state.data;
    console.log("price response", this.priceResponse)
  }
}
