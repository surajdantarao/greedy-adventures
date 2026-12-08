import type {
  Booking,
  Destination,
  Experience,
  Faq,
  KnowledgeDocument,
  Package,
} from "./database";

export interface ApiErrorResponse {
  error: string;
  details?: unknown;
}

export interface MediaItem {
  id: string;
  type: "image" | "video";
  title: string;
  caption: string;
  country_name: string;
  country_code: string;
  url: string;
  poster_url?: string | null;
}

export interface BookingSummary {
  package_id: string;
  package_name: string;
  tier_name: string | null;
  destination_id: string;
  destination_name: string;
  country: string;
  preferred_date: string;
  participants: number;
  unit_price: number;
  total_price: number;
  currency: string;
  currency_symbol: string;
  payment_note: string;
}

export interface BookingCreateResponse {
  booking: Booking;
  summary: BookingSummary;
  notice: string;
}

export interface CatalogData {
  destinations: Destination[];
  packages: Package[];
  experiences: Experience[];
  faqs: Faq[];
  knowledge: KnowledgeDocument[];
  reels: MediaItem[];
}
