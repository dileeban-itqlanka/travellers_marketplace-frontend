interface FareCard {
  brandRef: string;
  totalPrice: number;
  currency: string;
  flightRefs: string[];
  baseFare: number;
  taxes: number;
  combinabilityCode: string;
  bestCombinableTotal?: number; // optional for round trips
}


