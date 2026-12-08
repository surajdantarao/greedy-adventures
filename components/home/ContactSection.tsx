"use client";

import React from "react";
import { MessageSquare, PhoneCall } from "lucide-react";
import { VERIFIED_BRAND } from "@/lib/data/verified-catalog";

interface ContactSectionProps {
  onOpenChat: () => void;
  onOpenCallback: () => void;
}

export function ContactSection({
  onOpenChat,
  onOpenCallback,
}: ContactSectionProps) {
  return (
    <section
      className="relative isolate mt-[104px] overflow-hidden bg-[#dbeafe]"
      id="contact"
    >
      {/* Background image with clean flat tint veil (no CSS gradient per Phase 7) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={VERIFIED_BRAND.finaleImageUrl}
        alt=""
        loading="lazy"
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[50%_32%] opacity-35 md:w-[60%] md:opacity-55"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[#e3eefe]/70"
        aria-hidden="true"
      />

      <div className="wrap py-20 sm:py-24">
        <h2 className="display-heading text-[56px] text-[#111111] sm:text-[72px] lg:text-[88px]">
          Nervous?
          <br />
          Good.
          <br />
          Ask away.
        </h2>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[25px] text-[#2b2b2b]">
          The questions first-timers ask most. Chat with our AI Booking
          Assistant for verified packages and instant booking requests, or
          request a call back from the crew.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenChat}
            className="btn btn-dark h-[46px] px-6 text-[15px]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Ask AI Assistant</span>
          </button>

          <button
            type="button"
            onClick={onOpenCallback}
            className="btn btn-white h-[46px] border border-[#e7e7e7] px-6 text-[15px]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Request a call back</span>
          </button>
        </div>
      </div>
    </section>
  );
}
