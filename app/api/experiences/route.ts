import { NextRequest, NextResponse } from "next/server";
import { listExperiences } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const destinationId = searchParams.get("destinationId") ?? undefined;
    const experiences = await listExperiences({ destinationId });
    return NextResponse.json({ experiences, count: experiences.length });
  } catch (err) {
    return errorResponse(err);
  }
}
