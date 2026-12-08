import { getSupabaseAdmin } from "@/lib/supabase/server";
import { getPackageById } from "@/lib/services/catalog";
import { createBookingSchema } from "@/lib/validations/booking";
import { AppError } from "@/lib/utils/errors";
import { generateBookingReference } from "@/lib/utils/format";
import type { Booking } from "@/types/database";
import type { BookingCreateResponse } from "@/types/api";

export async function createPendingBooking(
  rawInput: unknown
): Promise<BookingCreateResponse> {
  // 1-3 & 5: Validate customer info, date, participants, and explicit confirmation
  const input = createBookingSchema.parse(rawInput);

  // 1 & 4: Validate selected package & calculate summary from authoritative package data
  const pkg = await getPackageById(input.packageId);
  if (!pkg || !pkg.is_active) {
    throw new AppError("Selected skydiving package was not found or is inactive.", 404);
  }

  if (input.destinationId && input.destinationId !== pkg.destination_id) {
    throw new AppError(
      "Selected destination does not match the chosen package.",
      400
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new AppError(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to save booking requests.",
      503
    );
  }

  const unitPrice = Number(pkg.price);
  const totalPrice = Number((unitPrice * input.participants).toFixed(2));
  const bookingReference = generateBookingReference();
  const confirmedAt = new Date().toISOString();

  // 6 & 7: Save confirmed request as a pending booking request (operator confirmation still required)
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      booking_reference: bookingReference,
      package_id: pkg.id,
      destination_id: pkg.destination_id,
      customer_name: input.customerName,
      customer_email: input.customerEmail ?? null,
      customer_phone: input.customerPhone ?? null,
      preferred_date: input.preferredDate,
      participants: input.participants,
      unit_price: unitPrice,
      total_price: totalPrice,
      currency: pkg.currency,
      status: "pending",
      customer_confirmed_at: confirmedAt,
      operator_confirmed_at: null,
    })
    .select("*")
    .single();

  if (error || !data) {
    console.error("[Supabase booking insert error]", error);
    throw new AppError(
      "Failed to save booking request to database.",
      500,
      error?.message
    );
  }

  const booking = data as Booking;

  // 8: Return booking status & summary
  return {
    booking: {
      ...booking,
      package: pkg,
      destination: pkg.destination,
    },
    summary: {
      package_id: pkg.id,
      package_name: pkg.name,
      tier_name: pkg.tier_name,
      destination_id: pkg.destination_id,
      destination_name: pkg.destination?.name ?? "",
      country: pkg.destination?.country ?? "",
      preferred_date: input.preferredDate,
      participants: input.participants,
      unit_price: unitPrice,
      total_price: totalPrice,
      currency: pkg.currency,
      currency_symbol: pkg.currency_symbol,
      payment_note:
        "Nothing is charged online. Payment is made directly to the operator in the quoted currency.",
    },
    notice:
      "Your booking request has been saved with status 'pending'. An operator must confirm your skydiving slot before it is finalized.",
  };
}

export async function getBookingByIdOrReference(
  idOrReference: string
): Promise<Booking> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new AppError(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to query bookings.",
      503
    );
  }

  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      idOrReference
    );

  const query = supabase
    .from("bookings")
    .select("*, package:packages(*), destination:destinations(*)");

  const { data, error } = isUuid
    ? await query.eq("id", idOrReference).maybeSingle()
    : await query.eq("booking_reference", idOrReference.toUpperCase()).maybeSingle();

  if (error) {
    console.error("[Supabase booking lookup error]", error);
    throw new AppError("Failed to look up booking.", 500, error.message);
  }

  if (!data) {
    throw new AppError("Booking request not found.", 404);
  }

  return data as Booking;
}
