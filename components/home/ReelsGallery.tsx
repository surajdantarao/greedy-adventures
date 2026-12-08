"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import type { MediaItem } from "@/types/api";
import { CountryFlag } from "@/components/ui/CountryFlag";

interface ReelsGalleryProps {
  reels: MediaItem[];
}

export function ReelsGallery({ reels }: ReelsGalleryProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  function scrollRail(dir: -1 | 1) {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * railRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  }

  function togglePlay(id: string) {
    const target = videoRefs.current[id];
    if (!target) return;

    if (playingId === id) {
      target.pause();
      setPlayingId(null);
      return;
    }

    if (playingId && videoRefs.current[playingId]) {
      videoRefs.current[playingId]?.pause();
    }

    target.play().catch(() => {});
    setPlayingId(id);
  }

  return (
    <section className="wrap mt-[104px]" id="memories">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[16px] font-normal text-[#6b6b6b]">Memories</p>
          <h2 className="display-heading mt-2.5 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]">
            From the plane door
          </h2>
        </div>

        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Previous reels"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#e7e7e7] bg-white text-[#111111] hover:border-[#bdbdbd]"
          >
            <ChevronLeft className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Next reels"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#e7e7e7] bg-white text-[#111111] hover:border-[#bdbdbd]"
          >
            <ChevronRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="reels-rail mt-6"
        aria-label="Reels from jumpers"
        tabIndex={0}
      >
        {reels.map((reel) => {
          const isPlaying = playingId === reel.id;
          return (
            <figure
              key={reel.id}
              onClick={() => togglePlay(reel.id)}
              className="group relative aspect-[9/16] cursor-pointer snap-start overflow-hidden rounded-[16px] bg-[#0e1726] text-white"
            >
              <video
                ref={(el) => {
                  videoRefs.current[reel.id] = el;
                }}
                src={reel.url}
                poster={reel.poster_url ?? undefined}
                muted
                loop
                playsInline
                preload="none"
                aria-label={`${reel.title} in ${reel.country_name}: ${reel.caption}`}
                className="h-full w-full object-cover"
              />

              <span className="absolute top-3 left-3 z-10 inline-flex h-[26px] items-center gap-1.5 rounded-full bg-[#0f0f0f]/60 pr-2.5 pl-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                <CountryFlag code={reel.country_code} variant="1x1" size={16} />
                <span>{reel.country_name}</span>
              </span>

              <button
                type="button"
                aria-label={isPlaying ? "Pause reel" : "Play reel"}
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay(reel.id);
                }}
                className={`absolute top-1/2 left-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-opacity ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 translate-x-0.5 fill-white" />
                )}
              </button>

              <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-0.5 bg-[#060a12]/75 p-3.5 text-[12.5px] leading-[16px] text-white/85">
                <strong className="text-[14.5px] font-semibold text-white">
                  {reel.title}
                </strong>
                <span className="line-clamp-2">{reel.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
