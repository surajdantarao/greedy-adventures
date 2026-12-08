import React from "react";
import type { Destination } from "@/types/database";
import { VERIFIED_BRAND } from "@/lib/data/verified-catalog";

interface FooterProps {
  destinations: Destination[];
  onSelectDestination?: (destination: Destination) => void;
  onOpenContact?: () => void;
  onOpenBookings?: () => void;
}

export function Footer({
  destinations,
  onSelectDestination,
  onOpenContact,
  onOpenBookings,
}: FooterProps) {
  return (
    <footer className="bg-[#0a0a0a] pt-16 pb-20 text-white">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[506px_repeat(3,1fr)] lg:gap-6">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={VERIFIED_BRAND.logoUrl}
              alt={VERIFIED_BRAND.name}
              width={87}
              height={40}
              loading="lazy"
              className="h-[38px] w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-[34ch] text-[14.5px] leading-[1.55] text-white/60">
              Vetted dropzones, transparent prices in local currency, and free
              weather rescheduling.
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-[15px] font-medium text-white">
              Destinations
            </h4>
            <ul className="space-y-0.5">
              {destinations.map((dest) => (
                <li key={dest.id}>
                  <a
                    href="#experiences"
                    onClick={() => onSelectDestination?.(dest)}
                    className="block text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                  >
                    {dest.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[15px] font-medium text-white">
              Company
            </h4>
            <ul className="space-y-0.5">
              <li>
                <a
                  href="#memories"
                  className="block text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                >
                  Memories
                </a>
              </li>
              <li>
                <a
                  href="#faqs"
                  className="block text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (onOpenContact) {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                  className="block text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[15px] font-medium text-white">Help</h4>
            <ul className="space-y-0.5">
              <li>
                <a
                  href="https://greedyadventures.com/cancellations"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                >
                  Cancellations
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBookings}
                  className="block cursor-pointer text-left text-[15px] leading-[33px] text-white/60 transition-colors hover:text-white"
                >
                  My bookings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col justify-between gap-3 border-t border-white/15 pt-7 text-[14px] text-white/60 sm:flex-row sm:items-center">
          <span>© 2026 Greedy Adventures</span>
          <nav className="flex gap-6" aria-label="Legal">
            <a
              href="https://greedyadventures.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white hover:underline"
            >
              Privacy
            </a>
            <a
              href="https://greedyadventures.com/terms"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white hover:underline"
            >
              Terms
            </a>
          </nav>
          <span>By Greedy Adventures</span>
        </div>
      </div>
    </footer>
  );
}
