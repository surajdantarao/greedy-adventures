"use client";

import React, { useState } from "react";
import type {
  Booking,
  Destination,
  Experience,
  Faq,
  Package,
} from "@/types/database";
import type { MediaItem } from "@/types/api";
import { HeroSection } from "@/components/home/HeroSection";
import { DestinationsRail } from "@/components/home/DestinationsRail";
import { WhySection } from "@/components/home/WhySection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { LearnSection } from "@/components/home/LearnSection";
import { ReelsGallery } from "@/components/home/ReelsGallery";
import { BlogSection } from "@/components/home/BlogSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { PackageDetailModal } from "@/components/packages/PackageDetailModal";
import { BookingModal } from "@/components/booking/BookingModal";
import { BookingLookupModal } from "@/components/booking/BookingLookupModal";
import { CallbackModal } from "@/components/home/CallbackModal";
import { ChatWidget } from "@/components/chat/ChatWidget";

interface HomeClientProps {
  destinations: Destination[];
  experiences: Experience[];
  packages: Package[];
  faqs: Faq[];
  reels: MediaItem[];
}

export function HomeClient({
  destinations,
  experiences,
  packages,
  faqs,
  reels,
}: HomeClientProps) {
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [inspectedExperience, setInspectedExperience] =
    useState<Experience | null>(null);
  const [bookingPackage, setBookingPackage] = useState<Package | null>(null);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);

  function handleBookingCreated(booking: Booking) {
    setRecentBookings((prev) => [booking, ...prev]);
  }

  return (
    <>
      <HeroSection
        onOpenBookings={() => setBookingsOpen(true)}
        onOpenContact={() => setCallbackOpen(true)}
      />

      <main id="main">
        <DestinationsRail
          destinations={destinations}
          selectedDestinationId={selectedDestination?.id ?? null}
          onSelectDestination={setSelectedDestination}
        />

        <WhySection />

        <ExperiencesSection
          destinations={destinations}
          experiences={experiences}
          packages={packages}
          selectedDestination={selectedDestination}
          onClearDestination={() => setSelectedDestination(null)}
          onSelectPackage={(pkg) => setBookingPackage(pkg)}
          onInspectExperience={(exp) => setInspectedExperience(exp)}
        />

        <LearnSection
          destinations={destinations}
          experiences={experiences}
          packages={packages}
          onSelectPackage={(pkg) => setBookingPackage(pkg)}
          onInspectExperience={(exp) => setInspectedExperience(exp)}
        />

        <ReelsGallery reels={reels} />

        <BlogSection />

        <FaqSection faqs={faqs} />

        <ContactSection
          onOpenChat={() => setChatOpen(true)}
          onOpenCallback={() => setCallbackOpen(true)}
        />
      </main>

      <Footer
        destinations={destinations}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        onOpenContact={() => setCallbackOpen(true)}
        onOpenBookings={() => setBookingsOpen(true)}
      />

      <PackageDetailModal
        experience={inspectedExperience}
        destination={destinations.find(
          (d) => d.id === inspectedExperience?.destination_id
        )}
        packages={packages}
        onClose={() => setInspectedExperience(null)}
        onSelectPackage={(pkg) => setBookingPackage(pkg)}
      />

      <BookingModal
        selectedPackage={bookingPackage}
        destination={destinations.find(
          (d) => d.id === bookingPackage?.destination_id
        )}
        onClose={() => setBookingPackage(null)}
        onSuccess={handleBookingCreated}
      />

      <BookingLookupModal
        open={bookingsOpen}
        onClose={() => setBookingsOpen(false)}
        recentBookings={recentBookings}
      />

      <CallbackModal
        open={callbackOpen}
        onClose={() => setCallbackOpen(false)}
        destinations={destinations}
        onSwitchToChat={() => setChatOpen(true)}
      />

      <ChatWidget
        open={chatOpen}
        onOpenChange={setChatOpen}
        destinations={destinations}
        packages={packages}
        onBookingCreated={handleBookingCreated}
      />
    </>
  );
}
