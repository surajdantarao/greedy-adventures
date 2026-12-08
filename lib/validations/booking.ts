import { z } from "zod";
import { isFutureOrTodayDate } from "@/lib/utils/format";

const optionalEmail = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.string().trim().email("Please enter a valid email address.").optional()
);

const optionalPhone = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z
    .string()
    .trim()
    .min(6, "Phone number must be at least 6 characters.")
    .max(30, "Phone number must be 30 characters or fewer.")
    .optional()
);

export const createBookingSchema = z
  .object({
    packageId: z.string().uuid("Invalid package ID."),
    destinationId: z.string().uuid("Invalid destination ID.").optional(),
    customerName: z
      .string()
      .trim()
      .min(2, "Customer name must be at least 2 characters.")
      .max(120, "Customer name must be 120 characters or fewer."),
    customerEmail: optionalEmail,
    customerPhone: optionalPhone,
    preferredDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must be YYYY-MM-DD.")
      .refine(
        (dateStr) => isFutureOrTodayDate(dateStr),
        "Preferred date must be today or a future date."
      ),
    participants: z.coerce
      .number()
      .int("Participants must be a whole number.")
      .min(1, "At least 1 participant is required.")
      .max(12, "Maximum 12 participants per online booking request."),
    confirmed: z.literal(true, {
      error: "Explicit user confirmation is required before saving a booking.",
    }),
  })
  .refine(
    (data) => Boolean(data.customerEmail || data.customerPhone),
    {
      message: "Please provide either an email address or a phone number.",
      path: ["customerEmail"],
    }
  );

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
