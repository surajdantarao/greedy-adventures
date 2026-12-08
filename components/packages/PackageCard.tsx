"use client";

import React from "react";
import { Mountain, Clock, Check, ArrowRight } from "lucide-react";
import type { Destination, Package } from "@/types/database";
import { formatCurrencyPrice } from "@/lib/utils/format";
import { CountryFlag } from "@/components/ui/CountryFlag";

interface PackageCardProps {
  pkg: Package;
  destination?: Destination;
  onSelect?: (pkg: Package) => void;
  selected?: boolean;
  compact?: boolean;
}

export function PackageCard({
  pkg,
  destination,
  onSelect,
  selected = false,
  compact = false,
}: PackageCardProps) {
  const dest = destination ?? pkg.destination;
  const formattedPrice = formatCurrencyPrice(
    pkg.price,
    pkg.currency,
    pkg.currency_symbol
  );

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[16px] border bg-white transition-all duration-200 ${
        selected
          ? "border-[#111111] ring-1 ring-[#111111]"
          : "border-[#e7e7e7] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(0,0,0,0.28)]"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-[#f3f4f6] ${
          compact ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.image_url}
          alt={pkg.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {pkg.duration && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-[8px] bg-white px-2.5 py-1.5 text-[12px] font-semibold leading-none text-[#111111] shadow-sm">
            <Clock className="h-3.5 w-3.5 text-[#6b6b6b]" />
            {pkg.duration}
          </span>
        )}
        {pkg.tier_name && (
          <span className="absolute top-3 right-3 rounded-full bg-[#111111] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
            {pkg.tier_name}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111111]">
            {pkg.name}
          </h3>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#6b6b6b]">
          {dest && (
            <span className="inline-flex items-center gap-1.5 text-[#2b2b2b]">
              <CountryFlag code={dest.country_code} variant="4x3" size={16} />
              <span>
                {dest.name}, {dest.country}
              </span>
            </span>
          )}
          {pkg.altitude && (
            <span className="inline-flex items-center gap-1">
              <Mountain className="h-3.5 w-3.5" />
              <span>{pkg.altitude}</span>
            </span>
          )}
        </div>

        <p
          className={`mt-2.5 text-[13.5px] leading-[1.5] text-[#2b2b2b] ${
            compact ? "line-clamp-2" : ""
          }`}
        >
          {pkg.description}
        </p>

        {pkg.inclusions.length > 0 && (
          <div className="mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b6b6b]">
              What&apos;s included
            </p>
            <ul className="mt-1.5 space-y-1">
              {(compact ? pkg.inclusions.slice(0, 4) : pkg.inclusions).map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] leading-[1.4] text-[#2b2b2b]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0fa36b]" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e7e7e7] pt-3.5 mt-4">
          <div>
            <span className="block text-[11.5px] text-[#6b6b6b]">Price</span>
            <strong className="text-[18px] font-semibold tabular-nums tracking-[-0.01em] text-[#111111]">
              {formattedPrice}
            </strong>
          </div>

          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(pkg)}
              className={`btn h-[38px] px-4 text-[13.5px] ${
                selected ? "btn-dark" : "btn-light"
              }`}
            >
              <span>{selected ? "Selected" : "Select package"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
