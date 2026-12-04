"use client";

import { CalendarCheck2, Trash2, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import type { ConfirmedBooking } from "@/data/home-sanctuaries";

interface BookingsDrawerDialogProps {
  open: boolean;
  bookings: readonly ConfirmedBooking[];
  onClose: () => void;
  onCancelBooking: (bookingId: string) => void;
}

/**
 * Native modal <dialog> listing the guest's reserved appointments from this session.
 */
export function BookingsDrawerDialog({
  open,
  bookings,
  onClose,
  onCancelBooking,
}: BookingsDrawerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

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
        if (pressedOutside && isOutside(e)) dialog.close();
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
      className="aurelia-dialog fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-none rounded-t-[24px] border border-[#E5DDD2] bg-[#FAF7F2] p-0 text-[#1E1A17] shadow-[0_24px_64px_rgba(30,26,23,0.22)] sm:inset-0 sm:m-auto sm:max-w-[480px] sm:rounded-[24px]"
    >
      <div className="flex max-h-[82dvh] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-[#E5DDD2] px-6 py-4">
          <div>
            <h1
              id={titleId}
              className="font-serif text-[26px] font-medium leading-tight text-[#1E1A17]"
            >
              My Bookings
            </h1>
            <p className="mt-0.5 text-xs text-[#6B625B]">
              Confirmed reservations and live time slots
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close bookings overview"
            className="inline-flex size-9 items-center justify-center rounded-full bg-[#F1EAE0] text-[#1E1A17] transition-colors hover:bg-[#E5DDD2]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          {bookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D7CEC2] bg-white px-5 py-10 text-center">
              <CalendarCheck2
                className="mx-auto size-8 text-[#9E784F]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-semibold text-[#1E1A17]">
                No upcoming appointments yet
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#6B625B]">
                Select any time-slot pill on a sanctuary card to reserve your
                private moment instantly.
              </p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5DDD2] bg-white p-4"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center rounded-full bg-[#4E6655]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4E6655]">
                    Confirmed
                  </span>
                  <p className="text-sm font-semibold text-[#1E1A17]">
                    {booking.venueName}
                  </p>
                  <p className="text-xs text-[#6B625B]">
                    {booking.treatmentTitle}
                  </p>
                  <p className="text-xs font-medium tabular-nums text-[#3E3833]">
                    {booking.dateLabel} at {booking.time} &bull; $
                    {booking.priceUsd} ({booking.durationMin} min)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCancelBooking(booking.id)}
                  aria-label={`Cancel booking at ${booking.venueName}`}
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[#6B625B] transition-colors hover:bg-[#FDF6F5] hover:text-[#B44C43]"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
