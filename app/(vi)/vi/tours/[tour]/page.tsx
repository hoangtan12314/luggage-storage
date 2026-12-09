import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TourDetailPage } from "@/components/tour-detail-page";
import { getTour, TOURS } from "@/lib/config";
import { buildTourMetadata } from "@/lib/seo";

// One static page per tour; any other slug is a real 404 (as for class pages).
export const dynamicParams = false;

export function generateStaticParams() {
  return TOURS.map((t) => ({ tour: t.slug }));
}

export async function generateMetadata(props: PageProps<"/vi/tours/[tour]">): Promise<Metadata> {
  const { tour } = await props.params;
  return buildTourMetadata("vi", tour);
}

export default async function TourPage(props: PageProps<"/vi/tours/[tour]">) {
  const { tour: slug } = await props.params;
  const tour = getTour(slug);
  if (!tour) notFound();
  return <TourDetailPage tour={tour} locale="vi" />;
}
