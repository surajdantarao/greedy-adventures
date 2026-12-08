import { NextRequest, NextResponse } from "next/server";
import { listMedia } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country") ?? undefined;
    const media = await listMedia({ country });
    return NextResponse.json({
      reels: media.reels,
      images: media.images,
      count: media.reels.length + media.images.length,
    });
  } catch (err) {
    return errorResponse(err);
  }
}
