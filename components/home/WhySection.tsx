import React from "react";
import { ShieldCheck, CalendarCheck, Tag, CloudSun } from "lucide-react";

const WHY_ITEMS = [
  {
    title: "Vetted dropzones",
    subtitle: "Licensed. Rated. Checked.",
    icon: ShieldCheck,
    bgClass: "bg-[#e3eefe] text-[#2f7fe0]",
  },
  {
    title: "Pick your date",
    subtitle: "Confirmed with the operator",
    icon: CalendarCheck,
    bgClass: "bg-[#f3f4f6] text-[#111111]",
  },
  {
    title: "The price you see",
    subtitle: "No surprises at the desk",
    icon: Tag,
    bgClass: "bg-[#ddf4e9] text-[#0fa36b]",
  },
  {
    title: "Free weather reschedule",
    subtitle: "Or your money back",
    icon: CloudSun,
    bgClass: "bg-[#dbeafe] text-[#1d4ed8]",
  },
];

export function WhySection() {
  return (
    <section className="wrap mt-[88px]" aria-labelledby="whyTitle">
      <h2
        id="whyTitle"
        className="display-heading text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]"
      >
        Why Greedy Adventures
      </h2>

      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-4 lg:gap-6">
        {WHY_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.title} className="flex flex-col items-start">
              <div
                className={`mb-3.5 grid h-12 w-12 place-items-center rounded-[14px] sm:h-14 sm:w-14 sm:rounded-[16px] ${item.bgClass}`}
                aria-hidden="true"
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="text-[15.5px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111111]">
                {item.title}
              </h3>
              <p className="mt-0.5 text-[13.5px] leading-[18px] text-[#6b6b6b]">
                {item.subtitle}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
