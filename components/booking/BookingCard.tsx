"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import type { Booking, Destination, Package } from "@/types/database";
import { formatCurrencyPrice } from "@/lib/utils/format";
import { CountryFlag } from "@/components/ui/CountryFlag";

interface BookingCardProps {
  selectedPackage: Package;
  destination?: Destination;
  initialDate?: string;
  initialParticipants?: number;
  compact?: boolean;
  onSuccess?: (booking: Booking) => void;
  onCancel?: () => void;
}

export function BookingCard({
  selectedPackage,
  destination,
  initialDate,
  initialParticipants = 1,
  compact = false,
  onSuccess,
  onCancel,
}: BookingCardProps) {
  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [preferredDate, setPreferredDate] = useState(initialDate || "");
  const [participants, setParticipants] = useState(
    Math.min(12, Math.max(1, initialParticipants))
  );
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(
    null
  );

  const totalPrice = Number(selectedPackage.price) * participants;
  const formattedUnit = formatCurrencyPrice(
    selectedPackage.price,
    selectedPackage.currency,
    selectedPackage.currency_symbol
  );
  const formattedTotal = formatCurrencyPrice(
    totalPrice,
    selectedPackage.currency,
    selectedPackage.currency_symbol
  );

  const dest = destination ?? selectedPackage.destination;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!customerEmail.trim() && !customerPhone.trim()) {
      setError("Please enter an email address or a phone number.");
      return;
    }
    if (!preferredDate) {
      setError("Please choose a preferred booking date.");
      return;
    }
    if (!confirmed) {
      setError(
        "Please check the confirmation box before submitting your booking request."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          destinationId: selectedPackage.destination_id,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim() || undefined,
          customerPhone: customerPhone.trim() || undefined,
          preferredDate,
          participants,
          confirmed: true,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to submit booking request.");
        return;
      }

      setSubmittedBooking(payload.booking);
      onSuccess?.(payload.booking);
    } catch {
      setError("Network error while submitting booking request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedBooking) {
    return (
      <div className="rounded-[18px] border border-[#0fa36b]/40 bg-[#ddf4e9]/45 p-5 text-[#111111]">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ddf4e9] text-[#0fa36b]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0fa36b]">
              Booking Request Submitted
            </p>
            <h4 className="mt-0.5 text-[17px] font-semibold text-[#111111]">
              Reference: {submittedBooking.booking_reference}
            </h4>
            <p className="mt-1 text-[13.5px] text-[#2b2b2b]">
              Status:{" "}
              <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-[#111111] ring-1 ring-[#e7e7e7]">
                {submittedBooking.status}
              </span>
            </p>
            <p className="mt-2.5 text-[13px] leading-[1.45] text-[#2b2b2b]">
              Your request for{" "}
              <strong>
                {selectedPackage.name}
                {selectedPackage.tier_name
                  ? ` (${selectedPackage.tier_name})`
                  : ""}
              </strong>{" "}
              on <strong>{submittedBooking.preferred_date}</strong> for{" "}
              <strong>
                {submittedBooking.participants}{" "}
                {submittedBooking.participants === 1 ? "person" : "people"}
              </strong>{" "}
              ({formattedTotal}) has been saved as <strong>pending</strong>.
              Our crew will coordinate with the operator to confirm your slot.
              Nothing is charged online.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-[18px] border border-[#e7e7e7] bg-white ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#e7e7e7] pb-3.5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6b6b]">
            Booking Request
          </span>
          <h4 className="mt-0.5 text-[16px] font-semibold text-[#111111]">
            {selectedPackage.name}
            {selectedPackage.tier_name ? ` — ${selectedPackage.tier_name}` : ""}
          </h4>
          {dest && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#6b6b6b]">
              <CountryFlag code={dest.country_code} variant="4x3" size={15} />
              <span>
                {dest.name}, {dest.country}
              </span>
            </p>
          )}
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-[12.5px] font-medium text-[#6b6b6b] underline hover:text-[#111111]"
          >
            Change
          </button>
        )}
      </div>

      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-[12.5px] font-medium text-[#2b2b2b]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#6b6b6b]" />
            Preferred date *
          </span>
          <input
            type="date"
            min={todayIso}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="h-10 rounded-[10px] border border-[#e7e7e7] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
          />
        </label>

        <div className="grid gap-1 text-[12.5px] font-medium text-[#2b2b2b]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#6b6b6b]" />
            Participants *
          </span>
          <div className="flex h-10 items-center justify-between rounded-[10px] border border-[#e7e7e7] px-3">
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.max(1, p - 1))}
              disabled={participants <= 1}
              aria-label="Decrease participants"
              className="grid h-7 w-7 place-items-center rounded-full border border-[#e7e7e7] text-[15px] font-medium hover:border-[#111111] disabled:opacity-35"
            >
              −
            </button>
            <output className="text-[14px] font-semibold tabular-nums">
              {participants}
            </output>
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.min(12, p + 1))}
              disabled={participants >= 12}
              aria-label="Increase participants"
              className="grid h-7 w-7 place-items-center rounded-full border border-[#e7e7e7] text-[15px] font-medium hover:border-[#111111] disabled:opacity-35"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3">
        <label className="grid gap-1 text-[12.5px] font-medium text-[#2b2b2b]">
          <span>Full name *</span>
          <input
            type="text"
            required
            placeholder="Alex Sharma"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="h-10 rounded-[10px] border border-[#e7e7e7] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-[12.5px] font-medium text-[#2b2b2b]">
            <span>Email (email or phone required)</span>
            <input
              type="email"
              placeholder="alex@example.com"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="h-10 rounded-[10px] border border-[#e7e7e7] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
            />
          </label>

          <label className="grid gap-1 text-[12.5px] font-medium text-[#2b2b2b]">
            <span>Phone / WhatsApp</span>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="h-10 rounded-[10px] border border-[#e7e7e7] bg-white px-3 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="mt-4 rounded-[12px] bg-[#f3f4f6] p-3.5 text-[13px]">
        <div className="flex items-center justify-between text-[#6b6b6b]">
          <span>
            {formattedUnit} × {participants}{" "}
            {participants === 1 ? "person" : "people"}
          </span>
          <span className="tabular-nums font-medium text-[#111111]">
            {formattedTotal}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#e7e7e7] pt-2 font-semibold text-[#111111]">
          <span>Estimated total (paid at dropzone)</span>
          <span className="text-[16px] tabular-nums">{formattedTotal}</span>
        </div>
        <p className="mt-1.5 flex items-start gap-1.5 text-[12px] text-[#6b6b6b]">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f7fe0]" />
          <span>
            Nothing is charged online. Submitting creates a{" "}
            <strong>pending</strong> booking request; operator confirmation is
            required before a jump slot is confirmed.
          </span>
        </p>
      </div>

      <label className="mt-3.5 flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#2b2b2b]">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#e7e7e7] accent-[#111111]"
        />
        <span>
          I confirm these booking details and understand this submits a{" "}
          <strong>booking request</strong> awaiting operator confirmation (no
          payment card details are collected here).
        </span>
      </label>

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || !confirmed}
        className="btn btn-dark mt-4 w-full"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting request...</span>
          </>
        ) : (
          <span>Confirm booking request</span>
        )}
      </button>
    </form>
  );
}
