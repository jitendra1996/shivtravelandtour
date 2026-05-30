import hero from "@/assets/images/LastMintFlt.jpg";
import { FlightCategoryPage } from "@/components/marketing/FlightCategoryPage";

export default function LastMinuteFlightsPage() {
  return (
    <FlightCategoryPage
      title="Last Minutes Flights"
      breadcrumbLabel="Last Minutes Flights"
      heroImage={hero}
      description="Find last-minute flight deals with Shiv Travel And Tour. Our travel agents are available 24/7 to help you book unpublished fares and urgent travel."
    />
  );
}
