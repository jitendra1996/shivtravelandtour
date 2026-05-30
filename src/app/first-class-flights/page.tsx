import hero from "@/assets/images/FirstClass.jpg";
import { FlightCategoryPage } from "@/components/marketing/FlightCategoryPage";

export default function FirstClassFlightsPage() {
  return (
    <FlightCategoryPage
      title="First Class Flights"
      breadcrumbLabel="First Class Flights"
      heroImage={hero}
      description="Explore first class flight options worldwide. Call our toll-free line for unpublished fares and personalized assistance."
    />
  );
}
