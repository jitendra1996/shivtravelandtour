export const siteConfig = {
  brandName: "Shiv Travel And Tour",
  legalName: "Shiv Travel And Tour",
  domain: "shivtravelandtour.com",
  siteUrl: "https://www.shivtravelandtour.com",
  apiCallSource: "SHIV_TRAVEL_WEB",
  storagePrefix: "shiv",
  phoneTel: "+16462702889",
  phoneDisplay: "1-646-270-2889",
  phoneLabel: "Call Toll Free",
  email: "shivtravel766@gmail.com",
  address: {
    line: "766 Humboldt St, Secaucus, NJ, 07094",
    street: "766 Humboldt St",
    city: "Secaucus",
    state: "NJ",
    zip: "07094",
    mapEmbedUrl:
      "https://www.google.com/maps?q=766%20Humboldt%20St%20Secaucus%20NJ%2007094&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=766+Humboldt+St,+Secaucus,+NJ+07094",
  },
  couponCode: "Save-9812",
  promoBanner: "$50 Discount Fares",
  maxTravelers: 9,
} as const;

export const headerNav = [
  { href: "/", label: "Home" },
  { href: "/flights", label: "Flights" },
  { href: "/last-minute-flights", label: "Last Minutes Flights" },
  { href: "/business-class-flights", label: "Business Class Flights" },
  { href: "/first-class-flights", label: "First Class Flights" },
  { href: "/flights-change", label: "Flights Change" },
] as const;

export const footerQuickLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy & Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
] as const;

export const valueProps = [
  { key: "smart-price", title: "Smart Price" },
  { key: "easy-booking", title: "Easy Booking" },
  { key: "customer-service", title: "24*7 Customer Service" },
  { key: "handpicked", title: "Handpicked Ticket" },
] as const;

export const sidebarPromos = [
  {
    title: "Top Flight Deals for this Week!",
    priceFrom: 428,
    description: "We have Discounts on flight deals to worldwide destinations.",
  },
  {
    title: "Domestics Flight Deals",
    priceFrom: 98,
    description: "We have domestics flights deals for all destination in USA",
  },
  {
    title: "International Flight Deals",
    priceFrom: 611,
    description:
      "We have International flights deals for all destination in World",
  },
] as const;

export const flightDeals = [
  {
    dates: "Jan 1st - Feb 3rd",
    origin: { iata: "MAD", city: "Madrid" },
    destination: { iata: "SVQ", city: "Sevilla" },
    price: 849.22,
  },
  {
    dates: "Jan 5th - Mar 10th",
    origin: { iata: "VLC", city: "Valencia" },
    destination: { iata: "SVQ", city: "Sevilla" },
    price: 761.01,
  },
  {
    dates: "Apr 11th - June 25th",
    origin: { iata: "ZRH", city: "Zurich" },
    destination: { iata: "LON", city: "London" },
    price: 899.77,
  },
  {
    dates: "Dec 26th - Dec 30th",
    origin: { iata: "LJU", city: "Ljubljana" },
    destination: { iata: "INI", city: "Nis" },
    price: 599.22,
  },
  {
    dates: "Jan 5th - Mar 10th",
    origin: { iata: "TLV", city: "Tel Aviv" },
    destination: { iata: "GVA", city: "Geneva" },
    price: 761.01,
  },
  {
    dates: "Jan 5th - Mar 10th",
    origin: { iata: "ATH", city: "Athens" },
    destination: { iata: "SKG", city: "Thessaloniki" },
    price: 950.0,
  },
] as const;

export const disclaimerText =
  "There are chances that the distributed new information on this website concerning software, products or services may contain a couple of errors, which may be founded on evaluating. We can state, Shiv Travel And Tour and its partners don't ensure 100% accuracy and disclaim all liabilities of any what's more, its partners do not guarantee 100% accuracy, and accordingly revoke all liabilities of any mistake related to any incorrectness identified with any error and in addition description of the air ticket, car, cruise and other travel based products and services, being shown on this site (including, with no limitation, the estimating, photographs, and portrayal of such products or services).";
