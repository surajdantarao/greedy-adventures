"use client";

import React from "react";
import type { Destination, Experience, Package } from "@/types/database";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { formatCurrencyPrice } from "@/lib/utils/format";
import { GraduationCap, Backpack, ArrowRight } from "lucide-react";

interface LearnSectionProps {
  destinations: Destination[];
  experiences: Experience[];
  packages: Package[];
  onSelectPackage: (pkg: Package) => void;
  onInspectExperience: (exp: Experience) => void;
}

export function LearnSection({
  destinations,
  packages,
  experiences,
  onSelectPackage,
  onInspectExperience,
}: LearnSectionProps) {
  const courses = packages.filter((p) => p.category === "course");

  return (
    <section className="wrap mt-[104px]" id="learn">
      <div>
        <p className="text-[16px] font-normal text-[#6b6b6b]">Learn</p>
        <h2 className="display-heading mt-2.5 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]">
          Ready to jump on your own?
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {courses.map((course) => {
          const dest = destinations.find((d) => d.id === course.destination_id);
          const exp = experiences.find((e) => e.id === course.experience_id);
          return (
            <article
              key={course.id}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-[#e7e7e7] bg-white sm:flex-row"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#f3f4f6] sm:aspect-auto sm:w-[210px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.image_url}
                  alt={course.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {course.duration && (
                  <span className="absolute top-3 left-3 rounded-[8px] bg-white px-2.5 py-1.5 text-[12px] font-semibold leading-none text-[#111111] shadow-sm">
                    {course.duration}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[#111111]">
                  {course.name}
                </h3>

                <div className="mt-1.5 flex flex-wrap gap-3 text-[12.5px] text-[#6b6b6b]">
                  <span className="inline-flex items-center gap-1.5">
                    {course.name.includes("A License") ? (
                      <GraduationCap className="h-4 w-4" />
                    ) : (
                      <Backpack className="h-4 w-4" />
                    )}
                    <span>{course.tier_name}</span>
                  </span>
                  {course.altitude && <span>· {course.altitude}</span>}
                </div>

                <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#2b2b2b]">
                  {course.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e7e7] pt-4 mt-4">
                  <div>
                    <span className="block text-[12px] text-[#6b6b6b]">
                      From
                    </span>
                    <strong className="text-[19px] font-semibold tabular-nums text-[#111111]">
                      {formatCurrencyPrice(
                        course.price,
                        course.currency,
                        course.currency_symbol
                      )}
                    </strong>
                  </div>

                  {dest && (
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[#2b2b2b]">
                      <CountryFlag
                        code={dest.country_code}
                        variant="4x3"
                        size={18}
                      />
                      <span>{dest.name}</span>
                    </span>
                  )}

                  <div className="flex w-full gap-2 pt-1 sm:w-auto sm:pt-0">
                    {exp && (
                      <button
                        type="button"
                        onClick={() => onInspectExperience(exp)}
                        className="btn btn-light h-9 px-3.5 text-[13px]"
                      >
                        Outline
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectPackage(course)}
                      className="btn btn-dark h-9 px-4 text-[13px]"
                    >
                      <span>Select</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
