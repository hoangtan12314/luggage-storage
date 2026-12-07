/**
 * What every page shows while it loads (app/(en|vi)/loading.tsx): the cream surface and grey
 * placeholder shapes in the layout most pages share — a headline column beside a card, then a
 * wide strip — so the real page replaces it without the layout jumping. Never a white screen.
 *
 * It fades in after a short delay (`.skeleton-in`) so quick navigations don't flash it, pulses
 * gently (not with reduced motion), and tells assistive tech the page is busy.
 */
const block = "rounded-xl bg-cocoa/10 motion-safe:animate-pulse";
const card =
  "rounded-3xl border border-white/70 bg-white/60 shadow-[0_8px_30px_-12px_rgba(90,55,20,0.25)]";

export function PageSkeleton({ label }: { label: string }) {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="skeleton-in from-cream to-cream-2 flex-1 bg-gradient-to-b"
    >
      <span className="sr-only">{label}</span>

      <div
        aria-hidden
        className="mx-auto max-w-[1500px] px-4 pt-24 pb-10 sm:px-6 lg:px-14 lg:pt-6 lg:pb-12"
      >
        <div className="lg:grid lg:grid-cols-[1.08fr_1fr] lg:items-start lg:gap-x-10">
          <div className="lg:pt-6">
            <div className={`${block} h-3.5 w-44`} />
            <div className="bg-gold/50 mt-4 h-0.5 w-14" />

            <div className={`${block} mt-8 h-9 w-4/5 sm:h-12`} />
            <div className={`${block} mt-3 h-9 w-3/5 sm:h-12`} />
            <div className={`${block} mt-6 h-5 w-2/3 max-w-sm`} />

            <div className="mt-8 hidden gap-8 lg:flex">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="bg-gold/25 size-14 rounded-full motion-safe:animate-pulse" />
                  <div className={`${block} h-3 w-20`} />
                </div>
              ))}
            </div>

            <div className={`${card} mt-8 hidden p-5 lg:block`}>
              <div className={`${block} h-5 w-32`} />
              <div className={`${block} mt-4 h-24 w-full`} />
            </div>
          </div>

          <div className={`${card} mt-8 min-h-[22rem] p-5 sm:p-6 lg:mt-0 lg:min-h-[26rem]`}>
            <div className={`${block} h-16 w-full`} />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className={`${block} h-11`} />
              <div className={`${block} h-11`} />
            </div>
            <div className={`${block} mt-5 h-24 w-full`} />
            <div className="bg-gold/40 mt-5 h-12 w-full rounded-full motion-safe:animate-pulse" />
          </div>
        </div>

        <div className={`${card} mt-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-8`}>
          <div className={`${block} h-5 w-full sm:w-1/3`} />
          <div className={`${block} h-5 w-1/4`} />
          <div className={`${block} h-5 w-1/4`} />
        </div>
      </div>
    </main>
  );
}
