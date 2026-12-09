import type { Metadata } from "next";
import { ToursPage } from "@/components/tours-page";
import { buildToursMetadata } from "@/lib/seo";

export const metadata: Metadata = buildToursMetadata("en");

export default function ToursEn() {
  return <ToursPage locale="en" />;
}
