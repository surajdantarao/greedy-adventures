# System Setup & Environment Log

## Tools, SDKs & Dependencies Installed
- **Framework:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `Inter` and `League Gothic` via `next/font/google`
- **Icons:** `lucide-react` `^1.88.0`
- **Validation:** `zod` `^4.6.7`
- **Database Client:** `@supabase/supabase-js` `^2.120.0`
- **AI Chat SDK:** `ai` `^7.1.1`, `@ai-sdk/openai` `^4.0.130`, `@ai-sdk/react` `^4.0.196`

## Runtime & Environment
- **OS:** Windows (`node v24.12.0`, `npm 11.6.2`, `git 2.51.0.windows.1`)
- **Environment Variables Required (`.env.local`):**
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never exposed to browser)
  - `OPENAI_API_KEY` (server-side only for `POST /api/chat`)
  - `OPENAI_MODEL` (defaults to `gpt-4o-mini`)

## AI System Prompt & Guardrails
Configured in `lib/ai/system-prompt.ts` and `lib/ai/assistant.ts`:
- Grounded exclusively in verified Greedy Adventures destinations, packages, FAQs, terms, and cancellation policies.
- Preserves original currencies (`AED`, `THB/฿`, `INR/₹`, `USD/$`).
- Explicitly states when destinations (Indonesia, Russia) have no active skydiving packages listed yet.
- Never collects payment card details or sensitive medical declarations.
- Uses Vercel AI SDK tools (`searchPackages`, `getDestinationMedia`, `getCompanyKnowledge`, `prepareBookingCard`) to render structured UI components inside the chat while keeping booking persistence gated behind explicit customer confirmation via `POST /api/bookings`.
