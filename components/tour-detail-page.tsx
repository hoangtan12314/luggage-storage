import Link from "next/link";
import { CalendarClock, ChevronRight, Clock, MapPin, Phone, Users } from "lucide-react";
import { AlbumCarousel } from "@/components/album-carousel";
import { AlbumPlaceholder } from "@/components/album-placeholder";
import { AvailabilityCard } from "@/components/availability-card";
import { CheckList } from "@/components/check-list";
import { StickyBookBar } from "@/components/sticky-book-bar";
import { getAlbum } from "@/lib/albums";
import { isTourBookable, LOCATION } from "@/lib/config";
import type { Tour } from "@/lib/config";
import { landingCopy, toursCopy } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { localizeTour } from "@/lib/i18n/tour-content";
import { formatUsd } from "@/lib/money";
import { buildBreadcrumbJsonLd, buildTourJsonLd, jsonLdScript } from "@/lib/seo";
import { getTourAvailability } from "@/lib/tour-actions";

/**
 * One tour's page, laid out like a class page: facts, photo album, highlights,
 * what's included, pickup — with the booking card beside it. A tour whose
 * details aren't known yet shows a "contact us" card instead.
 */
export async function TourDetailPage({ tour, locale }: { tour: Tour; locale: Locale }) {
  const c = toursCopy[locale];
  const text = localizeTour(tour, locale);
  const album = await getAlbum(tour.slug, text.title);
  const base = locale === "en" ? "" : "/vi";
  const bookable = isTourBookable(tour);
  const largestGroup = Math.max(0, ...tour.options.map((o) => o.maxGroupSize));
  const fromPrice = bookable ? Math.min(...tour.options.map((o) => o.pricePerPerson)) : 0;
  const times = tour.departures.map((d) => d.time);

  const facts = [
    ...(tour.duration ? [{ icon: Clock, label: tour.duration[locale] }] : []),
    ...(bookable
      ? [
          { icon: CalendarClock, label: c.detail.departs.replace("{times}", times.join(` ${c.detail.or} `)) },
          { icon: Users, label: c.detail.upTo.replace("{n}", String(largestGroup)) },
        ]
      : []),
  ];

  const jsonLd = buildTourJsonLd(locale, tour.slug);

  return (
    <main className="from-cream to-cream-2 flex-1 bg-gradient-to-b pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            buildBreadcrumbJsonLd([
              { name: LOCATION.shortName, path: base || "/" },
              { name: landingCopy[locale].nav.tours, path: `${base}/tours` },
              { name: text.title, path: `${base}/tours/${tour.slug}` },
            ])
          ),
        }}
      />
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      )}

      <div className="mx-auto max-w-[1200px] px-4 pt-6 pb-16 sm:px-6 lg:px-10 lg:pt-10 lg:pb-20">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-cocoa-muted flex items-center gap-1.5 text-sm">
              <Link href={`${base}/tours`} className="hover:text-cocoa underline-offset-4 hover:underline">
                {c.detail.breadcrumb}
              </Link>
              <ChevronRight aria-hidden className="size-4" />
              <span aria-current="page" className="text-cocoa">
                {text.title}
              </span>
            </nav>

            <h1 className="font-display mt-4 text-3xl leading-tight font-semibold tracking-tight text-cocoa lg:text-5xl lg:leading-[1.1]">
              {text.title}
            </h1>

            {facts.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {facts.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2 text-sm text-cocoa">
                    <Icon aria-hidden className="text-brand-ink size-5 shrink-0" strokeWidth={1.6} />
                    {label}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6">
              {album.length > 0 ? (
                <AlbumCarousel photos={album} copy={c.detail.album} />
              ) : (
                <AlbumPlaceholder label={c.detail.albumPlaceholder} />
              )}
            </div>
          </div>

          {/* Booking card: right column on desktop, after the photos on mobile */}
          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-6 lg:self-start">
            {bookable ? (
              <AvailabilityCard
                typeSlug={tour.slug}
                options={tour.options.map((o) => ({
                  id: o.id,
                  name: text.optionNames[o.id],
                  pricePerPerson: o.pricePerPerson,
                  availableTimes: times,
                  detail: c.detail.upTo.replace("{n}", String(o.maxGroupSize)),
                  detailIcon: "users" as const,
                  maxPeople: o.maxGroupSize,
                  overLimitNote: c.detail.overLimit.replace("{n}", String(o.maxGroupSize)),
                  timeNotes: Object.fromEntries(
                    tour.departures.map((d) => [d.time, c.detail.back.replace("{time}", d.finish)])
                  ),
                }))}
                fromPrice={fromPrice}
                currency="USD"
                copy={c.availability}
                locale={locale}
                phone={LOCATION.phone}
                maxPeople={largestGroup}
                reserveHref={`${base}/tours/reserve`}
                optionParam="tour"
                loadTimes={getTourAvailability}
              />
            ) : (
              <div className="border-gold/50 from-cream-2 rounded-3xl border-2 bg-gradient-to-br to-white/70 p-5 shadow-[0_8px_30px_-12px_rgba(90,55,20,0.25)] sm:p-6">
                <h2 className="font-display text-xl font-semibold tracking-tight text-cocoa">
                  {c.detail.comingSoonTitle}
                </h2>
                <p className="text-cocoa-muted mt-2 text-sm leading-relaxed">{c.detail.comingSoonBody}</p>
                <a
                  href={`tel:${LOCATION.phone.replace(/\s/g, "")}`}
                  className="bg-gold focus-visible:ring-ring mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium text-cocoa shadow-sm transition-[filter] duration-200 outline-none hover:brightness-95 focus-visible:ring-2"
                >
                  <Phone aria-hidden className="size-4" />
                  {c.detail.contactCta.replace("{phone}", LOCATION.phone)}
                </a>
              </div>
            )}
          </aside>

          <div className="space-y-10 lg:col-start-1 lg:row-start-2">
            {text.highlights.length > 0 && (
              <Section title={c.detail.highlights}>
                <CheckList items={text.highlights} />
              </Section>
            )}

            <Section title={c.detail.description}>
              <p className="leading-relaxed text-cocoa">{text.description}</p>
            </Section>

            {text.facts.length > 0 && (
              <Section title={c.detail.goodToKnow}>
                <dl className="grid gap-4 sm:grid-cols-2">
                  {text.facts.map((fact) => (
                    <div key={fact.title} className="rounded-2xl border border-white/70 bg-white/60 p-5">
                      <dt className="font-display font-semibold tracking-tight text-cocoa">{fact.title}</dt>
                      <dd className="text-cocoa-muted mt-2 text-sm leading-relaxed">{fact.text}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            )}

            {text.includes.length > 0 && (
              <Section title={c.detail.includes}>
                <CheckList items={text.includes} />
              </Section>
            )}

            {text.extras.length > 0 && (
              <Section title={c.detail.extras}>
                <CheckList items={text.extras} />
              </Section>
            )}

            {bookable && (
              <>
                <Section title={c.detail.pickup}>
                  <p className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/60 p-5 text-cocoa">
                    <MapPin aria-hidden className="text-brand-ink mt-0.5 size-5 shrink-0" />
                    {c.detail.pickupNote}
                  </p>
                </Section>

                <Section title={c.detail.knowBeforeYouGo}>
                  <ul className="list-disc space-y-2 pl-5 leading-relaxed text-cocoa marker:text-cocoa-muted">
                    <li>{c.detail.requestNote}</li>
                    <li>{c.detail.payNote}</li>
                    <li>{c.detail.changeNote.replace("{phone}", LOCATION.phone)}</li>
                  </ul>
                </Section>
              </>
            )}
          </div>
        </div>
      </div>

      {bookable && (
        <StickyBookBar
          targetId="availability"
          fromLabel={c.availability.from}
          price={formatUsd(fromPrice)}
          cta={c.availability.stickyCta}
        />
      )}
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display mb-4 text-2xl font-semibold tracking-tight text-cocoa">{title}</h2>
      {children}
    </section>
  );
}
