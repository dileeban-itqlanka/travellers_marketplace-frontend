import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {

  private passengerData: any = null;
  private storageKey = 'passengerData';

  // Setter to store data
  setPassengerData(data: any): void {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
    // this.passengerData = data;
  }

  // Getter to retrieve data
  // getPassengerData(): any {
  //   return this.passengerData;
  // }
  getPassengerData() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : {
      adult: 1,
      child: 0,
      infant: 0,
      student: 0
    };
    // Return existing passenger data or default data if not set
    // return this.passengerData || {
    //   adult: 1,
    //   child: 0,
    //   infant: 0,
    //   student: 0
    // };
  }

  // Clear stored data (optional)
  clearPassengerData(): void {
    localStorage.removeItem(this.storageKey);
  }
}


