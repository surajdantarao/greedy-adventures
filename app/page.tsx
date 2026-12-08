import { HomeClient } from "@/components/home/HomeClient";
import { getCatalogSnapshot } from "@/lib/services/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const catalog = await getCatalogSnapshot();

  return (
    <HomeClient
      destinations={catalog.destinations}
      experiences={catalog.experiences}
      packages={catalog.packages}
      faqs={catalog.faqs}
      reels={catalog.reels}
    />
  );
}
