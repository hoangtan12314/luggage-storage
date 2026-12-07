"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROOM } from "@/lib/config";
import { formatVnd } from "@/lib/money";
import { nightsBetween, quoteRoom } from "@/lib/pricing";

function toLocalDateValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function defaultRange() {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 1);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + 1);
  return {
    checkIn: toLocalDateValue(checkIn),
    checkOut: toLocalDateValue(checkOut),
  };
}

// "Today" only exists in the browser. The page is cached on the server, so the
// default dates must be read on the client (empty on the server) or the HTML and
// the hydrated inputs disagree. Snapshots are strings, so they are stable.
const subscribeNever = () => () => {};
const getDefaultRangeKey = () => {
  const r = defaultRange();
  return `${r.checkIn}|${r.checkOut}|${toLocalDateValue(new Date())}`;
};
const getServerRangeKey = () => "||";

const labelClass = "text-cocoa text-xs font-medium tracking-[0.12em] uppercase";
const inputClass =
  "focus-visible:ring-ring mt-1.5 block h-11 w-full rounded-xl border border-cocoa/20 bg-white/80 px-3 text-sm text-cocoa focus-visible:ring-2 focus-visible:outline-none";

type RoomWidgetProps = {
  /** Rooms free tonight, as a rough up-front signal. Re-checked server-side on submit. */
  availability?: number;
};

export function RoomWidget({ availability }: RoomWidgetProps) {
  const router = useRouter();
  const [initialIn, initialOut, today] = useSyncExternalStore(
    subscribeNever,
    getDefaultRangeKey,
    getServerRangeKey
  ).split("|");
  // null = the guest hasn't touched it, so follow the default.
  const [checkInEdit, setCheckIn] = useState<string | null>(null);
  const [checkOutEdit, setCheckOut] = useState<string | null>(null);
  const checkIn = checkInEdit ?? initialIn;
  const checkOut = checkOutEdit ?? initialOut;
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const maxQuantity = availability ?? ROOM.inventory;

  const preview = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    try {
      return {
        quote: quoteRoom(checkIn, checkOut, quantity),
        nights: nightsBetween(checkIn, checkOut),
      };
    } catch {
      return null;
    }
  }, [checkIn, checkOut, quantity]);

  function adjust(delta: number) {
    setQuantity((q) => Math.max(1, Math.min(maxQuantity || 1, q + delta)));
    setError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      setError("Please choose check-in and check-out dates.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }

    const params = new URLSearchParams({
      kind: "room",
      checkIn,
      checkOut,
      quantity: String(quantity),
    });
    router.push(`/checkout?${params.toString()}`);
  }

  const soldOut = availability === 0;

  return (
    <form
      id="book"
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/70 bg-white/80 p-5 text-cocoa shadow-[0_12px_40px_-14px_rgba(90,55,20,0.3)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-3 rounded-2xl border border-gold/60 bg-gold/20 p-4">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{ROOM.label}</p>
          <p className="text-cocoa-muted text-sm">{ROOM.capacity}</p>
        </div>
        <p className="text-brand-ink text-right text-xl font-bold tabular-nums">
          {formatVnd(ROOM.nightly)}
          <span className="text-cocoa-muted block text-xs font-normal">per night</span>
        </p>
      </div>

      {soldOut && (
        <p className="text-destructive mt-3 text-sm font-medium">
          Fully booked tonight — try different dates below.
        </p>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="checkIn" className={labelClass}>
            Check-in
          </label>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            min={today || undefined}
            onChange={(e) => {
              setCheckIn(e.target.value);
              setError(null);
            }}
            className={inputClass}
            required
          />
        </div>
        <div>
          <label htmlFor="checkOut" className={labelClass}>
            Check-out
          </label>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            min={checkIn || undefined}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setError(null);
            }}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className={labelClass}>Rooms</span>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 cursor-pointer rounded-full border-cocoa/20 bg-white/80"
            onClick={() => adjust(-1)}
            disabled={quantity <= 1}
            aria-label="Remove one room"
          >
            <Minus className="size-4" />
          </Button>
          <span aria-live="polite" className="w-8 text-center text-lg font-semibold tabular-nums">
            {quantity}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 cursor-pointer rounded-full border-cocoa/20 bg-white/80"
            onClick={() => adjust(1)}
            disabled={quantity >= maxQuantity}
            aria-label="Add one room"
          >
            <Plus className="size-4" />
          </Button>
        </div>
      </div>

      {preview && (
        <div className="mt-5 rounded-2xl border border-gold/50 bg-gold/20 p-4">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-semibold">
                {preview.nights} night{preview.nights > 1 ? "s" : ""}
              </p>
              <p className="text-cocoa-muted text-xs">
                {ROOM.label} × {quantity}
              </p>
            </div>
            <p className="text-brand-ink text-xl font-bold tabular-nums">
              {formatVnd(preview.quote.total)}
            </p>
          </div>
        </div>
      )}

      {error && <p className="text-destructive mt-3 text-sm">{error}</p>}

      <Button
        type="submit"
        size="lg"
        className="bg-gold hover:bg-gold mt-5 h-12 w-full cursor-pointer rounded-full text-base font-medium text-cocoa shadow-sm transition-[filter] duration-200 hover:brightness-95"
      >
        Continue To Your Details
        <ArrowRight aria-hidden className="size-5" />
      </Button>

      <p className="text-cocoa-muted mt-3 text-center text-xs">
        Pay on arrival — no payment required to reserve.
      </p>
    </form>
  );
}
