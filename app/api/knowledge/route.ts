import { NextRequest, NextResponse } from "next/server";
import { listKnowledgeDocuments } from "@/lib/services/catalog";
import { errorResponse } from "@/lib/utils/errors";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const documents = await listKnowledgeDocuments(category);
    return NextResponse.json({ documents, count: documents.length });
  } catch (err) {
    return errorResponse(err);
  }
}
