import { NextRequest, NextResponse } from "next/server";
import { getBookingByIdOrReference } from "@/lib/services/bookings";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const booking = await getBookingByIdOrReference(id);
    return NextResponse.json({ booking });
  } catch (err) {
    return errorResponse(err);
  }
}
