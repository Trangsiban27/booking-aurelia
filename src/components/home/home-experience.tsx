"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "@/components/ui/toast";
import { authService } from "@/services/auth-service";
import {
  LOCATION_OPTIONS,
  SIGNATURE_SANCTUARIES,
  TIME_PREFERENCE_OPTIONS,
  type ConfirmedBooking,
  type SanctuaryVenue,
  type ServiceCategoryId,
} from "@/data/home-sanctuaries";
import { useAuthStore } from "@/stores/auth-store";
import { BookingsDrawerDialog } from "./bookings-drawer-dialog";
import { HomeCategoryStrip } from "./home-category-strip";
import { HomeFooter } from "./home-footer";
import { HomeHeroSearch } from "./home-hero-search";
import { HomeNavbar, type MobileNavTab } from "./home-navbar";
import { PractitionersBand } from "./practitioners-band";
import { QuickBookingDialog } from "./quick-booking-dialog";
import { VenueCard } from "./venue-card";

function matchesTimePreference(
  venue: SanctuaryVenue,
  preference: string
): boolean {
  if (preference === TIME_PREFERENCE_OPTIONS[0]) return true;
  if (preference.startsWith("Morning")) {
    return venue.slots.some((slot) => slot.period === "Morning");
  }
  if (preference.startsWith("Afternoon")) {
    return venue.slots.some((slot) => slot.period === "Afternoon");
  }
  if (preference.startsWith("Evening")) {
    return venue.slots.some((slot) => slot.period === "Evening");
  }
  return true;
}

/**
 * Interactive AURELIA Home Page orchestrating Hero Search, Category Filters,
 * Signature Sanctuaries, Quick-Booking Dialog, and Mobile Responsive navigation.
 */
