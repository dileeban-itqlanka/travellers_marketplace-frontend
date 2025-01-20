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
  // getPassengerData(): any {
  //   return this.passengerData;
  // }
  getPassengerData() {
    // Return existing passenger data or default data if not set
    return this.passengerData || {
      adult: 2,
      child: 1,
      infant: 0,
      student: 0
    };
  }

  // Clear stored data (optional)
  clearPassengerData(): void {
    this.passengerData = null;
  }
}
