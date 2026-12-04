"use client";

import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import type { FormEvent } from "react";
import {
  LOCATION_OPTIONS,
  TIME_PREFERENCE_OPTIONS,
} from "@/data/home-sanctuaries";

interface HomeHeroSearchProps {
  query: string;
  location: string;
  timePreference: string;
  onQueryChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onTimePreferenceChange: (value: string) => void;
  onSubmitSearch: () => void;
  onMobileBookNow: () => void;
}

/**
 * Editorial sanctuary hero banner paired with the overlapping 4-part desktop
 * booking search pill and compact mobile hero card.
 */
export function HomeHeroSearch({
  query,
  location,
  timePreference,
  onQueryChange,
  onLocationChange,
  onTimePreferenceChange,
  onSubmitSearch,
  onMobileBookNow,
}: HomeHeroSearchProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitSearch();
  };

  return (
    <section aria-label="Search curated appointments">
      {/* Desktop Hero Banner & Overlapping Floating Search Pill */}
      <div className="relative hidden md:block">
        <div className="relative h-[460px] lg:h-[510px] w-full overflow-hidden bg-[#1E1A17]">
          <Image
            src="/images/home-hero.jpg"
            alt="Sunlit luxury architectural spa sanctuary with travertine columns and reflection pool"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E1A17]/90 via-[#1E1A17]/60 to-[#1E1A17]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1E1A17]/55 via-transparent to-[#1E1A17]/55"
          />

          <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-center px-6 pt-10 pb-14 lg:px-10">
            <h1 className="max-w-xl font-serif text-[46px] lg:text-[56px] font-medium leading-[1.08] tracking-[-0.02em] text-[#FAF7F2]">
              Curated Moments
              <br />
              of Calm &amp; Care
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#FAF7F2]/85">
              Book bespoke spa rituals, aesthetic clinics, and private studios
              instantly.
            </p>
          </div>
        </div>

        {/* Floating Horizontal Pill Booking Search Bar */}
        <div className="relative z-20 mx-auto -mt-10 max-w-[1040px] px-6 lg:px-10">
          <search>
            <form
              onSubmit={handleFormSubmit}
              className="grid grid-cols-[1.25fr_1fr_1fr_auto] items-center rounded-full border border-[#E5DDD2] bg-white p-2 pl-7 shadow-[0_16px_40px_rgba(30,26,23,0.10)]"
            >
              <div className="flex flex-col pr-4">
                <label
                  htmlFor="home-search-service"
                  className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B625B]"
                >
                  Service
                </label>
                <input
                  id="home-search-service"
                  name="service"
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Spa, Facial, Hair Salon..."
                  className="mt-0.5 w-full bg-transparent text-sm font-medium text-[#1E1A17] placeholder:text-[#6B625B]/75 focus:outline-none"
                />
              </div>

              <div className="relative flex flex-col border-l border-[#E5DDD2] px-5">
                <label
                  htmlFor="home-search-location"
                  className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B625B]"
                >
                  Location
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="home-search-location"
                    name="location"
                    value={location}
                    onChange={(e) => onLocationChange(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-medium text-[#1E1A17] focus:outline-none"
                  >
                    {LOCATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 size-3.5 text-[#6B625B]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="relative flex flex-col border-l border-[#E5DDD2] px-5">
                <label
                  htmlFor="home-search-time"
                  className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B625B]"
                >
                  Date &amp; Time
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="home-search-time"
                    name="timePreference"
                    value={timePreference}
                    onChange={(e) => onTimePreferenceChange(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-medium text-[#1E1A17] focus:outline-none"
                  >
                    {TIME_PREFERENCE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 size-3.5 text-[#6B625B]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#9E784F] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#84613D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1A17] active:translate-y-px"
              >
                <span>Find Slots</span>
                <Search className="size-4" aria-hidden="true" />
              </button>
            </form>
          </search>
        </div>
      </div>

      {/* Mobile Compact Search Trigger & Hero Card */}
      <div className="space-y-4 px-5 pt-4 md:hidden">
        <search>
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 rounded-full border border-[#E5DDD2] bg-white p-1.5 pl-4 shadow-[0_6px_20px_rgba(30,26,23,0.06)]"
          >
            <input
              type="search"
              aria-label="Search spa, salon, clinic and time"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search spa, salon, clinic & time..."
              className="min-w-0 flex-1 bg-transparent text-sm text-[#1E1A17] placeholder:text-[#6B625B]/80 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Filter and search slots"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#9E784F] text-[#FAF7F2] transition-colors hover:bg-[#84613D]"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
            </button>
          </form>
        </search>

        <div className="relative flex min-h-[290px] flex-col items-center justify-end overflow-hidden rounded-2xl bg-[#1E1A17] p-6 text-center">
          <Image
            src="/images/auth-sanctuary.jpg"
            alt="Warm sunlit architectural wellness sanctuary"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1A17]/85 via-[#1E1A17]/25 to-transparent"
          />
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="font-serif text-[32px] font-medium leading-tight text-[#FAF7F2]">
              Moments of Calm
            </h1>
            <button
              type="button"
              onClick={onMobileBookNow}
              className="mt-3.5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#9E784F] px-7 text-sm font-semibold text-[#FAF7F2] shadow-sm transition-colors hover:bg-[#84613D] active:translate-y-px"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
