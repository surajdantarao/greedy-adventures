"use client";

import React, { useMemo, useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { Faq } from "@/types/database";

interface FaqSectionProps {
  faqs: Faq[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const categories = useMemo(() => {
    const cats = Array.from(new Set(faqs.map((f) => f.category)));
    return ["All", ...cats];
  }, [faqs]);

  const [activeCat, setActiveCat] = useState("All");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const visibleFaqs =
    activeCat === "All" ? faqs : faqs.filter((f) => f.category === activeCat);

  return (
    <section className="wrap mt-[104px]" id="faqs" aria-labelledby="faqTitle">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[16px] font-normal text-[#6b6b6b]">FAQs</p>
          <h2
            id="faqTitle"
            className="display-heading mt-2.5 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]"
          >
            Questions first-timers ask most
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-full bg-[#f3f4f6] p-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`h-8 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                activeCat === cat
                  ? "bg-white text-[#111111] shadow-sm"
                  : "text-[#6b6b6b] hover:text-[#111111]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-2">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-[16px] border transition-colors ${
                isOpen
                  ? "border-[#e7e7e7] bg-white shadow-[0_12px_28px_-20px_rgba(0,0,0,0.22)]"
                  : "border-transparent bg-[#f3f4f6]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15.5px] font-medium text-[#111111]"
              >
                <span>
                  <span className="mr-2.5 inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b] ring-1 ring-[#e7e7e7]">
                    {faq.category}
                  </span>
                  {faq.question}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                    isOpen ? "bg-[#f3f4f6]" : "bg-white"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-[#111111]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#111111]" />
                  )}
                </span>
              </button>
              {isOpen && (
                <p className="max-w-[76ch] px-5 pb-5 text-[14.5px] leading-[1.6] text-[#6b6b6b]">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
