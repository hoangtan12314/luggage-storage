import { Images } from "lucide-react";

/**
 * Stands where a photo album will go while its folder (public/albums/<slug>/)
 * is empty. Same footprint as the album, so adding photos doesn't move the page.
 */
export function AlbumPlaceholder({ label }: { label: string }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-cocoa/20 bg-white/40 p-3">
      <div className="from-gold/30 via-gold/15 to-cream flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br text-cocoa">
        <span className="flex size-20 items-center justify-center rounded-full bg-white/85 shadow-sm">
          <Images aria-hidden className="size-9" strokeWidth={1.4} />
        </span>
        <p className="font-medium">{label}</p>
      </div>
      <div aria-hidden className="mt-3 grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="bg-gold/15 aspect-[4/3] rounded-xl" />
        ))}
      </div>
    </div>
  );
}
