interface FlightCard {
  brandRef: string;
  combinabilityCode?: string; // optional for one-way
  from: string;
  to: string;
  outboundFlights: string[];
  returnFlights?: string[];   // optional for one-way
}


export function mapTravelportToCards(response: any): FlightCard[] {
  const offerings = response?.CatalogProductOfferingsResponse?.CatalogProductOfferings?.CatalogProductOffering || [];

  const outbound = offerings.filter((o: any) => o.sequence === 1);
  const inbound = offerings.filter((o: any) => o.sequence === 2);

  const cards: FlightCard[] = [];

  // Handle one-way fares
  if (!inbound.length) {
    outbound.forEach((out: any) => {
      const brandRef = out.Brand[0].BrandRef;
      out.ProductBrandOptions.forEach((opt: any) => {
        const combinabilityCode = opt.ProductBrandOffering[0].CombinabilityCode[0];
        const flightRefs = opt.flightRefs;

        cards.push({
          brandRef,
          combinabilityCode,
          from: out.Departure,
          to: out.Arrival,
          outboundFlights: flightRefs
        });
      });
    });
    return cards;
  }

  // Handle return fares
  outbound.forEach((out: any) => {
    const brandRef = out.Brand[0].BrandRef;
    out.ProductBrandOptions.forEach((outOpt: any) => {
      const outCode = outOpt.ProductBrandOffering[0].CombinabilityCode[0];

      inbound.forEach((inItem: any) => {
        if (inItem.Brand[0].BrandRef !== brandRef) return;

        inItem.ProductBrandOptions.forEach((inOpt: any) => {
          const inCode = inOpt.ProductBrandOffering[0].CombinabilityCode[0];

          if (outCode === inCode) {
            cards.push({
              brandRef,
              combinabilityCode: outCode,
              from: out.Departure,
              to: out.Arrival,
              outboundFlights: outOpt.flightRefs,
              returnFlights: inOpt.flightRefs
            });
          }
        });
      });
    });
  });

  return cards;
}


// this.apiService.getTravelportResponse().subscribe(response => {
//   this.flightCards = mapTravelportToCards(response);
// });
