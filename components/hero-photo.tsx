import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";

/**
 * The hero photo block shared by the landing, classes and tours pages. Without
 * `src` it shows a "photos coming soon" panel of the same shape.
 *
 * Below lg the photo starts under the floating header (top-[4.5rem]) so the
 * logo tile and menu button never cover the face, and fades into the cream
 * page at both ends. From lg up it fills its grid column and its right edge
 * gets the large organic curve from the design. The hero section that holds it
 * is capped at max-w-[1500px] (like the header and cards), so on very wide
 * screens the photo stops growing; from the 2xl breakpoint (1536px) it also gets rounded left
 * corners, since it no longer touches the screen edge.
 */
export function HeroPhoto({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative h-[27rem] overflow-hidden sm:h-[30rem] lg:h-[30rem] lg:[border-radius:0_17%_31%_0/0_44%_56%_0] 2xl:[border-radius:2rem_17%_31%_2rem/2rem_44%_56%_2rem]">
      <div className="absolute inset-x-0 top-[4.5rem] bottom-0 lg:inset-0">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        ) : (
          <div className="from-gold/40 via-gold/20 to-cream-2 flex size-full flex-col items-center justify-center gap-3 bg-gradient-to-br pb-16 text-cocoa lg:pb-0">
            <span className="flex size-20 items-center justify-center rounded-full bg-white/85 shadow-sm">
              <ImageIcon aria-hidden className="size-9" strokeWidth={1.4} />
            </span>
            <p className="text-sm font-medium">{alt}</p>
          </div>
        )}
        <div
          aria-hidden
          className="from-cream absolute inset-x-0 top-0 h-16 bg-gradient-to-b to-transparent lg:hidden"
        />
      </div>
      <div
        aria-hidden
        className="via-cream/70 to-cream absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent lg:hidden"
      />
    </div>
  );
}
