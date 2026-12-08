export type BookingStatus = "pending" | "confirmed" | "rejected" | "cancelled";

export type PackageCategory = "tandem" | "course";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  country_code: string;
  tagline: string | null;
  description: string;
  altitude_summary: string | null;
  starting_price_label: string | null;
  image_url: string;
  is_active: boolean;
  created_at: string;
}

export interface Package {
  id: string;
  slug: string;
  destination_id: string;
  experience_id: string | null;
  name: string;
  tier_name: string | null;
  category: PackageCategory;
  description: string;
  price: number;
  currency: string;
  currency_symbol: string;
  altitude: string | null;
  duration: string | null;
  inclusions: string[];
  exclusions: string[];
  image_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  destination?: Destination;
}

export interface ExperienceItineraryStep {
  step: string;
  title: string;
  description: string;
}

export interface Experience {
  id: string;
  slug: string;
  destination_id: string;
  title: string;
  description: string;
  highlights: string[];
  itinerary: ExperienceItineraryStep[];
  image_url: string;
  video_url: string | null;
  poster_url: string | null;
  created_at: string;
  destination?: Destination;
}

export interface Faq {
  id: string;
  destination_id: string | null;
  question: string;
  answer: string;
  category: string;
  created_at: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  source_url: string;
  category: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  booking_reference: string;
  package_id: string;
  destination_id: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string | null;
  preferred_date: string;
  participants: number;
  unit_price: number;
  total_price: number;
  currency: string;
  status: BookingStatus;
  customer_confirmed_at: string;
  operator_confirmed_at: string | null;
  created_at: string;
  updated_at: string;
  package?: Package;
  destination?: Destination;
}
