import type { Metadata } from "next";
import {
  CAMPUSES,
  CLASS_TYPES,
  getCampus,
  getClassType,
  getMeetingAddress,
  getTour,
  isTourBookable,
  LOCATION,
  OPENING_HOURS,
  ROOM,
  ROOM_EXTRA_PHONE,
  SITE_URL,
  SOCIAL_GROUPS,
  SIZES,
  TOURS,
  VIETNAMESE_ENABLED,
} from "./config";
import { classesCopy, copy, landingCopy, roomsCopy, toursCopy } from "./i18n";
import { localizeTour } from "./i18n/tour-content";
import { mapsLinkUrl } from "./maps";
import { localizeWorkshop } from "./i18n/class-content";
import type { Locale } from "./i18n";

/**
 * Shared metadata for both root layouts (app/(en)/layout.tsx and
 * app/(vi)/layout.tsx). Each route group is its own root layout with its own
 * metadata tree, so this is spread into both rather than defined once.
 */
export function buildBaseMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    // The square brand logo. The default app/favicon.ico was removed so the
    // two can't compete (Next also auto-links a file-convention favicon).
    icons: { icon: "/logo-square.jpeg", apple: "/logo-square.jpeg" },
  };
}

/**
 * Builds per-locale page metadata: title, description, canonical + hreflang.
 * `pathEn`/`pathVi` are each page's own path in that language — every page
 * points its hreflang alternates at its own translation, not at the site
 * root, so the landing, luggage and rooms pages never get cross-linked as if
 * they were the same content.
 */
function buildPageMetadata(
  locale: Locale,
  pathEn: string,
  pathVi: string,
  meta: { title: string; description: string }
): Metadata {
  const path = locale === "en" ? pathEn : pathVi;

  return {
    // .absolute ignores the root layout's title.template — meta.title is
    // already a complete title (it includes "| Ngõ Saigon" itself), so
    // letting the template apply on top of it would double the suffix.
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: path,
      // Only one language is live while Vietnamese is switched off, so there
      // is nothing to cross-reference (VIETNAMESE_ENABLED in lib/config.ts).
      ...(VIETNAMESE_ENABLED
        ? { languages: { en: pathEn, vi: pathVi, "x-default": pathEn } }
        : {}),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: LOCATION.name,
      locale: locale === "en" ? "en_US" : "vi_VN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

/** Metadata for the "/" homestay landing page. */
export function buildLandingMetadata(locale: Locale): Metadata {
  return buildPageMetadata(locale, "/", "/vi", landingCopy[locale].meta);
}

/** Metadata for the "/luggage" page — this is where the luggage SEO work lives. */
export function buildLuggageMetadata(locale: Locale): Metadata {
  return buildPageMetadata(locale, "/luggage", "/vi/luggage", copy[locale].meta);
}

/** Metadata for the "/rooms" page. */
export function buildRoomsMetadata(locale: Locale): Metadata {
  return buildPageMetadata(locale, "/rooms", "/vi/rooms", roomsCopy[locale].meta);
}

/** Metadata for the "/classes" cooking-classes page. */
export function buildClassesMetadata(locale: Locale): Metadata {
  return buildPageMetadata(locale, "/classes", "/vi/classes", classesCopy[locale].meta);
}

/** Marks a route non-indexable — used by checkout and booking confirmation,
 * which contain guest personal details and must never appear in search. */
export const noIndexMetadata: Metadata = {
  robots: { index: false, follow: false },
};

const HOMESTAY_NAME = "Ngõ Saigon Homestay";
const WORKSHOPS_NAME = "Handcrafted Vietnam Workshops";

/** The shop's social pages (non-empty links only) — `sameAs` ties them to the site for Google. */
function socialUrls(groupName?: string): string[] {
  return SOCIAL_GROUPS.filter((g) => !groupName || g.name === groupName)
    .flatMap((g) => g.links)
    .map((l) => l.url)
    .filter(Boolean);
}

/** Opening hours for the structured data — nothing until OPENING_HOURS is confirmed. */
function openingHoursJsonLd() {
  if (!OPENING_HOURS) return {};
  return {
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: OPENING_HOURS.opens,
      closes: OPENING_HOURS.closes,
    },
  };
}

/** Organization data for the landing page: name, logo and every social page. */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: LOCATION.name,
    alternateName: [HOMESTAY_NAME, WORKSHOPS_NAME],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    telephone: LOCATION.phone,
    sameAs: socialUrls(),
    location: CAMPUSES.map((campus) => ({
      "@type": "Place",
      name: `${LOCATION.shortName} — ${campus.name}`,
      address: { "@type": "PostalAddress", streetAddress: campus.address.en, addressCountry: LOCATION.country },
      geo: { "@type": "GeoCoordinates", latitude: campus.coords.lat, longitude: campus.coords.lng },
    })),
  };
}

