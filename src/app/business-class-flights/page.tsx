import hero from "@/assets/images/BusinessClass.jpg";
import { FlightCategoryPage } from "@/components/marketing/FlightCategoryPage";

export default function BusinessClassFlightsPage() {
  return (
    <FlightCategoryPage
      title="Business Class Flights"
      breadcrumbLabel="Business Class Flights"
      heroImage={hero}
      description="Book business class flights at competitive rates. Shiv Travel And Tour offers handpicked tickets and 24/7 customer service for premium travel."
    />
  );
}