export function HomeExperience() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const isSigningOut = useAuthStore((state) => state.isLoading);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);

  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string>(
    LOCATION_OPTIONS[0]
  );
  const [timePreference, setTimePreference] = useState<string>(
    TIME_PREFERENCE_OPTIONS[0]
  );
  const [showAllFeatured, setShowAllFeatured] = useState(false);

  const [savedVenueIds, setSavedVenueIds] = useState<string[]>([
    "lumina-botanical-spa",
  ]);
  const [activeMobileTab, setActiveMobileTab] =
    useState<MobileNavTab>("explore");
  const [bookingsDialogOpen, setBookingsDialogOpen] = useState(false);

  const [bookingModalState, setBookingModalState] = useState<{
    venue: SanctuaryVenue | null;
    initialTime: string | null;
  }>({ venue: null, initialTime: null });

  const [confirmedBookings, setConfirmedBookings] = useState<
    ConfirmedBooking[]
  >([]);

  const guestLabel =
    user?.fullName || user?.email || user?.phone || "Private Guest";

  const filteredVenues = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return SIGNATURE_SANCTUARIES.filter((venue) => {
      if (activeMobileTab === "saved" && !savedVenueIds.includes(venue.id)) {
        return false;
      }
      if (selectedCategory !== "all" && venue.categoryId !== selectedCategory) {
        return false;
      }
      if (
        selectedLocation !== LOCATION_OPTIONS[0] &&
        !selectedLocation.toLowerCase().includes(venue.location.toLowerCase())
      ) {
        return false;
      }
      if (!matchesTimePreference(venue, timePreference)) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = [
          venue.name,
          venue.categoryLabel,
          venue.treatmentTitle,
          venue.location,
          venue.specialistName,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [
    activeMobileTab,
    savedVenueIds,
    searchQuery,
    selectedCategory,
    selectedLocation,
    timePreference,
  ]);

  const displayedVenues =
    selectedCategory === "all" &&
    !searchQuery.trim() &&
    selectedLocation === LOCATION_OPTIONS[0] &&
    timePreference === TIME_PREFERENCE_OPTIONS[0] &&
    activeMobileTab !== "saved" &&
    !showAllFeatured
      ? filteredVenues.slice(0, 3)
      : filteredVenues;

  const handleToggleSave = (venueId: string) => {
    setSavedVenueIds((prev) => {
      const exists = prev.includes(venueId);
      const next = exists
        ? prev.filter((id) => id !== venueId)
        : [...prev, venueId];
      toast.add({
        title: exists
          ? "Removed from saved sanctuaries"
          : "Saved to your sanctuary list",
        type: "info",
      });
      return next;
    });
  };

  const handleOpenBooking = (venue: SanctuaryVenue, time: string) => {
    setBookingModalState({ venue, initialTime: time });
  };

  const handleConfirmBooking = ({
    venue,
    dateLabel,
    time,
  }: {
    venue: SanctuaryVenue;
    dateLabel: string;
    time: string;
  }) => {
    const newBooking: ConfirmedBooking = {
      id: `${venue.id}-${Date.now()}`,
      venueId: venue.id,
      venueName: venue.name,
      treatmentTitle: venue.treatmentTitle,
      dateLabel,
      time,
      priceUsd: venue.priceUsd,
      durationMin: venue.durationMin,
    };

    setConfirmedBookings((prev) => [newBooking, ...prev]);
    toast.add({
      title: `Reserved ${venue.name}`,
      description: `${dateLabel} at ${time} • Instant confirmation`,
      type: "success",
    });
  };

  const handleCancelBooking = (bookingId: string) => {
    setConfirmedBookings((prev) => prev.filter((item) => item.id !== bookingId));
    toast.add({
      title: "Appointment cancelled",
      type: "info",
    });
  };

  const handleSignOut = async () => {
    if (isSigningOut) return;

    setIsLoading(true);

    try {
      await authService.logout();
      toast.add({ title: "Signed out successfully.", type: "success" });
    } catch {
      toast.add({
        title: "Signed out locally.",
        description: "The server could not confirm the sign out.",
        type: "warning",
      });
    } finally {
      clearAuth();
      router.replace("/login");
    }
  };

  const handleSelectMobileTab = (tab: MobileNavTab) => {
    if (tab === "bookings") {
      setBookingsDialogOpen(true);
      return;
    }
    if (tab === "profile") {
      handleSignOut();
      return;
    }
    setActiveMobileTab(tab);
    document
      .getElementById("sanctuaries")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmitSearch = () => {
    setActiveMobileTab("explore");
    setShowAllFeatured(true);
    document
      .getElementById("sanctuaries")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex-1 bg-[#FAF7F2] text-[#1E1A17]">
      <HomeNavbar
        bookingCount={confirmedBookings.length}
        savedCount={savedVenueIds.length}
        activeMobileTab={activeMobileTab}
        guestLabel={guestLabel}
        isSigningOut={isSigningOut}
        onSelectMobileTab={handleSelectMobileTab}
        onOpenBookings={() => setBookingsDialogOpen(true)}
        onSignOut={handleSignOut}
        onShowFeedback={(message) =>
          toast.add({ title: message, type: "info" })
        }
      />

      <main>
        <HomeHeroSearch
          query={searchQuery}
          location={selectedLocation}
          timePreference={timePreference}
          onQueryChange={setSearchQuery}
          onLocationChange={setSelectedLocation}
          onTimePreferenceChange={setTimePreference}
          onSubmitSearch={handleSubmitSearch}
          onMobileBookNow={() =>
            handleOpenBooking(
              SIGNATURE_SANCTUARIES[0],
              SIGNATURE_SANCTUARIES[0].featuredSlot ?? "15:30"
            )
          }
        />

        <HomeCategoryStrip
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => {
            setSelectedCategory(category);
            setActiveMobileTab("explore");
          }}
        />

        {/* Signature Sanctuaries Grid */}
        <section
          id="sanctuaries"
          aria-labelledby="sanctuaries-heading"
          className="mx-auto max-w-[1280px] px-5 pt-9 md:px-6 md:pt-12 lg:px-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="sanctuaries-heading"
                className="font-serif text-[28px] md:text-[36px] font-medium leading-tight tracking-[-0.01em] text-[#1E1A17]"
              >
                {activeMobileTab === "saved"
                  ? "Saved Sanctuaries"
                  : "Signature Sanctuaries"}
              </h2>
              <p className="mt-1 text-xs md:text-sm text-[#6B625B]">
                Instant confirmation with curated wellness &amp; beauty partners
              </p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F1EAE0] px-3 py-1 text-[11px] font-medium text-[#4E6655] md:hidden">
                <MapPin className="size-3" aria-hidden="true" />
                <span>Ho Chi Minh City</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (activeMobileTab === "saved") {
                  setActiveMobileTab("explore");
                } else {
                  setShowAllFeatured((prev) => !prev);
                }
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E1A17] transition-colors hover:text-[#9E784F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E784F]"
            >
              <span>
                {activeMobileTab === "saved"
                  ? "Back to all"
                  : showAllFeatured
                    ? "Show top 3"
                    : "View all"}
              </span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {displayedVenues.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[#D7CEC2] bg-white px-6 py-12 text-center">
              <p className="font-serif text-2xl text-[#1E1A17]">
                No sanctuaries match your filter
              </p>
              <p className="mt-2 text-sm text-[#6B625B]">
                Try clearing your search keyword or switching back to All
                Services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setSelectedLocation(LOCATION_OPTIONS[0]);
                  setTimePreference(TIME_PREFERENCE_OPTIONS[0]);
                  setActiveMobileTab("explore");
                }}
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-[#1E1A17] px-6 text-xs font-semibold text-[#FAF7F2] hover:bg-[#332C27]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedVenues.map((venue) => {
                const latestConfirmed = confirmedBookings.find(
                  (item) => item.venueId === venue.id
                );
                return (
                  <VenueCard
                    key={venue.id}
                    venue={venue}
                    isSaved={savedVenueIds.includes(venue.id)}
                    selectedSlotForVenue={latestConfirmed?.time}
                    onToggleSave={handleToggleSave}
                    onSelectSlot={handleOpenBooking}
                  />
                );
              })}
            </div>
          )}
        </section>

        <PractitionersBand
          onExploreSpecialists={() => {
            setShowAllFeatured(true);
            setSelectedCategory("all");
            document
              .getElementById("sanctuaries")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </main>

      <HomeFooter
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setActiveMobileTab("explore");
          document
            .getElementById("sanctuaries")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        onSubscribeEmail={(email) =>
          toast.add({
            title: "Concierge updates enabled",
            description: `Private invitations will be sent to ${email}.`,
            type: "success",
          })
        }
        onShowFeedback={(message) =>
          toast.add({ title: message, type: "info" })
        }
      />

      <QuickBookingDialog
        venue={bookingModalState.venue}
        initialTime={bookingModalState.initialTime}
        onClose={() =>
          setBookingModalState({ venue: null, initialTime: null })
        }
        onConfirm={handleConfirmBooking}
      />

      <BookingsDrawerDialog
        open={bookingsDialogOpen}
        bookings={confirmedBookings}
        onClose={() => setBookingsDialogOpen(false)}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