/** BreadcrumbList for a page: `trail` is [{ name, path }] from the home page down. */
export function buildBreadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/**
 * SelfStorage (a LocalBusiness subtype) structured data for the luggage
 * page. Built from LOCATION/SIZES so it can never disagree with what's on
 * the page.
 */
export function buildSelfStorageJsonLd(locale: Locale) {
  const path = locale === "en" ? "/luggage" : "/vi/luggage";
  const prices = SIZES.flatMap((s) => [s.hourly, s.daily, s.weekly]);

  return {
    "@context": "https://schema.org",
    "@type": "SelfStorage",
    name: LOCATION.name,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}/luggage-service.jpg`,
    telephone: LOCATION.phone,
    sameAs: socialUrls(HOMESTAY_NAME),
    ...openingHoursJsonLd(),
    priceRange: `₫${Math.min(...prices).toLocaleString("en-US")}–₫${Math.max(...prices).toLocaleString("en-US")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATION.street,
      addressLocality: LOCATION.district,
      addressRegion: LOCATION.city,
      addressCountry: LOCATION.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.geo.lat,
      longitude: LOCATION.geo.lng,
    },
    areaServed: ["District 1", "Ho Chi Minh City"],
    hasMap: mapsLinkUrl(),
    // TODO: LOCATION.hours is free text ("All day") — once real hours are
    // confirmed, replace with a proper openingHoursSpecification per day.
    makesOffer: buildOfferJsonLd(),
  };
}

/**
 * AggregateOffer built from SIZES — the rate card as structured data.
 * Nested under SelfStorage.makesOffer rather than emitted as its own
 * top-level block, since an offer needs a business/product to attach to.
 * No @context here: only the top-level JSON-LD object needs one.
 */
function buildOfferJsonLd() {
  const prices = SIZES.flatMap((s) => [s.hourly, s.daily, s.weekly]);

  return {
    "@type": "AggregateOffer",
    priceCurrency: "VND",
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: SIZES.length * 3,
  };
}

/** FAQPage structured data, mirroring the on-page FAQ for the given locale. */
export function buildFaqJsonLd(locale: Locale) {
  const { items } = copy[locale].faq;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * FAQPage structured data for the rooms page, matching its own on-page FAQ
 * rather than the luggage page's.
 */
export function buildRoomsFaqJsonLd(locale: Locale) {
  const { items } = roomsCopy[locale].faq;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * LodgingBusiness structured data for the rooms page — the room-booking
 * counterpart to buildSelfStorageJsonLd. Built from LOCATION/ROOM so it
 * can't disagree with what the page shows.
 */
export function buildLodgingJsonLd(locale: Locale) {
  const path = locale === "en" ? "/rooms" : "/vi/rooms";

  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: `${LOCATION.name} — Rooms`,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}/accommodation-service.jpg`,
    telephone: [LOCATION.phone, ROOM_EXTRA_PHONE],
    sameAs: socialUrls(HOMESTAY_NAME),
    ...openingHoursJsonLd(),
    checkinTime: ROOM.checkInTime,
    checkoutTime: ROOM.checkOutTime,
    priceRange: `₫${ROOM.nightly.toLocaleString("en-US")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATION.street,
      addressLocality: LOCATION.district,
      addressRegion: LOCATION.city,
      addressCountry: LOCATION.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.geo.lat,
      longitude: LOCATION.geo.lng,
    },
    areaServed: ["District 1", "Ho Chi Minh City"],
    hasMap: mapsLinkUrl(),
    numberOfRooms: ROOM.inventory,
    amenityFeature: roomsCopy[locale].amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };
}

const classProvider = (address: string, coords: { lat: number; lng: number }) => ({
  "@type": "LocalBusiness",
  name: WORKSHOPS_NAME,
  telephone: LOCATION.phone,
  sameAs: socialUrls(WORKSHOPS_NAME),
  address: { "@type": "PostalAddress", streetAddress: address, addressCountry: LOCATION.country },
  geo: { "@type": "GeoCoordinates", latitude: coords.lat, longitude: coords.lng },
});

/**
 * Cooking-class list structured data: an ItemList of the class types, each
 * with a VND price range across its options. Built from CLASS_TYPES so it can
 * never disagree with what the page shows. No ratings or reviews — the
 * on-site page has none (GetYourGuide's are theirs, not ours to republish).
 */
