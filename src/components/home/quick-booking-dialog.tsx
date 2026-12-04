"use client";

import { Calendar, Clock, Star, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  BOOKING_DAYS,
  type SanctuaryVenue,
  type TimePeriod,
} from "@/data/home-sanctuaries";

interface QuickBookingDialogProps {
  venue: SanctuaryVenue | null;
  initialTime: string | null;
  onClose: () => void;
  onConfirm: (payload: {
    venue: SanctuaryVenue;
    dateLabel: string;
    time: string;
  }) => void;
}

const PERIOD_ORDER: readonly TimePeriod[] = ["Morning", "Afternoon", "Evening"];

interface QuickBookingBodyProps {
  venue: SanctuaryVenue;
  initialTime: string | null;
  titleId: string;
  onRequestClose: () => void;
  onConfirm: QuickBookingDialogProps["onConfirm"];
}

function QuickBookingBody({
  venue,
  initialTime,
  titleId,
  onRequestClose,
  onConfirm,
}: QuickBookingBodyProps) {
  const [selectedDayId, setSelectedDayId] = useState<string>(BOOKING_DAYS[1].id);
  const [selectedTime, setSelectedTime] = useState<string>(
    initialTime ?? venue.slots[0]?.time ?? "14:30"
  );
  const [arrivalNote, setArrivalNote] = useState("");

  const activeDay =
    BOOKING_DAYS.find((day) => day.id === selectedDayId) ?? BOOKING_DAYS[1];

  return (
    <div className="flex max-h-[88dvh] flex-col">
      {/* Drag handle on mobile */}
      <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
        <span className="h-1 w-10 rounded-full bg-[#D7CEC2]" />
      </div>

      {/* Modal Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E5DDD2] px-5 py-4 sm:px-6">
        <div>
          <h1
            id={titleId}
            className="font-serif text-[26px] font-medium leading-tight text-[#1E1A17]"
          >
            Select Date &amp; Time
          </h1>
          <p className="mt-0.5 text-xs text-[#6B625B]">
            Instant confirmation with {venue.specialistName}
          </p>
        </div>

        <button
          type="button"
          onClick={onRequestClose}
          aria-label="Close date and time selector"
          className="inline-flex size-9 items-center justify-center rounded-full bg-[#F1EAE0] text-[#1E1A17] transition-colors hover:bg-[#E5DDD2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
        {/* Venue Summary Strip */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5DDD2] bg-white p-3">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#F1EAE0]">
            <Image
              src={venue.image}
              alt={venue.imageAlt}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9E784F]">
              {venue.categoryLabel}
            </p>
            <p className="truncate text-sm font-semibold text-[#1E1A17]">
              {venue.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6B625B]">
              <span className="inline-flex items-center gap-1 text-[#1E1A17]">
                {venue.rating.toFixed(1)}
                <Star
                  className="size-3 fill-[#9E784F] text-[#9E784F]"
                  aria-hidden="true"
                />
              </span>
              <span aria-hidden="true">&bull;</span>
              <span className="truncate">{venue.treatmentTitle}</span>
            </p>
          </div>
        </div>

        {/* Horizontal Date Strip */}
        <div>
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#3E3833]">
            <Calendar className="size-3.5 text-[#9E784F]" aria-hidden="true" />
            <span>Select Day</span>
          </div>
          <div className="no-scrollbar grid grid-cols-6 gap-1.5">
            {BOOKING_DAYS.map((day) => {
              const isActive = day.id === selectedDayId;
              return (
                <button
                  key={day.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedDayId(day.id)}
                  className={`flex flex-col items-center justify-center rounded-2xl py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] ${
                    isActive
                      ? "bg-[#1E1A17] text-[#FAF7F2]"
                      : "border border-[#E5DDD2] bg-white text-[#1E1A17] hover:bg-[#F1EAE0]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-medium ${
                      isActive ? "text-[#FAF7F2]/80" : "text-[#6B625B]"
                    }`}
                  >
                    {day.dayName}
                  </span>
                  <span className="mt-0.5 text-sm font-semibold tabular-nums">
                    {day.dayNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Time Slots */}
        <div className="space-y-3.5">
          {PERIOD_ORDER.map((period) => {
            const slotsInPeriod = venue.slots.filter(
              (slot) => slot.period === period
            );
            if (slotsInPeriod.length === 0) return null;

            return (
              <div key={period}>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#6B625B]">
                  <Clock className="size-3.5 text-[#9E784F]" aria-hidden="true" />
                  <span>{period}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {slotsInPeriod.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`inline-flex min-h-10 items-center justify-center rounded-full border text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] ${
                          isSelected
                            ? "border-[#9E784F] bg-[#9E784F] text-[#FAF7F2]"
                            : "border-[#E5DDD2] bg-white text-[#1E1A17] hover:border-[#9E784F] hover:bg-[#F1EAE0]"
                        }`}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Pre-Arrival Note */}
        <div>
          <label
            htmlFor="quick-booking-note"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.09em] text-[#3E3833]"
          >
            Pre-Arrival Preference (Optional)
          </label>
          <input
            id="quick-booking-note"
            type="text"
            value={arrivalNote}
            onChange={(e) => setArrivalNote(e.target.value)}
            placeholder="Herbal tea temperature, pressure level..."
            className="aurelia-input min-h-11 w-full rounded-xl border border-[#E5DDD2] bg-white px-3.5 text-sm text-[#1E1A17] placeholder:text-[#6B625B]/65"
          />
        </div>
      </div>

      {/* Sticky Bottom Confirm Bar */}
      <div className="flex items-center justify-between gap-4 border-t border-[#E5DDD2] bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:rounded-b-[24px] sm:px-6">
        <div>
          <p className="text-sm font-semibold tabular-nums text-[#1E1A17]">
            ${venue.priceUsd} &bull; {venue.durationMin} min
          </p>
          <p className="text-xs text-[#6B625B]">
            {activeDay.fullLabel} at {selectedTime}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onConfirm({
              venue,
              dateLabel: activeDay.fullLabel,
              time: selectedTime,
            });
            onRequestClose();
          }}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1E1A17] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
        >
          Confirm Slot
        </button>
      </div>
    </div>
  );
}

/**
 * Native modal <dialog> rendered as a rounded bottom sheet on mobile
 * and centered concierge card on desktop, with scroll containment and light-dismiss.
 */
export function QuickBookingDialog({
  venue,
  initialTime,
  onClose,
  onConfirm,
}: QuickBookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (venue) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [venue]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    let cleanupBackdrop: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupBackdrop?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="aurelia-dialog fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-none rounded-t-[24px] border border-[#E5DDD2] bg-[#FAF7F2] p-0 text-[#1E1A17] shadow-[0_24px_64px_rgba(30,26,23,0.22)] sm:inset-0 sm:m-auto sm:max-w-[440px] sm:rounded-[24px]"
    >
      {venue ? (
        <QuickBookingBody
          key={`${venue.id}-${initialTime ?? "default"}`}
          venue={venue}
          initialTime={initialTime}
          titleId={titleId}
          onRequestClose={() => dialogRef.current?.close()}
          onConfirm={onConfirm}
        />
      ) : null}
    </dialog>
  );
}
