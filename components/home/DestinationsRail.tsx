"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Destination } from "@/types/database";
import { CountryFlag } from "@/components/ui/CountryFlag";

interface DestinationsRailProps {
  destinations: Destination[];
  selectedDestinationId: string | null;
  onSelectDestination: (destination: Destination | null) => void;
}

export function DestinationsRail({
  destinations,
  selectedDestinationId,
  onSelectDestination,
}: DestinationsRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(dir: -1 | 1) {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * railRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  }

  return (
    <section className="wrap mt-[72px]" id="destinations">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[15px] text-[#6b6b6b]">
            Vetted dropzones across 6 destinations — book tandem skydives or
            solo courses directly in local currency.
          </p>
          <h2 className="display-heading mt-2 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]">
            Where to next?
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          {selectedDestinationId && (
            <button
              type="button"
              onClick={() => onSelectDestination(null)}
              className="mr-2 text-[14px] font-medium text-[#111111] underline underline-offset-4 hover:text-[#6b6b6b]"
            >
              Show all destinations
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Previous destinations"
            className="hidden h-11 w-11 place-items-center rounded-full border border-[#e7e7e7] bg-white text-[#111111] transition-colors hover:border-[#bdbdbd] sm:grid"
          >
            <ChevronLeft className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Next destinations"
            className="hidden h-11 w-11 place-items-center rounded-full border border-[#e7e7e7] bg-white text-[#111111] transition-colors hover:border-[#bdbdbd] sm:grid"
          >
            <ChevronRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="places-rail"
        aria-label="Destinations"
        tabIndex={0}
      >
        {destinations.map((dest) => {
          const isSelected = selectedDestinationId === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => {
                onSelectDestination(isSelected ? null : dest);
                const el = document.getElementById("experiences");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`group relative isolate block aspect-[5/8] snap-start overflow-hidden rounded-[20px] bg-[#0e1726] text-left text-white transition-all ${
                isSelected ? "ring-2 ring-[#2f7fe0] ring-offset-2" : ""
              } ${!dest.is_active ? "opacity-85" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dest.image_url}
                alt={`${dest.name}, ${dest.country}`}
                loading="lazy"
                className={`absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ${
                  dest.is_active
                    ? "group-hover:scale-105"
                    : "grayscale-[75%] brightness-75"
                }`}
              />

              {/* Solid bottom overlay panel (no CSS gradients) */}
              <div className="absolute inset-x-0 bottom-0 -z-10 bg-[#060a12]/80 pt-4 pb-3.5 px-3.5 text-center">
                <CountryFlag
                  code={dest.country_code}
                  variant="1x1"
                  size={20}
                  className="mx-auto mb-2"
                />
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] leading-[1.3]">
                  {dest.name}
                </h3>

                {dest.is_active &&
                dest.altitude_summary &&
                dest.starting_price_label ? (
                  <dl className="mt-3 grid grid-cols-2 justify-between gap-2 border-t border-white/20 pt-2.5 text-left">
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] opacity-60">
                        Altitude
                      </dt>
                      <dd className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[0.04em] tabular-nums">
                        {dest.altitude_summary}
                      </dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] opacity-60">
                        From
                      </dt>
                      <dd className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[0.04em] tabular-nums">
                        {dest.starting_price_label}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-3 flex min-h-[40px] items-center justify-center border-t border-white/20 pt-2 text-[9px] font-bold uppercase tracking-[0.16em] opacity-75">
                    No active packages
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
