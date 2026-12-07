import Image from "next/image";
import { BedDouble, Check, Clock, MapPin, Snowflake, Users } from "lucide-react";
import { AlbumCarousel } from "@/components/album-carousel";
import { Faq } from "@/components/faq";
import { LuggageHero } from "@/components/luggage-hero";
import { CampusesMap } from "@/components/campuses-map";
import { RoomWidget } from "@/components/room-widget";
import { getAlbum } from "@/lib/albums";
import { ROOM, ROOM_EXTRA_PHONE } from "@/lib/config";
import { landingCopy, roomsCopy } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { formatVnd } from "@/lib/money";
import { buildLodgingJsonLd, buildRoomsFaqJsonLd, jsonLdScript } from "@/lib/seo";

type RoomsPageProps = {
  locale: Locale;
  availability: number;
};

/**
 * The "/rooms" page — the same cream/cocoa/gold design as the luggage page
 * (components/home-page.tsx): hero with the booking card, then the room's
 * photo album beside the details, both campuses with the phone numbers, and the FAQ.
 *
 * The album is just the folder `public/albums/room/` (see lib/albums.ts) —
 * until photos are added there, the section shows the single cover photo.
 */
export async function RoomsPage({ locale, availability }: RoomsPageProps) {
  const c = roomsCopy[locale];
  const album = await getAlbum("room", c.gallery.alt);

  return (
    <main className="from-cream to-cream-2 flex-1 bg-gradient-to-b">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildLodgingJsonLd(locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildRoomsFaqJsonLd(locale)) }}
      />

      <LuggageHero
        hero={c.hero}
        icons={[BedDouble, Snowflake, MapPin]}
        rates={
          <section className="rounded-3xl border border-white/70 bg-white/70 p-5 text-cocoa shadow-[0_8px_30px_-12px_rgba(90,55,20,0.25)]">
            <h2 className="font-display text-lg font-semibold tracking-tight">{c.rateHeading}</h2>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {formatVnd(ROOM.nightly)}
              <span className="text-cocoa-muted text-sm font-normal"> / night</span>
            </p>
            <p className="text-cocoa-muted mt-1 flex items-center gap-1.5 text-sm">
              <Users aria-hidden className="size-4" />
              {ROOM.capacity}
            </p>
            <p className="text-cocoa-muted mt-3 text-xs">{c.rateNote}</p>
          </section>
        }
      >
        <RoomWidget availability={availability} />
      </LuggageHero>

      <div className="mx-auto max-w-[1200px] px-4 pt-14 pb-16 sm:px-6 lg:px-10 lg:pb-20">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-cocoa">
          {c.gallery.heading}
        </h2>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          {/* Album: photos from public/albums/room/, or the cover photo until there are some. */}
          <div className="min-w-0">
            {album.length > 0 ? (
              <AlbumCarousel photos={album} copy={c.gallery.album} />
            ) : (
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-cocoa/10 sm:aspect-[16/10]">
                <Image
                  src="/accommodation-service.jpg"
                  alt={c.gallery.alt}
                  fill
                  sizes="(min-width: 1200px) 740px, (min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <aside className="rounded-3xl border border-white/70 bg-white/70 p-5 text-cocoa shadow-[0_8px_30px_-12px_rgba(90,55,20,0.25)] sm:p-6">
            <p className="text-sm leading-relaxed text-cocoa">{c.intro}</p>

            <h3 className="font-display mt-6 text-lg font-semibold tracking-tight">
              {c.amenitiesHeading}
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {c.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2.5 text-sm">
                  <Check aria-hidden className="text-brand-ink size-4 shrink-0" />
                  {amenity}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-cocoa/10 pt-5 text-sm">
              <div>
                <dt className="text-cocoa-muted flex items-center gap-1.5 text-xs">
                  <Clock aria-hidden className="size-3.5" />
                  {c.details.checkIn}
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{ROOM.checkInTime}</dd>
              </div>
              <div>
                <dt className="text-cocoa-muted flex items-center gap-1.5 text-xs">
                  <Clock aria-hidden className="size-3.5" />
                  {c.details.checkOut}
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{ROOM.checkOutTime}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mt-14">
          <CampusesMap
            copy={c.findUs}
            notes={landingCopy[locale].campuses.notes}
            locale={locale}
            extraPhones={[ROOM_EXTRA_PHONE]}
          />
        </div>

        <Faq heading={c.faq.heading} items={c.faq.items} tone="cream" />
      </div>
    </main>
  );
}
