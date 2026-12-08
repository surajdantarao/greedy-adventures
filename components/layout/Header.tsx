"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, CalendarCheck2 } from "lucide-react";
import { VERIFIED_BRAND } from "@/lib/data/verified-catalog";

interface HeaderProps {
  onOpenBookings?: () => void;
  onOpenContact?: () => void;
  variant?: "hero" | "light";
}

export function Header({
  onOpenBookings,
  onOpenContact,
  variant = "hero",
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHero = variant === "hero";

  return (
    <header
      className={`relative z-30 flex h-20 w-full items-center px-6 md:px-16 ${
        isHero
          ? "text-white"
          : "sticky top-0 border-b border-[#e7e7e7] bg-white text-[#111111]"
      }`}
      role="banner"
    >
      <Link href="/" className="inline-flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={VERIFIED_BRAND.logoUrl}
          alt={VERIFIED_BRAND.name}
          width={78}
          height={36}
          className={`h-[30px] w-auto md:h-[38px] ${
            isHero ? "brightness-0 invert" : ""
          }`}
        />
      </Link>

      <nav
        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-[14px] tracking-[0.01em] md:flex"
        aria-label="Primary"
      >
        <a
          href="#destinations"
          className="opacity-95 hover:underline hover:underline-offset-[5px] hover:opacity-100"
        >
          Destinations
        </a>
        <a
          href="#experiences"
          className="opacity-95 hover:underline hover:underline-offset-[5px] hover:opacity-100"
        >
          Experiences
        </a>
        <a
          href="#learn"
          className="opacity-95 hover:underline hover:underline-offset-[5px] hover:opacity-100"
        >
          Learn
        </a>
        <a
          href="#faqs"
          className="opacity-95 hover:underline hover:underline-offset-[5px] hover:opacity-100"
        >
          FAQs
        </a>
        <a
          href="#blog"
          className="opacity-95 hover:underline hover:underline-offset-[5px] hover:opacity-100"
        >
          Blog
        </a>
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Menu"}
          className={`inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border md:hidden ${
            isHero
              ? "border-white/25 bg-white/15 text-white"
              : "border-[#e7e7e7] bg-white text-[#111111]"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={onOpenBookings}
          className={`btn h-[38px] px-[18px] text-[14px] ${
            isHero
              ? "btn-white"
              : "border border-[#e7e7e7] bg-white text-[#111111] hover:border-[#111111]"
          }`}
        >
          <CalendarCheck2 className="h-4 w-4" />
          <span>My bookings</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute top-[74px] right-6 z-50 w-[220px] rounded-[18px] border border-[#e7e7e7] bg-white p-2 text-[#111111] shadow-xl md:hidden">
          <a
            href="#destinations"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium hover:bg-[#f3f4f6]"
          >
            Destinations
          </a>
          <a
            href="#experiences"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium hover:bg-[#f3f4f6]"
          >
            Experiences
          </a>
          <a
            href="#learn"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium hover:bg-[#f3f4f6]"
          >
            Learn
          </a>
          <a
            href="#faqs"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium hover:bg-[#f3f4f6]"
          >
            FAQs
          </a>
          <a
            href="#blog"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium hover:bg-[#f3f4f6]"
          >
            Blog
          </a>
          {onOpenContact && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="flex h-11 w-full items-center rounded-[10px] px-3 text-left text-[14.5px] font-medium hover:bg-[#f3f4f6]"
            >
              Contact us
            </button>
          )}
        </div>
      )}
    </header>
  );
}
