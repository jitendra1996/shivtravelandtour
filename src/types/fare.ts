export interface TripDetail {
  airline: string;
  airlineName?: string;
  flightNum: string;
  cabinClass: string;
  departureAirportCode: string;
  departureAirportName?: string;
  arrivalAirportCode: string;
  arrivalAirportName?: string;
  departureDate: string;
  arrivalDate: string;
  departureTime: string;
  arrivalTime: string;
  journeyDuration: string;
  layoverDuration: string | null;
}

export interface OutboundTripDetails {
  totalJourneyDuration: string;
  totalNumberOfStops: number;
  totalLayoverDuration: string;
}

export interface FareDetails {
  id: string;
  fareType: string;
  currency: string;
  totalAmount: number;
  platingCarrier?: string;
  platingCarrierName?: string;
  apiSource: string;
  apiCallSource: string;
  outboundTripDetails: OutboundTripDetails | null;
  inboundTripDetails: OutboundTripDetails | null;
  outboundTrip: TripDetail[];
  inboundTrip?: TripDetail[];
}

export interface AirportOption {
  iata: string;
  name: string;
  city: string;
  country: string;
}

