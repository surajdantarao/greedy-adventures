import { NextRequest, NextResponse } from "next/server";
import { getPackageById } from "@/lib/services/catalog";
import { AppError, errorResponse } from "@/lib/utils/errors";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const pkg = await getPackageById(id);

    if (!pkg) {
      throw new AppError("Package not found.", 404);
    }

    return NextResponse.json({ package: pkg });
  } catch (err) {
    return errorResponse(err);
  }
}
