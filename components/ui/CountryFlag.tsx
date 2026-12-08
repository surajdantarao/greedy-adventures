import React from "react";

interface CountryFlagProps {
  code: string;
  variant?: "1x1" | "4x3";
  size?: number;
  className?: string;
}

export function CountryFlag({
  code,
  variant = "1x1",
  size = 20,
  className = "",
}: CountryFlagProps) {
  const height = variant === "4x3" ? Math.round((size * 3) / 4) : size;
  const src = `https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/${variant}/${code.toLowerCase()}.svg`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={height}
      loading="lazy"
      className={`object-cover ${
        variant === "1x1"
          ? "rounded-full ring-1 ring-white/70"
          : "rounded-[2px] ring-1 ring-black/10"
      } ${className}`}
    />
  );
}
