import Image from "next/image";

import smartPriceIcon from "@/assets/images/Home/best-price-icon.png";
import easyBookingIcon from "@/assets/images/Home/easy-booking-icon.png";
import customerCareIcon from "@/assets/images/Home/Deals_24X7.png";
import handpickedIcon from "@/assets/images/Home/Deals_Handpicked.png";
import { valueProps } from "@/config/site";

const iconByKey = {
  "smart-price": smartPriceIcon,
  "easy-booking": easyBookingIcon,
  "customer-service": customerCareIcon,
  handpicked: handpickedIcon,
} as const;

export function WhyBookSection() {
  return (
    <section className="bg-white max-lg:mx-3 max-lg:rounded-2xl max-lg:shadow-sm">
      <div className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-10 max-lg:py-8">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
          {valueProps.map((item) => (
            <li key={item.key} className="flex flex-col items-center text-center">
              <div className="grid h-16 w-16 place-items-center">
                <Image
                  src={iconByKey[item.key]}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900">{item.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
