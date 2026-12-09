import type { Metadata } from "next";
import { TourReservePage } from "@/components/tour-reserve-page";
import { toursCopy } from "@/lib/i18n";
import { noIndexMetadata } from "@/lib/seo";

// Leads to a form with personal details: kept out of search results.
export const metadata: Metadata = {
  ...noIndexMetadata,
  title: { absolute: `${toursCopy.vi.reserve.summary.heading} | Ngõ Saigon` },
};

export default async function ReservePage(props: PageProps<"/vi/tours/reserve">) {
  return <TourReservePage locale="vi" searchParams={await props.searchParams} />;
}
