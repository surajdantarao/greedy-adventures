"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";
import type { Destination } from "@/types/database";

interface CallbackModalProps {
  open: boolean;
  onClose: () => void;
  destinations: Destination[];
  onSwitchToChat: () => void;
}

export function CallbackModal({
  open,
  onClose,
  destinations,
  onSwitchToChat,
}: CallbackModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(destinations[0]?.name ?? "");
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactTitle"
    >
      <div className="relative max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#f3f4f6] text-[#111111] hover:bg-[#e7e7e7]"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <h2
          id="contactTitle"
          className="display-heading pr-10 text-[44px] text-[#111111]"
        >
          Request a call back
        </h2>
        <p className="mt-2.5 max-w-[42ch] text-[15px] leading-[21px] text-[#6b6b6b]">
          Leave your number and we&apos;ll call you back to answer your
          questions, or chat instantly with our AI Assistant.
        </p>

        {submitted ? (
          <div className="mt-6 grid justify-items-center gap-3 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[#ddf4e9] text-[#0fa36b]">
              <Check className="h-7 w-7" />
            </div>
            <p className="text-[16px] font-medium text-[#111111]">
              Thanks, {name}. A crew member will reach out at {phone}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-dark mt-2 px-6"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 grid gap-3.5">
            <label className="grid gap-1.5 text-[13px] font-medium text-[#111111]">
              <span>Your name *</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Samira Patel"
                className="h-[46px] rounded-[12px] border border-[#e7e7e7] px-3.5 text-[15px] focus:border-[#111111] focus:outline-none"
              />
            </label>

            <label className="grid gap-1.5 text-[13px] font-medium text-[#111111]">
              <span>Phone / WhatsApp number *</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="h-[46px] rounded-[12px] border border-[#e7e7e7] px-3.5 text-[15px] focus:border-[#111111] focus:outline-none"
              />
            </label>

            <label className="grid gap-1.5 text-[13px] font-medium text-[#111111]">
              <span>Destination</span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="h-[46px] rounded-[12px] border border-[#e7e7e7] bg-white px-3.5 text-[15px] focus:border-[#111111] focus:outline-none"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} ({d.country})
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-[13px] font-medium text-[#111111]">
              <span>Question</span>
              <textarea
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about dates, weight limits, transfers, or courses..."
                className="rounded-[12px] border border-[#e7e7e7] p-3.5 text-[15px] focus:border-[#111111] focus:outline-none"
              />
            </label>

            <button type="submit" className="btn btn-dark mt-1 h-[48px] w-full">
              Request call back
            </button>

            <button
              type="button"
              onClick={() => {
                handleClose();
                onSwitchToChat();
              }}
              className="text-center text-[13.5px] font-medium text-[#2f7fe0] underline underline-offset-4"
            >
              Or ask our AI Booking Assistant right now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
