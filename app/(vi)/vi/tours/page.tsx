import type { Metadata } from "next";
import { ToursPage } from "@/components/tours-page";
import { buildToursMetadata } from "@/lib/seo";

export const metadata: Metadata = buildToursMetadata("vi");

export default function ToursVi() {
  return <ToursPage locale="vi" />;
}
