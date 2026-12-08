import { z } from "zod";
import type { UIMessage } from "ai";

const rawMessageSchema = z
  .object({
    id: z.string().optional(),
    role: z.enum(["user", "assistant", "system"]),
    parts: z.array(z.record(z.string(), z.unknown())).optional(),
    content: z.string().optional(),
  })
  .passthrough()
  .refine(
    (m) =>
      (Array.isArray(m.parts) && m.parts.length > 0) ||
      (typeof m.content === "string" && m.content.trim().length > 0),
    {
      message: "Each message must include non-empty parts or content.",
    }
  );

export const chatRequestSchema = z.object({
  messages: z.array(rawMessageSchema).min(1, "At least one message is required."),
});

export function normalizeToUIMessages(
  rawMessages: z.infer<typeof chatRequestSchema>["messages"]
): UIMessage[] {
  return rawMessages.map((msg, index) => {
    if (Array.isArray(msg.parts) && msg.parts.length > 0) {
      return {
        id: msg.id ?? `msg-${index}`,
        role: msg.role,
        parts: msg.parts as unknown as UIMessage["parts"],
      };
    }

    return {
      id: msg.id ?? `msg-${index}`,
      role: msg.role,
      parts: [{ type: "text", text: msg.content ?? "" }],
    };
  });
}
