import { NextRequest, NextResponse } from "next/server";
import { listPackages } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const destinationId = searchParams.get("destinationId") ?? undefined;
    const destination = searchParams.get("destination") ?? undefined;
    const category = searchParams.get("category") ?? undefined;
    const query = searchParams.get("q") ?? undefined;

    const packages = await listPackages({
      destinationId,
      destinationSlug: destination,
      category,
      query,
    });

    return NextResponse.json({ packages, count: packages.length });
  } catch (err) {
    return errorResponse(err);
  }
}
