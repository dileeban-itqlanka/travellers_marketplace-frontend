
  // updateFilters(selectedCarriers: string[]) {
  //   if (!this.allFlights.length) {
  //     console.warn('No flights available for filtering.');
  //     return;
  //   }

  //       // Filter based on selected carriers
  //       const filteredFlights = this.allFlights.filter((offering: any) =>
  //         offering?.ProductBrandOptions?.some((option: any) =>
  //           (option?.flightRefs || []).some((flight: any) =>
  //             selectedCarriers.includes(
  //               flight?.operatingCarrierName || flight?.carrier
  //             )
  //           )
  //         )
  //       );

  //       console.log("flights 1", filteredFlights)


  //   // Clear the current results
  //   this.sequenceOneOfferings = [];
  //   this.sequenceTwoOfferings = [];
  //   console.log("seq1", this.sequenceOneOfferings)
  //   console.log("seq2", this.sequenceTwoOfferings)


  //   if (selectedCarriers.length === 0) {
  //     // If no carriers selected, reset the offerings
  //     this.sequenceOneOfferings = [...filteredFlights.filter(
  //       (flight) => flight.sequence === 1
  //     )];
  //     this.sequenceTwoOfferings = [...filteredFlights.filter(
  //       (flight) => flight.sequence === 2
  //     )];
  //     this.cdr.detectChanges();
  //     this.cdr.markForCheck();
  //     return;
  //   }


  //   // Update the sequences
  //   this.sequenceOneOfferings = filteredFlights.filter(
  //     (flight) => flight.sequence === 1,
  //   );
  //   console.log("seq1 2", this.sequenceOneOfferings)
  //   this.sequenceTwoOfferings = filteredFlights.filter(
  //     (flight) => flight.sequence === 2
  //   );
  //   console.log("seq2 3", this.sequenceTwoOfferings)

  //   console.log('Filtered Departure Flights:', this.sequenceOneOfferings);
  //   console.log('Filtered Return Flights:', this.sequenceTwoOfferings);

  //   // Ensure change detection is triggered for updates
  //   this.cdr.markForCheck();
  //   this.cdr.detectChanges();
  //   return;
  // }
