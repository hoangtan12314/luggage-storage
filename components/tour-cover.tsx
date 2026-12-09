import Image from "next/image";
import { Sailboat, Trees } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TourSlug } from "@/lib/config";
import { cn } from "@/lib/utils";

const ICONS: Record<TourSlug, LucideIcon> = {
  "cu-chi-tunnels": Trees,
  "mekong-delta": Sailboat,
};

/**
 * A tour's cover: the first photo of its album, otherwise a warm icon panel
 * (the same treatment as ClassCover). Fills its relatively positioned parent.
 */
export function TourCover({
  slug,
  image,
  sizes,
  className,
}: {
  slug: TourSlug;
  image?: string;
  sizes: string;
  className?: string;
}) {
  const Icon = ICONS[slug];

  if (image) {
    return <Image src={image} alt="" fill sizes={sizes} className={cn("object-cover", className)} />;
  }

  return (
    <div
      aria-hidden
      className="from-gold/35 via-gold/15 to-cream flex size-full items-center justify-center bg-gradient-to-br"
    >
      <span className="flex size-20 items-center justify-center rounded-full bg-white/85 text-cocoa shadow-sm">
        <Icon className="size-1/2" strokeWidth={1.4} />
      </span>
    </div>
  );
}
