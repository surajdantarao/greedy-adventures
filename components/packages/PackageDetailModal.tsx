"use client";

import React from "react";
import { X, Check, MapPin, Mountain } from "lucide-react";
import type { Destination, Experience, Package } from "@/types/database";
import { formatCurrencyPrice } from "@/lib/utils/format";
import { CountryFlag } from "@/components/ui/CountryFlag";

interface PackageDetailModalProps {
  experience: Experience | null;
  destination?: Destination;
  packages: Package[];
  onClose: () => void;
  onSelectPackage: (pkg: Package) => void;
}

export function PackageDetailModal({
  experience,
  destination,
  packages,
  onClose,
  onSelectPackage,
}: PackageDetailModalProps) {
  if (!experience) return null;

  const relatedPackages = packages.filter(
    (p) => p.experience_id === experience.id
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expDetailTitle"
    >
      <div className="relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#f3f4f6] text-[#111111] hover:bg-[#e7e7e7]"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <div className="overflow-hidden rounded-[16px] bg-[#f3f4f6] aspect-[16/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={experience.image_url}
            alt={experience.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-5">
          {destination && (
            <p className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#6b6b6b]">
              <CountryFlag
                code={destination.country_code}
                variant="4x3"
                size={18}
              />
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {destination.name}, {destination.country}
              </span>
            </p>
          )}
          <h2
            id="expDetailTitle"
            className="display-heading mt-1.5 text-[42px] text-[#111111]"
          >
            {experience.title}
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#2b2b2b]">
            {experience.description}
          </p>
        </div>

        {/* Package tiers */}
        <div className="mt-6">
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6b6b6b]">
            Available Packages
          </h3>
          <div className="mt-3 space-y-3">
            {relatedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#e7e7e7] p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-[16px] font-semibold text-[#111111]">
                      {pkg.tier_name || pkg.name}
                    </h4>
                    {pkg.altitude && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#f3f4f6] px-2.5 py-0.5 text-[12px] text-[#2b2b2b]">
                        <Mountain className="h-3 w-3" />
                        {pkg.altitude}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#6b6b6b]">
                    {pkg.description}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#2b2b2b]"
                      >
                        <Check className="h-3.5 w-3.5 text-[#0fa36b]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <strong className="text-[20px] font-semibold tabular-nums text-[#111111]">
                    {formatCurrencyPrice(
                      pkg.price,
                      pkg.currency,
                      pkg.currency_symbol
                    )}
                  </strong>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPackage(pkg);
                    }}
                    className="btn btn-dark h-9 px-4 text-[13.5px]"
                  >
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Itinerary / Outline */}
        {experience.itinerary.length > 0 && (
          <div className="mt-7 border-t border-[#e7e7e7] pt-6">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6b6b6b]">
              Itinerary &amp; Progression
            </h3>
            <ol className="mt-3 space-y-3">
              {experience.itinerary.map((step) => (
                <li
                  key={step.step}
                  className="rounded-[12px] bg-[#f3f4f6] p-3.5"
                >
                  <span className="text-[11.5px] font-semibold uppercase tracking-wide text-[#2f7fe0]">
                    {step.step}
                  </span>
                  <h4 className="text-[14.5px] font-semibold text-[#111111]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#2b2b2b]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
