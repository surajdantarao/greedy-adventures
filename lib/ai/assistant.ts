import { createOpenAI } from "@ai-sdk/openai";
import {
  APICallError,
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";
import {
  getCatalogSnapshot,
  getPackageById,
  listFaqs,
  listKnowledgeDocuments,
  listMedia,
  listPackages,
} from "@/lib/services/catalog";
import { buildAssistantSystemPrompt } from "@/lib/ai/system-prompt";
import { AppError } from "@/lib/utils/errors";

function formatStreamError(error: unknown): string {
  if (APICallError.isInstance(error)) {
    if (error.statusCode === 429) {
      return `OpenAI API quota/credits exhausted (429): ${error.message}. Add API billing credits at platform.openai.com/settings/organization/billing or configure OPENAI_BASE_URL with another OpenAI-compatible key.`;
    }
    if (error.statusCode === 401) {
      return "Invalid API key (401). Check OPENAI_API_KEY in .env.local and restart the dev server.";
    }
    return `AI provider error (${error.statusCode ?? "unknown"}): ${error.message}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred while contacting the AI provider.";
}

export async function createChatStream(messages: UIMessage[]) {
  if (!process.env.OPENAI_API_KEY) {
    throw new AppError(
      "OPENAI_API_KEY is not configured on the server. Add it to .env.local to enable the AI Assistant.",
      503
    );
  }

  const catalog = await getCatalogSnapshot();
  const modelName = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const baseURL = process.env.OPENAI_BASE_URL?.trim() || undefined;
  const provider = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL,
  });
  const model = baseURL ? provider.chat(modelName) : provider(modelName);

  const result = streamText({
    model,
    system: buildAssistantSystemPrompt(catalog),
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    tools: {
      searchPackages: tool({
        description:
          "Search verified Greedy Adventures skydiving packages and courses by destination, category (tandem or course), or keyword. Displays interactive package cards to the user.",
        inputSchema: z.object({
          destination: z
            .string()
            .nullish()
            .describe("Destination name or slug (e.g. pattaya, dubai, nepal, mount-abu)"),
          category: z
            .enum(["tandem", "course"])
            .nullish()
            .describe("Filter by tandem jumps or solo courses"),
          query: z
            .string()
            .nullish()
            .describe("Free-text filter for package name or tier"),
        }),
        execute: async ({ destination, category, query }) => {
          const packages = await listPackages({
            destinationSlug: destination ?? undefined,
            category: category ?? undefined,
            query: query ?? undefined,
          });
          return { packages };
        },
      }),

      getDestinationMedia: tool({
        description:
          "Retrieve verified Greedy Adventures images and skydiving video reels for a destination or country (e.g. Thailand, India, Russia, Dubai, Nepal).",
        inputSchema: z.object({
          country: z
            .string()
            .nullish()
            .describe("Country or destination name to filter photos and video reels"),
        }),
        execute: async ({ country }) => {
          const media = await listMedia({ country: country ?? undefined });
          return {
            reels: media.reels.slice(0, 3),
            images: media.images.slice(0, 3).map((img) => ({
              title: img.title,
              url: img.url,
              caption: img.caption,
            })),
          };
        },
      }),

      getCompanyKnowledge: tool({
        description:
          "Look up verified Greedy Adventures FAQs, cancellation rules, terms, and safety/weight requirements.",
        inputSchema: z.object({
          category: z
            .string()
            .nullish()
            .describe("Category such as Dubai, Pattaya, Mount Abu, Nepal, Courses, Policies, Safety"),
        }),
        execute: async ({ category }) => {
          const [faqs, docs] = await Promise.all([
            listFaqs({ category: category ?? undefined }),
            listKnowledgeDocuments(),
          ]);
          return { faqs, documents: docs };
        },
      }),

      prepareBookingCard: tool({
        description:
          "Display the interactive Booking Request Card inside the chat for a verified package so the user can enter their details and explicitly confirm their booking request.",
        inputSchema: z.object({
          packageId: z
            .string()
            .describe("The exact UUID or slug of the selected package"),
          preferredDate: z
            .string()
            .nullish()
            .describe("Optional preferred date in YYYY-MM-DD format"),
          participants: z
            .number()
            .int()
            .min(1)
            .max(12)
            .nullish()
            .describe("Optional number of participants (1-12)"),
        }),
        execute: async ({ packageId, preferredDate, participants }) => {
          const pkg = await getPackageById(packageId);
          if (!pkg) {
            return { error: "Package not found." };
          }
          return {
            package: pkg,
            preferredDate: preferredDate ?? undefined,
            participants: participants ?? 1,
          };
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse({
    onError: formatStreamError,
  });
}