export function buildClassesJsonLd(locale: Locale) {
  const base = locale === "en" ? "" : "/vi";

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${LOCATION.name} — Cooking classes`,
    url: `${SITE_URL}${base}/classes`,
    itemListElement: CLASS_TYPES.map((type, index) => {
      const prices = type.options.map((o) => o.pricePerPerson);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: type.title,
          url: `${SITE_URL}${base}/classes/${type.slug}`,
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "VND",
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: type.options.length,
          },
        },
      };
    }),
  };
}

/** Metadata for one class type page ("/classes/coffee", …). */
export function buildClassTypeMetadata(locale: Locale, slug: string): Metadata {
  const type = getClassType(slug);
  if (!type) return {};
  const text = localizeWorkshop(type.content, locale);
  // First sentence of the description, trimmed to a search-snippet length.
  const first = text.description.split(/(?<=[.!?。])\s/)[0];
  const description = first.length > 160 ? `${first.slice(0, 157)}…` : first;
  const suffix = locale === "en" ? "Cooking Class in District 1" : "Lớp nấu ăn tại Quận 1";
  return buildPageMetadata(locale, `/classes/${slug}`, `/vi/classes/${slug}`, {
    title: `${type.title} — ${suffix} | Ngõ Saigon`,
    description,
  });
}

/** Structured data for one class type: a Service with an Offer per option. */
export function buildClassTypeJsonLd(locale: Locale, slug: string) {
  const type = getClassType(slug);
  if (!type) return null;
  const base = locale === "en" ? "" : "/vi";
  const url = `${SITE_URL}${base}/classes/${type.slug}`;
  const text = localizeWorkshop(type.content, locale);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: type.title,
    description: text.description,
    url,
    ...(type.poster || type.image ? { image: `${SITE_URL}${type.poster ?? type.image}` } : {}),
    provider: classProvider(
      getMeetingAddress(type.content.meetingPoint, locale),
      getCampus(type.content.meetingPoint.campus)?.coords ?? CAMPUSES[0].coords
    ),
    areaServed: ["District 1", "Ho Chi Minh City"],
    offers: type.options.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: o.pricePerPerson,
      priceCurrency: "VND",
      url,
    })),
  };
}

/** Metadata for the "/tours" page. */
export function buildToursMetadata(locale: Locale): Metadata {
  return buildPageMetadata(locale, "/tours", "/vi/tours", toursCopy[locale].meta);
}

/** Metadata for one tour. A tour still "coming soon" is kept out of search. */
export function buildTourMetadata(locale: Locale, slug: string): Metadata {
  const tour = getTour(slug);
  if (!tour) return {};
  const text = localizeTour(tour, locale);
  const first = text.description.split(/(?<=[.!?])\s/)[0];
  const suffix = locale === "en" ? "from Ho Chi Minh City" : "từ TP.HCM";
  return {
    ...buildPageMetadata(locale, `/tours/${slug}`, `/vi/tours/${slug}`, {
      title: `${text.title} ${suffix} | Ngõ Saigon`,
      description: first.length > 160 ? `${first.slice(0, 157)}…` : first,
    }),
    ...(isTourBookable(tour) ? {} : { robots: { index: false, follow: true } }),
  };
}

/** The tour list as structured data (bookable tours only). */
export function buildToursJsonLd(locale: Locale) {
  const base = locale === "en" ? "" : "/vi";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${LOCATION.name} — Day tours`,
    url: `${SITE_URL}${base}/tours`,
    itemListElement: TOURS.filter(isTourBookable).map((tour, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: localizeTour(tour, locale).title,
      url: `${SITE_URL}${base}/tours/${tour.slug}`,
    })),
  };
}

/** One bookable tour: a TouristTrip with a US-dollar Offer per option. */
export function buildTourJsonLd(locale: Locale, slug: string) {
  const tour = getTour(slug);
  if (!tour || !isTourBookable(tour)) return null;
  const base = locale === "en" ? "" : "/vi";
  const url = `${SITE_URL}${base}/tours/${tour.slug}`;
  const text = localizeTour(tour, locale);

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: text.title,
    description: text.description,
    url,
    provider: { "@type": "LocalBusiness", name: LOCATION.name, telephone: LOCATION.phone, address: LOCATION.address },
    offers: tour.options.map((o) => ({
      "@type": "Offer",
      name: text.optionNames[o.id],
      price: o.pricePerPerson,
      priceCurrency: "USD",
      url,
    })),
  };
}

/**
 * Serializes JSON-LD for a <script> tag, escaping `<` so injected strings
 * can't break out into HTML/script context. Per the Next.js JSON-LD guide.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
