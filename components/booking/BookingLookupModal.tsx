"use client";

import React, { useState } from "react";
import { X, Search, Loader2, AlertCircle, CalendarCheck2 } from "lucide-react";
import type { Booking } from "@/types/database";
import { formatCurrencyPrice } from "@/lib/utils/format";

interface BookingLookupModalProps {
  open: boolean;
  onClose: () => void;
  recentBookings: Booking[];
}

export function BookingLookupModal({
  open,
  onClose,
  recentBookings,
}: BookingLookupModalProps) {
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Booking | null>(null);

  if (!open) return null;

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = reference.trim();
    if (!cleaned) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Booking not found.");
        return;
      }
      setResult(data.booking);
    } catch {
      setError("Unable to look up booking right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingsModalTitle"
    >
      <div className="relative max-h-[90vh] w-full max-w-[500px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#f3f4f6] text-[#111111] hover:bg-[#e7e7e7]"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <h2
          id="bookingsModalTitle"
          className="display-heading pr-10 text-[40px] text-[#111111]"
        >
          My bookings
        </h2>
        <p className="mt-2 text-[14.5px] leading-[1.5] text-[#6b6b6b]">
          Look up a booking request by its reference code (for example{" "}
          <code className="rounded bg-[#f3f4f6] px-1.5 py-0.5 text-[12.5px] text-[#111111]">
            GA-20261207-XXXX
          </code>
          ) to check its operator confirmation status.
        </p>

        <form onSubmit={handleLookup} className="mt-5 flex gap-2">
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Enter booking reference"
            className="h-11 flex-1 rounded-[12px] border border-[#e7e7e7] px-3.5 text-[14.5px] text-[#111111] focus:border-[#111111] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !reference.trim()}
            className="btn btn-dark h-11 px-4 text-[14px]"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            <span>Check</span>
          </button>
        </form>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13.5px] text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="mt-5 rounded-[16px] border border-[#e7e7e7] bg-[#f3f4f6]/60 p-4">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[15px] text-[#111111]">
                {result.booking_reference}
              </strong>
              <span className="rounded-full bg-[#e3eefe] px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-[#2f7fe0]">
                {result.status}
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] text-[#2b2b2b]">
              {result.package?.name || "Skydiving Package"} ·{" "}
              {result.preferred_date} · {result.participants}{" "}
              {result.participants === 1 ? "person" : "people"}
            </p>
            <p className="mt-1 text-[13px] font-semibold text-[#111111]">
              Estimated total:{" "}
              {formatCurrencyPrice(result.total_price, result.currency)}
            </p>
            <p className="mt-2 text-[12px] text-[#6b6b6b]">
              {result.operator_confirmed_at
                ? `Operator confirmed at ${new Date(
                    result.operator_confirmed_at
                  ).toLocaleString()}`
                : "Awaiting operator slot confirmation."}
            </p>
          </div>
        )}

        {recentBookings.length > 0 && (
          <div className="mt-6 border-t border-[#e7e7e7] pt-5">
            <h3 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6b6b6b]">
              <CalendarCheck2 className="h-4 w-4" />
              Submitted in this session
            </h3>
            <ul className="mt-3 space-y-2.5">
              {recentBookings.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center justify-between rounded-[12px] border border-[#e7e7e7] p-3 text-[13.5px]"
                >
                  <div>
                    <strong className="block text-[#111111]">
                      {b.booking_reference}
                    </strong>
                    <span className="text-[12.5px] text-[#6b6b6b]">
                      {b.preferred_date} · {b.participants}{" "}
                      {b.participants === 1 ? "person" : "people"} ·{" "}
                      {formatCurrencyPrice(b.total_price, b.currency)}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#e3eefe] px-2.5 py-0.5 text-[11.5px] font-semibold uppercase text-[#2f7fe0]">
                    {b.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
