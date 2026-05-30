import hero from "@/assets/images/FlightChange.jpg";
import { FlightCategoryPage } from "@/components/marketing/FlightCategoryPage";

export default function FlightsChangePage() {
  return (
    <FlightCategoryPage
      title="Flights Change"
      breadcrumbLabel="Flights Change"
      heroImage={hero}
      description="Need to change your flight? Contact Shiv Travel And Tour for assistance with modifications, cancellations, and rebooking."
    />
  );
}
