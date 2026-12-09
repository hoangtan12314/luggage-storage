import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Notice, Shell } from "@/components/class-reserve-page";
import { ReserveForm } from "@/components/reserve-form";
import { getTourOption } from "@/lib/config";
import { toursCopy } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { localizeTour } from "@/lib/i18n/tour-content";
import { quoteTour } from "@/lib/pricing";
import { tourSelectionSchema } from "@/lib/validation";

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

/**
 * The tour reservation form, reached from "Select" on a tour page. As on the
 * class one, the query string is untrusted and re-parsed with the schema the
 * server action uses.
 */
export function TourReservePage({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const c = toursCopy[locale];
  const base = locale === "en" ? "" : "/vi";

  const parsed = tourSelectionSchema.safeParse({
    tourId: first(searchParams.tour),
    date: first(searchParams.date),
    time: first(searchParams.time),
    people: first(searchParams.people),
  });
  const found = parsed.success ? getTourOption(parsed.data.tourId) : undefined;

  if (!parsed.success || !found) {
    return (
      <Shell>
        <Notice
          title={c.reserve.invalid.title}
          body={c.reserve.invalid.body}
          cta={c.reserve.invalid.cta}
          href={`${base}/tours`}
        />
      </Shell>
    );
  }

  const { tour, option } = found;
  const { date, time, people } = parsed.data;
  const text = localizeTour(tour, locale);
  const changeHref = `${base}/tours/${tour.slug}`;
  const priced = quoteTour(option, date, time, people);
  const dateLabel = new Date(`${date}T00:00:00Z`).toLocaleDateString(
    locale === "vi" ? "vi-VN" : "en-US",
    { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
  );

  return (
    <Shell>
      <Link
        href={changeHref}
        className="text-cocoa-muted hover:text-cocoa inline-flex min-h-11 items-center gap-1.5 text-sm underline-offset-4 hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {text.title}
      </Link>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-cocoa lg:text-4xl">
        {c.reserve.heading}
      </h1>
      <p className="text-cocoa-muted mt-2 mb-8 text-lg">{c.reserve.blurb}</p>

      <ReserveForm
        kind="tour"
        currency="USD"
        copy={c.reserve}
        openInMaps=""
        selection={{ optionId: option.id, date, time, people }}
        summary={{
          className: `${text.title} · ${text.optionNames[option.id]}`,
          dateLabel,
          durationLabel: tour.departures.find((d) => d.time === time)?.finish ?? "",
          pricePerPerson: option.pricePerPerson,
          total: priced.total,
          pickupNote: c.detail.pickupNote,
          changeHref,
        }}
      />
    </Shell>
  );
}
