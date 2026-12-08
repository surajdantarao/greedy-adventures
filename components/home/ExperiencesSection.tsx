"use client";

import React from "react";
import type { Destination, Experience, Package } from "@/types/database";
import { PackageCard } from "@/components/packages/PackageCard";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { formatCurrencyPrice } from "@/lib/utils/format";
import { Mountain, Clock, ArrowRight } from "lucide-react";

interface ExperiencesSectionProps {
  destinations: Destination[];
  experiences: Experience[];
  packages: Package[];
  selectedDestination: Destination | null;
  onClearDestination: () => void;
  onSelectPackage: (pkg: Package) => void;
  onInspectExperience: (exp: Experience) => void;
}

export function ExperiencesSection({
  destinations,
  experiences,
  packages,
  selectedDestination,
  onClearDestination,
  onSelectPackage,
  onInspectExperience,
}: ExperiencesSectionProps) {
  const tandemPackages = packages.filter((p) => p.category === "tandem");

  const filteredPackages = selectedDestination
    ? tandemPackages.filter((p) => p.destination_id === selectedDestination.id)
    : tandemPackages;

  const tandemExperiences = experiences.filter((e) =>
    tandemPackages.some((p) => p.experience_id === e.id)
  );

  const visibleExperiences = selectedDestination
    ? tandemExperiences.filter(
        (e) => e.destination_id === selectedDestination.id
      )
    : tandemExperiences;

  return (
    <section className="wrap mt-[104px]" id="experiences">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[16px] font-normal text-[#6b6b6b]">Experiences</p>
          <h2 className="display-heading mt-2.5 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]">
            {selectedDestination
              ? `Skydiving in ${selectedDestination.name}`
              : "Pick your first jump"}
          </h2>
        </div>

        {selectedDestination && (
          <button
            type="button"
            onClick={onClearDestination}
            className="btn btn-light h-10 px-4 text-[13.5px]"
          >
            View all destinations
          </button>
        )}
      </div>

      {/* Experience summary rail matching the live homepage */}
      {visibleExperiences.length > 0 ? (
        <div className="courses-rail mt-4" aria-label="Skydiving experiences">
          {visibleExperiences.map((exp) => {
            const dest = destinations.find((d) => d.id === exp.destination_id);
            const expPackages = tandemPackages.filter(
              (p) => p.experience_id === exp.id
            );
            const lowestPkg = expPackages.reduce<Package | null>(
              (min, curr) => (!min || curr.price < min.price ? curr : min),
              null
            );

            return (
              <article
                key={exp.id}
                className="group flex snap-start flex-col overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.35)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f4f6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={exp.image_url}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {lowestPkg?.duration && (
                    <span className="absolute top-3 left-3 rounded-[8px] bg-white px-2.5 py-1.5 text-[12.5px] font-semibold leading-none text-[#111111] shadow-sm">
                      {lowestPkg.duration}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-2 min-h-[2.6em] text-[15.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111111]">
                    {exp.title}
                  </h3>

                  <div className="mt-1.5 mb-3.5 flex min-h-[2.7em] flex-col gap-1 text-[12.5px] text-[#6b6b6b]">
                    {lowestPkg?.altitude && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mountain className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{lowestPkg.altitude}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {expPackages.length}{" "}
                        {expPackages.length === 1 ? "package" : "packages"}
                      </span>
                    </span>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#e7e7e7] pt-3">
                    <p className="text-[12.5px] text-[#6b6b6b]">
                      From{" "}
                      <strong className="block text-[18px] font-semibold tabular-nums text-[#111111]">
                        {lowestPkg
                          ? formatCurrencyPrice(
                              lowestPkg.price,
                              lowestPkg.currency,
                              lowestPkg.currency_symbol
                            )
                          : "—"}
                      </strong>
                    </p>

                    {dest && (
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-[#2b2b2b]">
                        <CountryFlag
                          code={dest.country_code}
                          variant="4x3"
                          size={18}
                        />
                        <span>{dest.name}</span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectExperience(exp)}
                    className="btn btn-light mt-3 h-9 w-full text-[13px]"
                  >
                    <span>Packages &amp; details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-[18px] border border-dashed border-[#e7e7e7] bg-[#f3f4f6]/60 p-6 text-[14.5px] text-[#2b2b2b]">
          No skydiving experiences are currently listed for{" "}
          <strong>{selectedDestination?.name}</strong>.{" "}
          <button
            type="button"
            onClick={onClearDestination}
            className="font-semibold underline underline-offset-4"
          >
            Browse active destinations
          </button>
          .
        </div>
      )}

      {/* Full Packages & Pricing Grid */}
      {filteredPackages.length > 0 && (
        <div className="mt-12" id="packages">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[14px] font-medium text-[#6b6b6b]">
                Packages &amp; Pricing
              </p>
              <h3 className="display-heading mt-1 text-[32px] text-[#111111]">
                {selectedDestination
                  ? `${selectedDestination.name} tandem tiers`
                  : "All verified tandem packages"}
              </h3>
            </div>
            <p className="text-[13px] text-[#6b6b6b]">
              Prices shown in original local currency — pay on-site with no desk
              surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const dest = destinations.find(
                (d) => d.id === pkg.destination_id
              );
              return (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  destination={dest}
                  onSelect={onSelectPackage}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
