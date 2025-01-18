import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {

  private passengerData: any = null;

  // Setter to store data
  setPassengerData(data: any): void {
    this.passengerData = data;
  }

  // Getter to retrieve data
  getPassengerData(): any {
    return this.passengerData;
  }

  // Clear stored data (optional)
  clearPassengerData(): void {
    this.passengerData = null;
  }
}
