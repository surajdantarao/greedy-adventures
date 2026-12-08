"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, getToolName, isToolUIPart } from "ai";
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  AlertCircle,
  RotateCcw,
  PlaneTakeoff,
} from "lucide-react";
import type { Booking, Destination, Package } from "@/types/database";
import type { MediaItem } from "@/types/api";
import { PackageCard } from "@/components/packages/PackageCard";
import { BookingCard } from "@/components/booking/BookingCard";

interface ChatWidgetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  destinations: Destination[];
  packages: Package[];
  onBookingCreated: (booking: Booking) => void;
}

interface PackageToolOutput {
  packages?: Package[];
}

interface MediaToolOutput {
  reels?: MediaItem[];
  images?: Array<{ title: string; url: string; caption?: string }>;
}

interface BookingToolOutput {
  package?: Package;
  preferredDate?: string;
  participants?: number;
}

const STARTER_PROMPTS = [
  "Show tandem packages in Pattaya",
  "Compare Pokhara Nepal & Dubai prices",
  "Tell me about the AFF solo course",
  "What is the weather cancellation policy?",
];

export function ChatWidget({
  open,
  onOpenChange,
  destinations,
  packages,
  onBookingCreated,
}: ChatWidgetProps) {
  const [inputValue, setInputValue] = useState("");
  const [inlineBooking, setInlineBooking] = useState<{
    messageId: string;
    pkg: Package;
    preferredDate?: string;
    participants?: number;
  } | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const {
    messages,
    sendMessage,
    setMessages,
    status,
    error,
    clearError,
    regenerate,
  } = useChat({
    transport,
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, inlineBooking, open]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    setInputValue("");
    clearError();
    await sendMessage({ text: trimmed });
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    void handleSend(inputValue);
  }

  function handleReset() {
    setMessages([]);
    setInlineBooking(null);
    clearError();
  }

  return (
    <>
      {/* Floating launcher matching Greedy Adventures .fab */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Greedy Adventures AI Assistant"
          className="fixed right-4 bottom-5 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-[#111111] px-4 text-[13.5px] font-semibold tracking-[-0.005em] text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 sm:right-5"
        >
          <MessageSquare className="h-[17px] w-[17px]" />
          <span>Ask AI Assistant</span>
        </button>
      )}

      {/* Floating chat drawer */}
      {open && (
        <aside
          aria-label="Greedy Adventures AI Booking Assistant"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[86dvh] flex-col overflow-hidden rounded-t-[24px] border border-[#e7e7e7] bg-white shadow-[0_24px_64px_-16px_rgba(0,0,0,0.35)] sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[640px] sm:w-[420px] sm:rounded-[24px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#e7e7e7] bg-[#111111] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-[#2f7fe0] text-white">
                <PlaneTakeoff className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-[14.5px] font-semibold leading-tight">
                  Greedy Adventures Assistant
                </h2>
                <p className="text-[11.5px] text-white/70">
                  Verified dropzones, prices &amp; booking requests
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="New conversation"
                  aria-label="Reset conversation"
                  className="grid h-8 w-8 place-items-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close assistant"
                className="grid h-8 w-8 place-items-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto bg-[#ffffff] p-4"
          >
            {/* Welcome Message */}
            <div className="space-y-3">
              <div className="max-w-[90%] rounded-[16px] rounded-tl-[4px] bg-[#f3f4f6] px-4 py-3 text-[13.5px] leading-[1.55] text-[#111111]">
                <p className="font-semibold">
                  Welcome to Greedy Adventures.
                </p>
                <p className="mt-1 text-[#2b2b2b]">
                  I can help you compare tandem skydives and AFF / A-License
                  courses across Pattaya, Dubai, Mount Abu, and Pokhara, share
                  jump videos, answer safety &amp; weather policy questions, or
                  prepare a booking request.
                </p>
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void handleSend(prompt)}
                      className="rounded-full border border-[#e7e7e7] bg-white px-3 py-1.5 text-left text-[12px] font-medium text-[#2b2b2b] transition-colors hover:border-[#111111] hover:text-[#111111]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={message.id}
                  className={`flex flex-col gap-2.5 ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  {message.parts.map((part, idx) => {
                    if (part.type === "text") {
                      if (!part.text.trim()) return null;
                      return (
                        <div
                          key={`${message.id}-text-${idx}`}
                          className={`max-w-[90%] whitespace-pre-wrap rounded-[16px] px-4 py-2.5 text-[13.5px] leading-[1.55] ${
                            isUser
                              ? "rounded-tr-[4px] bg-[#111111] text-white"
                              : "rounded-tl-[4px] bg-[#f3f4f6] text-[#111111]"
                          }`}
                        >
                          {part.text}
                        </div>
                      );
                    }

                    if (isToolUIPart(part)) {
                      const toolName = getToolName(part);
                      if (part.state !== "output-available") {
                        return (
                          <div
                            key={`${message.id}-tool-${idx}`}
                            className="inline-flex items-center gap-2 rounded-full border border-[#e7e7e7] bg-white px-3 py-1.5 text-[12px] text-[#6b6b6b]"
                          >
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2f7fe0]" />
                            <span>Checking verified {toolName} data...</span>
                          </div>
                        );
                      }

                      if (toolName === "searchPackages") {
                        const out = part.output as PackageToolOutput;
                        const found = out?.packages ?? [];
                        if (found.length === 0) return null;
                        return (
                          <div
                            key={`${message.id}-pkgs-${idx}`}
                            className="w-full space-y-2.5"
                          >
                            {found.map((pkg) => {
                              const dest = destinations.find(
                                (d) => d.id === pkg.destination_id
                              );
                              return (
                                <PackageCard
                                  key={pkg.id}
                                  pkg={pkg}
                                  destination={dest}
                                  compact
                                  onSelect={(selected) =>
                                    setInlineBooking({
                                      messageId: message.id,
                                      pkg: selected,
                                    })
                                  }
                                />
                              );
                            })}
                          </div>
                        );
                      }

                      if (toolName === "getDestinationMedia") {
                        const out = part.output as MediaToolOutput;
                        const reels = out?.reels ?? [];
                        const imgs = out?.images ?? [];
                        return (
                          <div
                            key={`${message.id}-media-${idx}`}
                            className="w-full space-y-2.5"
                          >
                            {imgs.map((img) => (
                              <figure
                                key={img.url}
                                className="overflow-hidden rounded-[14px] border border-[#e7e7e7] bg-white"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.url}
                                  alt={img.title}
                                  className="aspect-[16/9] w-full object-cover"
                                />
                                <figcaption className="px-3 py-2 text-[12.5px] text-[#2b2b2b]">
                                  <strong className="font-semibold text-[#111111]">
                                    {img.title}
                                  </strong>
                                  {img.caption ? ` — ${img.caption}` : ""}
                                </figcaption>
                              </figure>
                            ))}

                            {reels.map((reel) => (
                              <figure
                                key={reel.id}
                                className="overflow-hidden rounded-[14px] border border-[#e7e7e7] bg-[#0e1726] text-white"
                              >
                                <video
                                  src={reel.url}
                                  poster={reel.poster_url ?? undefined}
                                  controls
                                  playsInline
                                  preload="metadata"
                                  className="aspect-[9/12] w-full object-cover"
                                />
                                <figcaption className="px-3 py-2 text-[12px] text-white/85">
                                  <strong className="text-white">
                                    {reel.title} ({reel.country_name}):{" "}
                                  </strong>
                                  {reel.caption}
                                </figcaption>
                              </figure>
                            ))}
                          </div>
                        );
                      }

                      if (toolName === "prepareBookingCard") {
                        const out = part.output as BookingToolOutput;
                        const targetPkg =
                          out?.package ??
                          packages.find((p) => p.id === out?.package?.id);
                        if (!targetPkg) return null;
                        const dest = destinations.find(
                          (d) => d.id === targetPkg.destination_id
                        );
                        return (
                          <div
                            key={`${message.id}-book-${idx}`}
                            className="w-full"
                          >
                            <BookingCard
                              selectedPackage={targetPkg}
                              destination={dest}
                              initialDate={out.preferredDate}
                              initialParticipants={out.participants ?? 1}
                              compact
                              onSuccess={onBookingCreated}
                            />
                          </div>
                        );
                      }
                    }

                    return null;
                  })}

                  {inlineBooking &&
                    inlineBooking.messageId === message.id && (
                      <div className="w-full">
                        <BookingCard
                          selectedPackage={inlineBooking.pkg}
                          destination={destinations.find(
                            (d) => d.id === inlineBooking.pkg.destination_id
                          )}
                          initialDate={inlineBooking.preferredDate}
                          initialParticipants={inlineBooking.participants ?? 1}
                          compact
                          onSuccess={onBookingCreated}
                          onCancel={() => setInlineBooking(null)}
                        />
                      </div>
                    )}
                </div>
              );
            })}

            {isLoading && (
              <div className="inline-flex items-center gap-2 rounded-[14px] bg-[#f3f4f6] px-3.5 py-2.5 text-[13px] text-[#6b6b6b]">
                <Loader2 className="h-4 w-4 animate-spin text-[#2f7fe0]" />
                <span>Thinking...</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-[14px] border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-700"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold">
                      AI Assistant could not respond
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45]">
                      {error.message ||
                        "Check that OPENAI_API_KEY is configured in your environment."}
                    </p>
                    <button
                      type="button"
                      onClick={() => void regenerate()}
                      className="mt-2 font-semibold underline underline-offset-2"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleFormSubmit}
            className="border-t border-[#e7e7e7] bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-[#e7e7e7] bg-[#f3f4f6] pr-1.5 pl-4 focus-within:border-[#111111] focus-within:bg-white">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about packages, altitudes, or book..."
                aria-label="Message Greedy Adventures AI Assistant"
                className="h-11 flex-1 bg-transparent text-[14px] text-[#111111] placeholder:text-[#6b6b6b] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#111111] text-white transition-opacity hover:bg-black disabled:opacity-35"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
}
