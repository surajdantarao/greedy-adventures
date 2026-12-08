# Greedy Adventures — Full-Stack AI Booking Assistant

A production-ready full-stack Next.js, TypeScript, Tailwind CSS, Supabase PostgreSQL, and Vercel AI SDK (OpenAI) application built around the verified brand identity, packages, destinations, media, FAQs, and booking workflow of [https://greedyadventures.com/](https://greedyadventures.com/).

---

## Key Features

- **Brand-Faithful Frontend:** Matches Greedy Adventures' `Inter` + `League Gothic` typography, `#111111` / `#FFFFFF` / `#F3F4F6` / `#2F7FE0` / `#0FA36B` palette, portrait destination cards, tandem experience & solo course cards, 9:16 video reels, FAQs, and footer (with zero orange, violet, gradients, or sparkle icons).
- **Verified Catalog & Original Currencies:** Real offerings across Pattaya (`฿`), Dubai (`AED`), Mount Abu (`₹`), and Pokhara Nepal (`$`), plus explicit unavailable states for Indonesia and Russia.
- **Floating AI Booking Assistant:** Built with Vercel AI SDK (`ai` + `@ai-sdk/openai` + `@ai-sdk/react`), grounded in company knowledge and policies, rendering interactive **Package Cards**, **Images & Video Reels**, and **Booking Request Cards** directly inside the conversation.
- **Explicit Confirmation Booking Flow:** Bookings are never saved until the user explicitly confirms the summary checkbox. Saved requests receive a unique reference (`GA-YYYYMMDD-XXXX`), `status: "pending"`, and never collect payment card details online.
- **Supabase PostgreSQL + RLS:** Relational schema with foreign keys, check constraints, indexes, triggers, and Row Level Security (`bookings` locked strictly to server-side `service_role` access).

---

## Project Structure

```text
greedy-adventures/
├── app/
│   ├── api/
│   │   ├── bookings/          # POST /api/bookings, GET /api/bookings/[id]
│   │   ├── chat/              # POST /api/chat (OpenAI + Vercel AI SDK)
│   │   ├── destinations/      # GET /api/destinations
│   │   ├── experiences/       # GET /api/experiences
│   │   ├── faqs/              # GET /api/faqs
│   │   ├── knowledge/         # GET /api/knowledge
│   │   ├── media/             # GET /api/media
│   │   └── packages/          # GET /api/packages, GET /api/packages/[id]
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── booking/               # BookingCard, BookingModal, BookingLookupModal
│   ├── chat/                  # ChatWidget (floating AI assistant + rich cards)
│   ├── home/                  # Hero, Destinations, Why, Experiences, Learn, Reels, Blog, FAQs, Contact
│   ├── layout/                # Header, Footer
│   ├── packages/              # PackageCard, PackageDetailModal
│   └── ui/                    # CountryFlag
├── database/
│   ├── migrations/001_init.sql
│   └── seed.sql
├── lib/
│   ├── ai/                    # system-prompt.ts, assistant.ts
│   ├── data/                  # verified-catalog.ts
│   ├── services/              # catalog.ts, bookings.ts
│   ├── supabase/              # server.ts, client.ts
│   ├── utils/                 # format.ts, errors.ts
│   └── validations/           # booking.ts, chat.ts
├── types/                     # database.ts, api.ts
└── ai-log/                    # prompts.md, system-setup.md, development-notes.md
```

---

## Setup & Installation

### 1. Install dependencies
```bash
cd greedy-adventures
npm install
```

### 2. Configure Supabase
1. Create a new project in [Supabase](https://supabase.com/).
2. Open the **SQL Editor** and run [`database/migrations/001_init.sql`](database/migrations/001_init.sql).
3. Run [`database/seed.sql`](database/seed.sql) to populate verified destinations, experiences, packages, FAQs, and knowledge documents.
4. Copy your Project URL, `anon` key, and `service_role` key from **Project Settings -> API**.

### 3. Configure environment variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=gpt-4o-mini
```

### 4. Run the development server
```bash
npm run dev
```
Open `http://localhost:3000`.

---

## API Documentation

| Method & Path | Query / Body | Description |
|---|---|---|
| `GET /api/destinations` | — | List all destinations |
| `GET /api/packages` | `?destination=`, `?destinationId=`, `?category=`, `?q=` | List active skydiving packages & courses |
| `GET /api/packages/[id]` | `id` (UUID or slug) | Fetch single package details |
| `GET /api/experiences` | `?destinationId=` | List skydiving experiences & itineraries |
| `GET /api/media` | `?country=` | List verified photo & video reels |
| `GET /api/faqs` | `?category=`, `?destinationId=` | List verified FAQs |
| `GET /api/knowledge` | `?category=` | List verified terms, pricing & cancellation docs |
| `POST /api/bookings` | `{ packageId, customerName, customerEmail \| customerPhone, preferredDate, participants, confirmed: true }` | Validate & save a `pending` booking request |
| `GET /api/bookings/[id]` | `id` (UUID or `GA-YYYYMMDD-XXXX` reference) | Look up booking status |
| `POST /api/chat` | `{ messages: [...] }` | Streaming OpenAI assistant via Vercel AI SDK |

---

## Testing Instructions

### TypeScript, Lint & Production Build
```bash
npx tsc --noEmit
npm run lint
npm run build
```

### API Endpoint Verification (with dev server running on port 3000)
```bash
# Catalog endpoints
curl http://localhost:3000/api/destinations
curl http://localhost:3000/api/packages
curl http://localhost:3000/api/experiences
curl http://localhost:3000/api/media
curl http://localhost:3000/api/faqs
curl http://localhost:3000/api/knowledge

# Booking validation check (must reject when confirmed != true)
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"packageId":"a0000000-0000-4000-8000-000000000002","customerName":"Test User","customerEmail":"test@example.com","preferredDate":"2026-12-20","participants":2,"confirmed":false}'

# Confirmed booking request (requires Supabase env vars in .env.local)
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"packageId":"a0000000-0000-4000-8000-000000000002","customerName":"Test User","customerEmail":"test@example.com","preferredDate":"2026-12-20","participants":2,"confirmed":true}'
```

---

## Deploying on Vercel

1. Push the `greedy-adventures` repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/) (set **Root Directory** to `greedy-adventures` if deploying from the outer repo).
3. Add all environment variables from `.env.example` in Vercel **Project Settings -> Environment Variables**.
4. Deploy.
