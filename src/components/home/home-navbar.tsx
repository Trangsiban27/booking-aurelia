"use client";

import {
  Bookmark,
  CalendarDays,
  Compass,
  LogOut,
  Menu,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export type MobileNavTab = "explore" | "saved" | "bookings" | "profile";

interface HomeNavbarProps {
  bookingCount: number;
  savedCount: number;
  activeMobileTab: MobileNavTab;
  guestLabel: string;
  isSigningOut: boolean;
  onSelectMobileTab: (tab: MobileNavTab) => void;
  onOpenBookings: () => void;
  onSignOut: () => void;
  onShowFeedback: (message: string) => void;
}

const PRIMARY_LINKS = [
  { label: "Experiences", href: "#categories" },
  { label: "Sanctuaries", href: "#sanctuaries" },
  { label: "Specialists", href: "#specialists" },
  { label: "Journal", href: "#concierge-updates" },
] as const;

/**
 * Responsive site navigation: overlay editorial header on desktop,
 * native popover menu + sticky bottom tab bar on mobile.
 */
export function HomeNavbar({
  bookingCount,
  savedCount,
  activeMobileTab,
  guestLabel,
  isSigningOut,
  onSelectMobileTab,
  onOpenBookings,
  onSignOut,
  onShowFeedback,
}: HomeNavbarProps) {
  const mobileMenuRef = useRef<HTMLUListElement>(null);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.hidePopover?.();
  };

  return (
    <>
      {/* Desktop Header overlaid over Hero */}
      <header className="absolute inset-x-0 top-0 z-20 hidden md:block">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 lg:px-10">
          <Link
            href="/home"
            aria-current="page"
            className="font-serif text-[26px] font-medium tracking-[0.14em] uppercase text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
          >
            AURELIA
          </Link>

          <nav aria-label="Primary">
            <ul className="flex items-center gap-7 text-sm font-medium text-[#FAF7F2]/90">
              {PRIMARY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="py-1.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 text-sm">
            <button
              type="button"
              onClick={() =>
                onShowFeedback(
                  "Partner venue onboarding preview — contact concierge@aurelia.com to list your studio."
                )
              }
              className="hidden lg:inline-flex py-1.5 font-medium text-[#FAF7F2]/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]"
            >
              List Venue
            </button>

            <button
              type="button"
              onClick={onSignOut}
              disabled={isSigningOut}
              title={`Signed in as ${guestLabel}`}
              className="inline-flex items-center gap-1.5 py-1.5 font-medium text-[#FAF7F2]/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              <span>{isSigningOut ? "Signing Out..." : "Sign Out"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBookings}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#FAF7F2]/55 bg-[#1E1A17]/35 px-4 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors hover:border-[#FAF7F2] hover:bg-[#1E1A17]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>My Bookings</span>
              {bookingCount > 0 ? (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#9E784F] text-[11px] font-semibold tabular-nums text-[#FAF7F2]">
                  {bookingCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#E5DDD2]/70 bg-[#FAF7F2]/95 px-4 backdrop-blur-md md:hidden">
        <nav aria-label="Primary mobile" className="relative">
          <button
            type="button"
            popoverTarget="mobile-home-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-home-menu"
            aria-label="Open menu"
            className="inline-flex size-10 items-center justify-center rounded-full text-[#1E1A17] transition-colors hover:bg-[#F1EAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>

          <ul
            ref={mobileMenuRef}
            id="mobile-home-menu"
            popover="auto"
            className="m-0 mt-2 ml-4 w-60 rounded-2xl border border-[#E5DDD2] bg-white p-2 text-sm text-[#1E1A17] shadow-[0_16px_40px_rgba(30,26,23,0.14)]"
          >
            {PRIMARY_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-11 items-center rounded-xl px-3.5 font-medium transition-colors hover:bg-[#F1EAE0]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="my-1 border-t border-[#E5DDD2]" aria-hidden="true" />
            <li>
              <button
                type="button"
                onClick={onSignOut}
                disabled={isSigningOut}
                className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3.5 text-left font-medium text-[#B44C43] transition-colors hover:bg-[#FDF6F5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogOut className="size-4" aria-hidden="true" />
                <span>{isSigningOut ? "Signing Out..." : `Sign Out (${guestLabel})`}</span>
              </button>
            </li>
          </ul>
        </nav>

        <Link
          href="/home"
          aria-current="page"
          className="font-serif text-[22px] font-medium tracking-[0.15em] uppercase text-[#1E1A17]"
        >
          AURELIA
        </Link>

        <button
          type="button"
          onClick={() => onSelectMobileTab("profile")}
          aria-label="Account and sign out"
          className="inline-flex size-10 items-center justify-center rounded-full text-[#1E1A17] transition-colors hover:bg-[#F1EAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
        >
          <User className="size-5" aria-hidden="true" />
        </button>
      </header>

      {/* Mobile Sticky Bottom Tab Navigation */}
      <nav
        aria-label="Mobile sections"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5DDD2] bg-[#FAF7F2]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-4">
          {(
            [
              { id: "explore", label: "Explore", icon: Compass, count: 0 },
              { id: "saved", label: "Saved", icon: Bookmark, count: savedCount },
              {
                id: "bookings",
                label: "Bookings",
                icon: CalendarDays,
                count: bookingCount,
              },
              { id: "profile", label: "Profile", icon: User, count: 0 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeMobileTab === tab.id;
            return (
              <li key={tab.id}>
                <button
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectMobileTab(tab.id)}
                  className={`relative flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E784F] ${
                    isActive ? "text-[#1E1A17]" : "text-[#6B625B]"
                  }`}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-0.5 w-8 rounded-full bg-[#9E784F]"
                    />
                  ) : null}
                  <span className="relative">
                    <Icon
                      className={`size-[18px] ${
                        isActive ? "stroke-[2.2]" : "stroke-[1.75]"
                      }`}
                      aria-hidden="true"
                    />
                    {tab.count > 0 ? (
                      <span className="absolute -right-2 -top-1.5 inline-flex size-4 items-center justify-center rounded-full bg-[#9E784F] text-[10px] font-semibold tabular-nums text-[#FAF7F2]">
                        {tab.count}
                      </span>
                    ) : null}
                  </span>
                  <span>{tab.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
