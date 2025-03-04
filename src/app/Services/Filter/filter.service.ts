import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private allDepartureFlights: any[] = [];
  private allReturnFlights: any[] = [];

  private filteredDepartureFlightsSubject = new BehaviorSubject<any[]>([]);
  private filteredReturnFlightsSubject = new BehaviorSubject<any[]>([]);

  filteredDepartureFlights$ = this.filteredDepartureFlightsSubject.asObservable();
  filteredReturnFlights$ = this.filteredReturnFlightsSubject.asObservable();

  constructor() {}

  // Load initial flight data
  setFlights(departureFlights: any[], returnFlights: any[]) {
    this.allDepartureFlights = departureFlights;
    this.allReturnFlights = returnFlights;

    // Initialize filtered flights as full flights
    this.filteredDepartureFlightsSubject.next(departureFlights);
    this.filteredReturnFlightsSubject.next(returnFlights);
  }

  // Apply filters
  filterFlights(selectedCarriers: string[]) {
    const filteredDepartures = this.applyCarrierFilter(this.allDepartureFlights, selectedCarriers);
    const filteredReturns = this.applyCarrierFilter(this.allReturnFlights, selectedCarriers);

    this.filteredDepartureFlightsSubject.next(filteredDepartures);
    this.filteredReturnFlightsSubject.next(filteredReturns);
  }

  // Helper function to filter flights based on selected carriers
  private applyCarrierFilter(flights: any[], selectedCarriers: string[]): any[] {
    if (!selectedCarriers.length) {
      return flights; // No filter applied, return all flights
    }

    return flights.filter(flight =>
      flight?.ProductBrandOptions?.some((option: any) =>
        option?.flightRefs?.some((flightRef: any) =>
          selectedCarriers.includes(flightRef?.operatingCarrierName)
        )
      )
    );
  }
}
