"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ServiceCategoryId } from "@/data/home-sanctuaries";

interface HomeFooterProps {
  onSelectCategory: (category: ServiceCategoryId) => void;
  onSubscribeEmail: (email: string) => void;
  onShowFeedback: (message: string) => void;
}

/**
 * Deep Espresso (#1E1A17) luxury 4-column footer with concierge newsletter sign-up.
 */
export function HomeFooter({
  onSelectCategory,
  onSubscribeEmail,
  onShowFeedback,
}: HomeFooterProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    onSubscribeEmail(trimmed);
    setEmail("");
  };

  return (
    <footer
      id="concierge-updates"
      className="bg-[#1E1A17] pt-14 pb-24 text-[#FAF7F2] md:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_repeat(4,minmax(0,1fr))_1.5fr] md:gap-8">
          <div>
            <p className="font-serif text-2xl font-medium tracking-[0.16em] uppercase text-[#C9A67D]">
              AURELIA
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#FAF7F2]/65">
              Private Wellness &amp; Appointment Concierge.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-[#FAF7F2]">Services</p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory("spa")}
                  className="transition-colors hover:text-white"
                >
                  Spa &amp; Wellness
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory("salon")}
                  className="transition-colors hover:text-white"
                >
                  Hair &amp; Beauty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory("clinic")}
                  className="transition-colors hover:text-white"
                >
                  Private Clinics
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-[#FAF7F2]">Venues</p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <a href="#sanctuaries" className="transition-colors hover:text-white">
                  District 1
                </a>
              </li>
              <li>
                <a href="#sanctuaries" className="transition-colors hover:text-white">
                  Thao Dien
                </a>
              </li>
              <li>
                <a href="#sanctuaries" className="transition-colors hover:text-white">
                  Central
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-[#FAF7F2]">Concierge</p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <a href="#sanctuaries" className="transition-colors hover:text-white">
                  Private Booking
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowFeedback(
                      "AURELIA Membership concierge preview — priority slots unlocked for members."
                    )
                  }
                  className="transition-colors hover:text-white"
                >
                  Membership
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-[#FAF7F2]">Support</p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowFeedback(
                      "Concierge Help Center preview — instant rescheduling available up to 4 hours prior."
                    )
                  }
                  className="transition-colors hover:text-white"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowFeedback(
                      "Reach AURELIA Concierge at concierge@aurelia.com."
                    )
                  }
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="concierge-newsletter-email"
              className="block text-xs font-medium text-[#FAF7F2]/85"
            >
              Get our private concierge updates
            </label>
            <form
              onSubmit={handleSubmit}
              className="flex items-center rounded-xl border border-[#FAF7F2]/25 bg-[#FAF7F2]/5 px-3.5 py-1.5 focus-within:border-[#9E784F]"
            >
              <input
                id="concierge-newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to concierge updates"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-[#FAF7F2]/80 transition-colors hover:bg-[#FAF7F2]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F]"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-[#9E784F]/35 pt-6 text-[11px] text-[#FAF7F2]/55">
          &copy; {new Date().getFullYear()} AURELIA Concierge. Curated wellness
          &amp; private appointment booking.
        </div>
      </div>
    </footer>
  );
}
