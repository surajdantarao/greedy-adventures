import { getSupabaseAdmin } from "@/lib/supabase/server";
import {
  VERIFIED_DESTINATIONS,
  VERIFIED_EXPERIENCES,
  VERIFIED_FAQS,
  VERIFIED_KNOWLEDGE_DOCS,
  VERIFIED_PACKAGES,
  VERIFIED_REELS,
} from "@/lib/data/verified-catalog";
import type {
  Destination,
  Experience,
  Faq,
  KnowledgeDocument,
  Package,
} from "@/types/database";
import type { CatalogData, MediaItem } from "@/types/api";

export async function listDestinations(): Promise<Destination[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      return data as Destination[];
    }
  }
  return VERIFIED_DESTINATIONS;
}

export async function listPackages(filters?: {
  destinationId?: string;
  destinationSlug?: string;
  category?: string;
  query?: string;
}): Promise<Package[]> {
  const destinations = await listDestinations();
  const destMap = new Map(destinations.map((d) => [d.id, d]));

  let packages: Package[] = VERIFIED_PACKAGES;
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("is_active", true)
      .order("price", { ascending: true });
    if (!error && data && data.length > 0) {
      packages = data as Package[];
    }
  }

  let hydrated = packages
    .filter((p) => p.is_active)
    .map((p) => ({
      ...p,
      price: Number(p.price),
      inclusions: Array.isArray(p.inclusions) ? p.inclusions : [],
      exclusions: Array.isArray(p.exclusions) ? p.exclusions : [],
      destination: destMap.get(p.destination_id),
    }));

  if (filters?.destinationId) {
    hydrated = hydrated.filter(
      (p) => p.destination_id === filters.destinationId
    );
  }
  if (filters?.destinationSlug) {
    const slugLower = filters.destinationSlug.toLowerCase();
    hydrated = hydrated.filter(
      (p) =>
        p.destination?.slug.toLowerCase() === slugLower ||
        p.destination?.name.toLowerCase().includes(slugLower) ||
        p.destination?.country.toLowerCase().includes(slugLower)
    );
  }
  if (filters?.category) {
    hydrated = hydrated.filter((p) => p.category === filters.category);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    hydrated = hydrated.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.tier_name ?? "").toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.destination?.name ?? "").toLowerCase().includes(q) ||
        (p.destination?.country ?? "").toLowerCase().includes(q)
    );
  }

  return hydrated;
}

export async function getPackageById(idOrSlug: string): Promise<Package | null> {
  const packages = await listPackages();
  return (
    packages.find((p) => p.id === idOrSlug || p.slug === idOrSlug) ?? null
  );
}

export async function listExperiences(filters?: {
  destinationId?: string;
}): Promise<Experience[]> {
  const destinations = await listDestinations();
  const destMap = new Map(destinations.map((d) => [d.id, d]));

  let experiences: Experience[] = VERIFIED_EXPERIENCES;
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      experiences = data as Experience[];
    }
  }

  let hydrated = experiences.map((e) => ({
    ...e,
    highlights: Array.isArray(e.highlights) ? e.highlights : [],
    itinerary: Array.isArray(e.itinerary) ? e.itinerary : [],
    destination: destMap.get(e.destination_id),
  }));

  if (filters?.destinationId) {
    hydrated = hydrated.filter(
      (e) => e.destination_id === filters.destinationId
    );
  }

  return hydrated;
}

export async function listFaqs(filters?: {
  category?: string;
  destinationId?: string;
}): Promise<Faq[]> {
  let faqs: Faq[] = VERIFIED_FAQS;
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      faqs = data as Faq[];
    }
  }

  if (filters?.category) {
    const c = filters.category.toLowerCase();
    faqs = faqs.filter((f) => f.category.toLowerCase() === c);
  }
  if (filters?.destinationId) {
    faqs = faqs.filter((f) => f.destination_id === filters.destinationId);
  }

  return faqs;
}

export async function listKnowledgeDocuments(
  category?: string
): Promise<KnowledgeDocument[]> {
  let docs: KnowledgeDocument[] = VERIFIED_KNOWLEDGE_DOCS;
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("knowledge_documents")
      .select("*")
      .order("updated_at", { ascending: false });
    if (!error && data && data.length > 0) {
      docs = data as KnowledgeDocument[];
    }
  }

  if (category) {
    const c = category.toLowerCase();
    docs = docs.filter((d) => d.category.toLowerCase() === c);
  }

  return docs;
}

export async function listMedia(filters?: {
  country?: string;
}): Promise<{ reels: MediaItem[]; images: MediaItem[] }> {
  const [destinations, experiences] = await Promise.all([
    listDestinations(),
    listExperiences(),
  ]);

  let reels = VERIFIED_REELS;
  let images: MediaItem[] = [
    ...destinations.map((d) => ({
      id: `dest-${d.slug}`,
      type: "image" as const,
      title: `${d.name}, ${d.country}`,
      caption: d.tagline || d.description,
      country_name: d.country,
      country_code: d.country_code,
      url: d.image_url,
    })),
    ...experiences.map((e) => ({
      id: `exp-${e.slug}`,
      type: "image" as const,
      title: e.title,
      caption: e.description,
      country_name: e.destination?.country ?? "",
      country_code: e.destination?.country_code ?? "th",
      url: e.image_url,
    })),
  ];

  if (filters?.country) {
    const q = filters.country.toLowerCase();
    reels = reels.filter(
      (r) =>
        r.country_name.toLowerCase().includes(q) ||
        r.country_code.toLowerCase() === q
    );
    images = images.filter(
      (i) =>
        i.country_name.toLowerCase().includes(q) ||
        i.title.toLowerCase().includes(q)
    );
  }

  return { reels, images };
}

export async function getCatalogSnapshot(): Promise<CatalogData> {
  const [destinations, packages, experiences, faqs, knowledge, media] =
    await Promise.all([
      listDestinations(),
      listPackages(),
      listExperiences(),
      listFaqs(),
      listKnowledgeDocuments(),
      listMedia(),
    ]);

  return {
    destinations,
    packages,
    experiences,
    faqs,
    knowledge,
    reels: media.reels,
  };
}
