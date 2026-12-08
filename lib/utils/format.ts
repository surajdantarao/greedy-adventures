export function formatCurrencyPrice(
  amount: number,
  currency: string,
  currencySymbol?: string
): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  if (currency === "AED") {
    return `AED ${formatted}`;
  }

  const symbol =
    currencySymbol ??
    ({
      THB: "฿",
      INR: "₹",
      USD: "$",
      AED: "AED ",
    }[currency] ||
      `${currency} `);

  return `${symbol}${formatted}`;
}

export function generateBookingReference(date = new Date()): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `GA-${yyyy}${mm}${dd}-${suffix}`;
}

export function isFutureOrTodayDate(isoDate: string): boolean {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const now = new Date();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  return parsed.getTime() >= todayUtc.getTime();
}
