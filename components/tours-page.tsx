import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroPhoto } from "@/components/hero-photo";
import { TourCover } from "@/components/tour-cover";
import { getAlbum } from "@/lib/albums";
import { isTourBookable, TOURS } from "@/lib/config";
import type { Tour } from "@/lib/config";
import { toursCopy } from "@/lib/i18n";
import type { Locale, ToursCopy } from "@/lib/i18n";
import { localizeTour } from "@/lib/i18n/tour-content";
import type { TourText } from "@/lib/i18n/tour-content";
import { formatUsd } from "@/lib/money";
import { buildToursJsonLd, jsonLdScript } from "@/lib/seo";

/**
 * The "/tours" page, laid out like "/classes": hero, then one card per tour.
 * Booking happens on each tour's own page.
 */
export async function ToursPage({ locale }: { locale: Locale }) {
  const c = toursCopy[locale];
  const base = locale === "en" ? "" : "/vi";
  const tours = await Promise.all(
    TOURS.map(async (tour) => {
      const text = localizeTour(tour, locale);
      const [cover] = await getAlbum(tour.slug, text.title);
      return { tour, text, cover };
    })
  );
  const heroPhoto = tours.find((t) => t.cover)?.cover;

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildToursJsonLd(locale)) }}
      />

      <div className="from-cream to-cream-2 bg-gradient-to-b">
        <section className="mx-auto max-w-[1500px] lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <HeroPhoto src={heroPhoto?.src} alt={heroPhoto?.alt ?? c.hero.photoPlaceholder} />

          <div className="relative -mt-12 px-6 pb-10 sm:px-10 lg:mt-0 lg:pl-12 lg:pr-8 lg:py-10">
            <p className="hidden items-center gap-5 text-sm font-medium tracking-[0.3em] text-cocoa lg:flex">
              {c.hero.eyebrow}
              <span aria-hidden className="h-px w-28 bg-cocoa/50" />
            </p>
            <h1 className="font-display text-[2.5rem] leading-[1.1] font-semibold tracking-tight text-cocoa lg:mt-6 lg:text-[3.25rem] lg:leading-[1.08]">
              {c.hero.h1}
            </h1>
            <span aria-hidden className="bg-gold mt-5 block h-0.5 w-16 lg:hidden" />
            <p className="mt-5 max-w-xl text-lg leading-snug text-cocoa-muted lg:mt-6 lg:text-xl lg:text-cocoa">
              {c.hero.intro}
            </p>

            <Link
              href="#tours"
              className="bg-gold focus-visible:ring-ring mt-8 inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-[15px] font-medium whitespace-nowrap text-cocoa shadow-sm transition-[filter] duration-200 outline-none hover:brightness-95 focus-visible:ring-2"
            >
              {c.hero.cta}
              <ArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
        </section>

        <section
          id="tours"
          aria-labelledby="tours-heading"
          className="mx-auto max-w-[1500px] scroll-mt-6 px-4 pt-12 pb-12 sm:px-6 lg:px-14 lg:pt-16"
        >
          <h2
            id="tours-heading"
            className="font-display text-3xl font-semibold tracking-tight text-cocoa lg:text-4xl"
          >
            {c.list.heading}
          </h2>
          <p className="text-cocoa-muted mt-2 text-lg">{c.list.blurb}</p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-6">
            {tours.map(({ tour, text, cover }) => (
              <TourCard
                key={tour.slug}
                tour={tour}
                text={text}
                image={cover?.src}
                copy={c.list}
                href={`${base}/tours/${tour.slug}`}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 pb-16 sm:px-6 lg:px-14 lg:pb-20">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-cocoa">
            {c.list.pickupHeading}
          </h2>
          <p className="mt-4 flex items-start gap-3 rounded-2xl border border-white/70 bg-white/60 p-5 text-cocoa">
            <MapPin aria-hidden className="text-brand-ink mt-0.5 size-5 shrink-0" />
            {c.detail.pickupNote}
          </p>
        </section>
      </div>
    </main>
  );
}

/** One tour on the list: the ClassTypeCard layout; the whole card is one link. */
function TourCard({
  tour,
  text,
  image,
  copy,
  href,
}: {
  tour: Tour;
  text: TourText;
  image?: string;
  copy: ToursCopy["list"];
  href: string;
}) {
  const bookable = isTourBookable(tour);
  const options =
    tour.options.length === 1
      ? copy.optionsOne
      : copy.optionsMany.replace("{n}", String(tour.options.length));

  return (
    <Link
      href={href}
      className="group focus-visible:ring-ring relative flex min-h-72 overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-white/70 to-cream shadow-[0_8px_30px_-12px_rgba(90,55,20,0.25)] transition-shadow duration-200 outline-none hover:shadow-[0_12px_36px_-10px_rgba(90,55,20,0.35)] focus-visible:ring-2"
    >
      <div className="absolute inset-y-0 left-0 w-[38%] lg:w-[40%] lg:[mask-image:linear-gradient(to_right,black_60%,transparent)]">
        <TourCover
          slug={tour.slug}
          image={image}
          sizes="(min-width: 1024px) 20vw, 38vw"
          className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="relative ml-[38%] flex flex-1 flex-col gap-3 p-5 lg:ml-[40%] lg:p-6">
        <h3 className="font-display text-xl leading-snug font-semibold tracking-tight text-cocoa lg:text-2xl">
          {text.title}
        </h3>
        {bookable ? (
          <>
            <p className="text-brand-ink text-lg leading-tight font-semibold">
              <span className="text-cocoa-muted block text-xs font-normal">{copy.from}</span>
              {formatUsd(Math.min(...tour.options.map((o) => o.pricePerPerson)))}
              <span className="text-cocoa-muted ml-1.5 text-sm font-normal whitespace-nowrap">
                {copy.perPerson}
              </span>
            </p>
            <p className="text-cocoa-muted text-xs font-medium tracking-wide uppercase">{options}</p>
          </>
        ) : (
          <p className="bg-gold/25 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide text-cocoa uppercase">
            {copy.comingSoon}
          </p>
        )}
        <p className="text-cocoa-muted line-clamp-3 text-sm leading-relaxed">
          {text.highlights[0] ?? text.description}
        </p>
        <p className="text-brand-ink mt-auto flex items-center gap-1.5 text-sm font-semibold">
          {copy.viewDetails}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </p>
      </div>
    </Link>
  );
}
