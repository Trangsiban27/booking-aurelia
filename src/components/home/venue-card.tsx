"use client";

import { Bookmark, Star } from "lucide-react";
import Image from "next/image";
import type { SanctuaryVenue } from "@/data/home-sanctuaries";

interface VenueCardProps {
  venue: SanctuaryVenue;
  isSaved: boolean;
  selectedSlotForVenue?: string;
  onToggleSave: (venueId: string) => void;
  onSelectSlot: (venue: SanctuaryVenue, time: string) => void;
}

/**
 * Signature sanctuary card displaying photography, rating, tabular pricing,
 * bookmark state, and live clickable time-slot pills.
 */
export function VenueCard({
  venue,
  isSaved,
  selectedSlotForVenue,
  onToggleSave,
  onSelectSlot,
}: VenueCardProps) {
  const visibleSlots = venue.slots.slice(0, 3);
  const highlightedTime = selectedSlotForVenue ?? venue.featuredSlot;

  return (
    <article className="flex flex-col rounded-2xl border border-[#E5DDD2] bg-white p-3.5 transition-shadow hover:shadow-[0_12px_30px_rgba(30,26,23,0.06)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F1EAE0]">
        <Image
          src={venue.image}
          alt={venue.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#F1EAE0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C534B]">
          {venue.categoryLabel}
        </span>

        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${venue.name} from saved` : `Save ${venue.name}`}
          onClick={() => onToggleSave(venue.id)}
          className={`inline-flex size-8 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] ${
            isSaved
              ? "bg-[#F5EDE2] text-[#9E784F]"
              : "text-[#6B625B] hover:bg-[#F1EAE0] hover:text-[#1E1A17]"
          }`}
        >
          <Bookmark
            className={`size-4 ${isSaved ? "fill-[#9E784F]" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <h3 className="mt-2 text-[19px] font-semibold leading-snug text-[#1E1A17]">
        {venue.name}
      </h3>

      <div className="mt-1 flex items-baseline justify-between gap-2 text-[13px] text-[#6B625B]">
        <span className="flex items-center gap-1 truncate">
          <span>{venue.location}</span>
          <span aria-hidden="true">&bull;</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-[#3E3833]">
            <span>{venue.rating.toFixed(1)}</span>
            <Star
              className="size-3.5 fill-[#9E784F] text-[#9E784F]"
              aria-hidden="true"
            />
            <span className="text-[#6B625B]">({venue.reviewCount})</span>
          </span>
        </span>

        <span className="shrink-0 font-semibold tabular-nums text-[#1E1A17]">
          ${venue.priceUsd}{" "}
          <span className="font-normal text-[#6B625B]">/ {venue.durationMin} min</span>
        </span>
      </div>

      <div
        role="group"
        aria-label={`Available time slots for ${venue.name}`}
        className="mt-4 grid grid-cols-3 gap-2"
      >
        {visibleSlots.map((slot) => {
          const isHighlighted = highlightedTime === slot.time;
          return (
            <button
              key={slot.time}
              type="button"
              onClick={() => onSelectSlot(venue, slot.time)}
              className={`inline-flex min-h-9 items-center justify-center rounded-full border px-2 text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] ${
                isHighlighted
                  ? "border-[#9E784F] bg-[#9E784F] text-[#FAF7F2] hover:bg-[#84613D]"
                  : "border-[#E5DDD2] bg-white text-[#1E1A17] hover:border-[#9E784F] hover:bg-[#F1EAE0]"
              }`}
            >
              {slot.time}
            </button>
          );
        })}
      </div>
    </article>
  );
}
