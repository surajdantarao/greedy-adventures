import { NextRequest, NextResponse } from "next/server";
import { listFaqs } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const destinationId = searchParams.get("destinationId") ?? undefined;
    const faqs = await listFaqs({ category, destinationId });
    return NextResponse.json({ faqs, count: faqs.length });
  } catch (err) {
    return errorResponse(err);
  }
}
