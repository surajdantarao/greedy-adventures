"use client";

import React from "react";
import { X } from "lucide-react";
import type { Booking, Destination, Package } from "@/types/database";
import { BookingCard } from "@/components/booking/BookingCard";

interface BookingModalProps {
  selectedPackage: Package | null;
  destination?: Destination;
  onClose: () => void;
  onSuccess: (booking: Booking) => void;
}

export function BookingModal({
  selectedPackage,
  destination,
  onClose,
  onSuccess,
}: BookingModalProps) {
  if (!selectedPackage) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalTitle"
    >
      <div className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#f3f4f6] text-[#111111] hover:bg-[#e7e7e7]"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <h2
          id="bookingModalTitle"
          className="display-heading pr-10 text-[38px] text-[#111111]"
        >
          Request your jump
        </h2>
        <p className="mt-1 mb-4 text-[14px] text-[#6b6b6b]">
          Review your package, pick your date, and confirm your request below.
        </p>

        <BookingCard
          selectedPackage={selectedPackage}
          destination={destination}
          onSuccess={onSuccess}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
