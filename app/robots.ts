import type { MetadataRoute } from "next";
import { SITE_URL, VIETNAMESE_ENABLED } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/luggage",
        "/rooms",
        "/classes",
        "/tours",
        ...(VIETNAMESE_ENABLED
          ? ["/vi", "/vi/luggage", "/vi/rooms", "/vi/classes", "/vi/tours"]
          : []),
      ],
      // Checkout and booking confirmation carry guest personal details and
      // must never be crawled — see the noindex meta on those pages too.
      disallow: [
        "/checkout",
        "/booking/",
        "/confirm/",
        "/classes/reserve",
        "/vi/classes/reserve",
        "/tours/reserve",
        "/vi/tours/reserve",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
