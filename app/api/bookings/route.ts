import { NextRequest, NextResponse } from "next/server";
import { createPendingBooking } from "@/lib/services/bookings";
import { errorResponse } from "@/lib/utils/errors";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const result = await createPendingBooking(body);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
