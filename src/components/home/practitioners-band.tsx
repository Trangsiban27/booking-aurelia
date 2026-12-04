"use client";

import Image from "next/image";

interface PractitionersBandProps {
  onExploreSpecialists: () => void;
}

const BOOKING_STEPS = [
  { num: "01", label: "Choose Treatment" },
  { num: "02", label: "Select Live Time Slot" },
  { num: "03", label: "Seamless Arrival" },
] as const;

/**
 * Warm Sand (#F1EAE0) split editorial section highlighting vetted master specialists.
 */
export function PractitionersBand({
  onExploreSpecialists,
}: PractitionersBandProps) {
  return (
    <section
      id="specialists"
      aria-labelledby="specialists-heading"
      className="mt-14 bg-[#F1EAE0] py-12 md:mt-20 md:py-16"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-5 md:grid-cols-2 md:gap-12 md:px-6 lg:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E5DDD2]">
          <Image
            src="/images/practitioner-editorial.jpg"
            alt="Calm wellness specialist reviewing bespoke pre-arrival consultation notes in sunlit studio"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="space-y-5">
          <h2
            id="specialists-heading"
            className="font-serif text-[30px] md:text-[38px] font-medium leading-[1.14] tracking-[-0.01em] text-[#1E1A17]"
          >
            Book Directly with Master Practitioners
          </h2>

          <p className="max-w-lg text-sm md:text-base leading-relaxed text-[#6B625B]">
            Connect seamlessly with vetted specialists in private sanctuaries.
            Enjoy live calendar confirmation and tailored pre-arrival notes.
          </p>

          <ol className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-xs md:text-sm font-medium text-[#1E1A17]">
            {BOOKING_STEPS.map((step) => (
              <li key={step.num} className="flex items-center gap-2">
                <span className="font-semibold tabular-nums text-[#9E784F]">
                  {step.num}
                </span>
                <span>{step.label}</span>
              </li>
            ))}
          </ol>

          <div className="pt-1">
            <button
              type="button"
              onClick={onExploreSpecialists}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1E1A17] px-7 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#332C27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] active:translate-y-px"
            >
              Explore Specialists
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
