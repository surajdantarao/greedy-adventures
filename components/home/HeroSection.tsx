"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { VERIFIED_BRAND } from "@/lib/data/verified-catalog";

interface HeroSectionProps {
  onOpenBookings: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  onOpenBookings,
  onOpenContact,
}: HeroSectionProps) {
  return (
    <section className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-[#2f6fc4] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={VERIFIED_BRAND.heroImageUrl}
        alt={VERIFIED_BRAND.heroImageAlt}
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
      />

      {/* Solid translucent scrim (no CSS gradients per Phase 7 design rules) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#06183c]/40"
        aria-hidden="true"
      />

      <Header
        variant="hero"
        onOpenBookings={onOpenBookings}
        onOpenContact={onOpenContact}
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-20 text-center md:px-16">
        <h1 className="display-heading max-w-[16ch] text-[42px] tracking-[0.03em] text-white drop-shadow-[0_2px_20px_rgba(6,24,60,0.45)] sm:text-[58px] lg:text-[76px]">
          {VERIFIED_BRAND.tagline}
        </h1>
        <p className="mt-4 text-[15px] font-medium tracking-[-0.005em] text-white/95 drop-shadow-[0_1px_12px_rgba(6,24,60,0.5)] sm:text-[19px]">
          {VERIFIED_BRAND.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href="#destinations" className="btn btn-white h-[50px] px-7">
            Destinations
          </a>
          <a href="#learn" className="btn btn-dark h-[50px] px-7">
            Learn
          </a>
        </div>
      </div>

      <a
        href="#destinations"
        aria-label="Scroll to destinations"
        className="absolute bottom-7 left-1/2 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/35 bg-[#081020]/50 text-white transition-colors hover:bg-[#081020]/75"
      >
        <ChevronDown className="h-[18px] w-[18px]" />
      </a>
    </section>
  );
}
