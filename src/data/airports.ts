import type { AirportOption } from "@/types/fare";

/**
 * Minimal airport list (fast, no large JSON payload).
 * If you want the full global list later, we can swap this
 * for the `only-flight` exported dataset.
 */
export const airports: AirportOption[] = [
  { iata: "JFK", name: "John F. Kennedy International", city: "New York", country: "US" },
  { iata: "EWR", name: "Newark Liberty International", city: "Newark", country: "US" },
  { iata: "LGA", name: "LaGuardia", city: "New York", country: "US" },
  { iata: "LAX", name: "Los Angeles International", city: "Los Angeles", country: "US" },
  { iata: "SFO", name: "San Francisco International", city: "San Francisco", country: "US" },
  { iata: "ORD", name: "O'Hare International", city: "Chicago", country: "US" },
  { iata: "DFW", name: "Dallas/Fort Worth International", city: "Dallas", country: "US" },
  { iata: "IAH", name: "George Bush Intercontinental", city: "Houston", country: "US" },
  { iata: "MIA", name: "Miami International", city: "Miami", country: "US" },
  { iata: "ATL", name: "Hartsfield–Jackson Atlanta International", city: "Atlanta", country: "US" },
  { iata: "IAD", name: "Dulles International", city: "Washington", country: "US" },
  { iata: "DCA", name: "Ronald Reagan Washington National", city: "Washington", country: "US" },
  { iata: "SEA", name: "Seattle–Tacoma International", city: "Seattle", country: "US" },
  { iata: "BOS", name: "Logan International", city: "Boston", country: "US" },
  { iata: "YYZ", name: "Toronto Pearson International", city: "Toronto", country: "CA" },
  { iata: "YVR", name: "Vancouver International", city: "Vancouver", country: "CA" },
  { iata: "LHR", name: "Heathrow", city: "London", country: "UK" },
  { iata: "LGW", name: "Gatwick", city: "London", country: "UK" },
  { iata: "CDG", name: "Charles de Gaulle", city: "Paris", country: "FR" },
  { iata: "AMS", name: "Schiphol", city: "Amsterdam", country: "NL" },
  { iata: "FRA", name: "Frankfurt", city: "Frankfurt", country: "DE" },
  { iata: "MAD", name: "Adolfo Suárez Madrid–Barajas", city: "Madrid", country: "ES" },
  { iata: "BCN", name: "Barcelona–El Prat", city: "Barcelona", country: "ES" },
  { iata: "FCO", name: "Rome–Fiumicino", city: "Rome", country: "IT" },
  { iata: "NAP", name: "Naples International", city: "Naples", country: "IT" },
  { iata: "ATH", name: "Athens International", city: "Athens", country: "GR" },
  { iata: "ACC", name: "Kotoka International", city: "Accra", country: "GH" },
  { iata: "LOS", name: "Murtala Muhammed International", city: "Lagos", country: "NG" },
  { iata: "DEL", name: "Indira Gandhi International", city: "Delhi", country: "IN" },
  { iata: "BOM", name: "Chhatrapati Shivaji Maharaj International", city: "Mumbai", country: "IN" },
  { iata: "DXB", name: "Dubai International", city: "Dubai", country: "AE" },
  { iata: "DOH", name: "Hamad International", city: "Doha", country: "QA" },
  { iata: "IST", name: "Istanbul", city: "Istanbul", country: "TR" },
];

