export type ServiceCategoryId =
  | "all"
  | "spa"
  | "salon"
  | "clinic"
  | "pilates"
  | "lounge";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
}

export type TimePeriod = "Morning" | "Afternoon" | "Evening";

export interface SanctuaryVenue {
  id: string;
  name: string;
  categoryId: Exclude<ServiceCategoryId, "all">;
  categoryLabel: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceUsd: number;
  durationMin: number;
  image: string;
  imageAlt: string;
  specialistName: string;
  treatmentTitle: string;
  slots: {
    time: string;
    period: TimePeriod;
  }[];
  featuredSlot?: string;
}

export interface BookingDayOption {
  id: string;
  dayName: string;
  dayNumber: string;
  fullLabel: string;
}

export interface ConfirmedBooking {
  id: string;
  venueId: string;
  venueName: string;
  treatmentTitle: string;
  dateLabel: string;
  time: string;
  priceUsd: number;
  durationMin: number;
}

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  { id: "all", label: "All Services", shortLabel: "All" },
  { id: "spa", label: "Spa & Wellness", shortLabel: "Spa" },
  { id: "salon", label: "Hair & Beauty", shortLabel: "Salon" },
  { id: "clinic", label: "Aesthetic Clinic", shortLabel: "Clinic" },
  { id: "pilates", label: "Pilates & Yoga", shortLabel: "Pilates" },
  { id: "lounge", label: "Golf & Lounge", shortLabel: "Lounge" },
];

export const LOCATION_OPTIONS: readonly string[] = [
  "All Districts, Ho Chi Minh",
  "District 1, Ho Chi Minh",
  "Thao Dien",
  "Central",
  "District 2",
];

export const TIME_PREFERENCE_OPTIONS: readonly string[] = [
  "Today, Any Time",
  "Morning (08:00 - 12:00)",
  "Afternoon (12:00 - 17:00)",
  "Evening (17:00 - 21:00)",
];

export const BOOKING_DAYS: readonly BookingDayOption[] = [
  { id: "mon-14", dayName: "Mon", dayNumber: "14", fullLabel: "Mon, Dec 14" },
  { id: "tue-15", dayName: "Tue", dayNumber: "15", fullLabel: "Tue, Dec 15" },
  { id: "wed-16", dayName: "Wed", dayNumber: "16", fullLabel: "Wed, Dec 16" },
  { id: "thu-17", dayName: "Thu", dayNumber: "17", fullLabel: "Thu, Dec 17" },
  { id: "fri-18", dayName: "Fri", dayNumber: "18", fullLabel: "Fri, Dec 18" },
  { id: "sat-19", dayName: "Sat", dayNumber: "19", fullLabel: "Sat, Dec 19" },
];

export const SIGNATURE_SANCTUARIES: readonly SanctuaryVenue[] = [
  {
    id: "lumina-botanical-spa",
    name: "Lumina Botanical Spa",
    categoryId: "spa",
    categoryLabel: "SPA & WELLNESS",
    location: "District 1",
    rating: 4.9,
    reviewCount: 128,
    priceUsd: 120,
    durationMin: 90,
    image: "/images/venue-spa.jpg",
    imageAlt: "Sunlit travertine stone spa suite with sunken bath and treatment bed",
    specialistName: "Linh Khanh Tran",
    treatmentTitle: "Signature Botanical Immersion",
    featuredSlot: "15:30",
    slots: [
      { time: "10:30", period: "Morning" },
      { time: "14:00", period: "Afternoon" },
      { time: "15:30", period: "Afternoon" },
      { time: "17:00", period: "Evening" },
      { time: "18:30", period: "Evening" },
    ],
  },
  {
    id: "atelier-lumiere-studio",
    name: "Atelier Lumière Studio",
    categoryId: "salon",
    categoryLabel: "HAIR & BEAUTY",
    location: "Thao Dien",
    rating: 4.8,
    reviewCount: 94,
    priceUsd: 85,
    durationMin: 60,
    image: "/images/venue-salon.jpg",
    imageAlt: "Warm minimalist hair and beauty salon with arched mirrors and linen drapes",
    specialistName: "Julien Hoang",
    treatmentTitle: "Bespoke Scalp Ritual & Styling",
    slots: [
      { time: "11:00", period: "Morning" },
      { time: "13:30", period: "Afternoon" },
      { time: "16:00", period: "Afternoon" },
      { time: "18:00", period: "Evening" },
    ],
  },
  {
    id: "sera-longevity-clinic",
    name: "Séra Longevity Clinic",
    categoryId: "clinic",
    categoryLabel: "PRIVATE CLINIC",
    location: "Central",
    rating: 5.0,
    reviewCount: 62,
    priceUsd: 190,
    durationMin: 60,
    image: "/images/venue-clinic.jpg",
    imageAlt: "Calm private longevity clinic consultation lounge in soft neutral tones",
    specialistName: "Dr. Minh Thu Le",
    treatmentTitle: "Cellular Radiance Consultation",
    slots: [
      { time: "10:30", period: "Morning" },
      { time: "14:30", period: "Afternoon" },
      { time: "16:45", period: "Afternoon" },
      { time: "18:00", period: "Evening" },
    ],
  },
  {
    id: "amanoi-city-sanctuary",
    name: "Amanoi City Sanctuary",
    categoryId: "spa",
    categoryLabel: "SPA & WELLNESS",
    location: "District 1",
    rating: 4.9,
    reviewCount: 156,
    priceUsd: 140,
    durationMin: 90,
    image: "/images/auth-sanctuary.jpg",
    imageAlt: "Private oak-slatted thermal sanctuary overlooking a calm reflection pool",
    specialistName: "An Nhien Pham",
    treatmentTitle: "Warm Obsidian Stone Ritual",
    slots: [
      { time: "09:30", period: "Morning" },
      { time: "13:00", period: "Afternoon" },
      { time: "15:30", period: "Afternoon" },
      { time: "19:30", period: "Evening" },
    ],
  },
  {
    id: "the-silk-pavilion",
    name: "The Silk Pavilion",
    categoryId: "pilates",
    categoryLabel: "PILATES & YOGA",
    location: "Thao Dien",
    rating: 4.9,
    reviewCount: 84,
    priceUsd: 95,
    durationMin: 60,
    image: "/images/venue-ritual.jpg",
    imageAlt: "Warm sunlit private studio prepared with folded organic linen towels",
    specialistName: "Mai Phuong Do",
    treatmentTitle: "Private Reformer & Breathwork",
    slots: [
      { time: "09:00", period: "Morning" },
      { time: "11:30", period: "Morning" },
      { time: "15:00", period: "Afternoon" },
      { time: "17:30", period: "Evening" },
    ],
  },
  {
    id: "maison-verre-golf-lounge",
    name: "Maison Verre Lounge",
    categoryId: "lounge",
    categoryLabel: "GOLF & LOUNGE",
    location: "District 2",
    rating: 4.8,
    reviewCount: 71,
    priceUsd: 160,
    durationMin: 120,
    image: "/images/home-hero.jpg",
    imageAlt: "Architectural travertine and glass private lounge bathed in afternoon sun",
    specialistName: "Quoc Bao Vu",
    treatmentTitle: "Private Simulator & Recovery Suite",
    slots: [
      { time: "09:00", period: "Morning" },
      { time: "13:00", period: "Afternoon" },
      { time: "16:00", period: "Afternoon" },
      { time: "19:00", period: "Evening" },
    ],
  },
];
