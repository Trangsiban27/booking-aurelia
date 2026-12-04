"use client";

import {
  Flower2,
  LayoutGrid,
  Scissors,
  Sparkles,
  Stethoscope,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import {
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from "@/data/home-sanctuaries";

const CATEGORY_ICONS: Record<ServiceCategoryId, LucideIcon> = {
  all: LayoutGrid,
  spa: Flower2,
  salon: Scissors,
  clinic: Stethoscope,
  pilates: Sparkles,
  lounge: Trophy,
};

interface HomeCategoryStripProps {
  selectedCategory: ServiceCategoryId;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
}

/**
 * Single-row horizontal scrollable category filter bar:
 * icon + underline indicator on desktop, compact rounded pills on mobile.
 */
export function HomeCategoryStrip({
  selectedCategory,
  onSelectCategory,
}: HomeCategoryStripProps) {
  const desktopRowRef = useRef<HTMLDivElement>(null);
  const mobileRowRef = useRef<HTMLDivElement>(null);

  const handleSelect = (
    categoryId: ServiceCategoryId,
    buttonEl: HTMLButtonElement
  ) => {
    onSelectCategory(categoryId);
    buttonEl.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
  };

  return (
    <section
      id="categories"
      aria-label="Service categories"
      className="mx-auto max-w-[1280px] px-5 pt-5 md:px-6 md:pt-8 lg:px-10"
    >
      {/* Desktop Icon + Shape Underline Filter Strip */}
      <div
        ref={desktopRowRef}
        className="no-scrollbar hidden md:flex items-center justify-center gap-8 lg:gap-12 overflow-x-auto border-b border-[#E5DDD2]/70"
      >
        {SERVICE_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          const isSelected = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={(e) => handleSelect(category.id, e.currentTarget)}
              className={`relative flex shrink-0 flex-col items-center gap-2 pb-3.5 pt-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E784F] ${
                isSelected
                  ? "text-[#1E1A17]"
                  : "text-[#6B625B] hover:text-[#1E1A17]"
              }`}
            >
              <Icon
                className={`size-5 ${
                  isSelected ? "text-[#9E784F] stroke-[2]" : "stroke-[1.5]"
                }`}
                aria-hidden="true"
              />
              <span>{category.label}</span>
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#9E784F]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Mobile Single-Row Scrollable Pill Chips */}
      <div
        ref={mobileRowRef}
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:hidden"
        style={{ scrollSnapType: "inline proximity" }}
      >
        {SERVICE_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={(e) => handleSelect(category.id, e.currentTarget)}
              className={`inline-flex min-h-9 shrink-0 items-center rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E784F] ${
                isSelected
                  ? "bg-[#1E1A17] text-[#FAF7F2]"
                  : "bg-[#F1EAE0] text-[#3E3833] hover:bg-[#E5DDD2]"
              }`}
              style={{ scrollSnapAlign: "start" }}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>
    </section>
  );
}
