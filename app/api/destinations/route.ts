import { NextResponse } from "next/server";
import { listDestinations } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET() {
  try {
    const destinations = await listDestinations();
    return NextResponse.json({ destinations, count: destinations.length });
  } catch (err) {
    return errorResponse(err);
  }
}
