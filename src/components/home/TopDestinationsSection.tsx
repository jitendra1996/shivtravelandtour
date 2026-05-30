import Image from "next/image";

import brussels from "@/assets/images/Home/Brussels.jpg";
import chicago from "@/assets/images/Home/Chicago.jpg";
import florida from "@/assets/images/Home/Florida.jpg";
import newYork from "@/assets/images/Home/New-York-City.jpg";
import orlando from "@/assets/images/Home/Orlando.jpg";
import sanFrancisco from "@/assets/images/Home/san-francisco-activities.jpg";
import southAfrica from "@/assets/images/Home/south-africa.jpg";
import washington from "@/assets/images/Home/washington-dc.jpg";

const destinations = [
  { label: "New York", image: newYork },
  { label: "Washington", image: washington },
  { label: "Chicago", image: chicago },
  { label: "Orlando", image: orlando },
  { label: "Florida", image: florida },
  { label: "San Francisco", image: sanFrancisco },
  { label: "Brussels", image: brussels },
  { label: "South Africa", image: southAfrica },
] as const;

export function TopDestinationsSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-12">
        <h2 className="text-center text-xl font-bold text-slate-900 sm:text-2xl">
          Top Destinations
        </h2>
        <p className="mt-1 text-center text-sm text-slate-600">
          The Most Searched Destinations
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {destinations.map((d) => (
            <div
              key={d.label}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 shadow-sm"
            >
              <Image
                src={d.image}
                alt={d.label}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-0 right-0 text-center text-sm font-bold text-white drop-shadow">
                {d.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
