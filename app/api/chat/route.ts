import { NextRequest } from "next/server";
import { createChatStream } from "@/lib/ai/assistant";
import {
  chatRequestSchema,
  normalizeToUIMessages,
} from "@/lib/validations/chat";
import { errorResponse } from "@/lib/utils/errors";

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = chatRequestSchema.parse(body);
    const uiMessages = normalizeToUIMessages(parsed.messages);
    return await createChatStream(uiMessages);
  } catch (err) {
    return errorResponse(err);
  }
}
