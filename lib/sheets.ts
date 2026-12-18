import "server-only";
import { getWorkshop, LOCATION } from "./config";
import type { Booking } from "./types";

/**
 * Appends every new request to a Google Sheet, through a small Google Apps
 * Script web app bound to that sheet (scripts/google-sheet-webhook.gs). No
 * Google Cloud project or private key is needed — only two env vars:
 *   GOOGLE_SHEET_WEBHOOK_URL     the web app's "…/exec" URL
 *   GOOGLE_SHEET_WEBHOOK_SECRET  a long random string, also set in the script
 * Unset = the sheet is simply skipped (local dev, previews).
 *
 * The columns are defined here, once: the script writes this header row itself
 * when the sheet is empty, so changing a column never means editing the script.
 */
export const SHEET_HEADERS = [
  "Submitted",
  "Reference",
  "Service",
  "What",
  "From / date",
  "To",
  "Time",
  "Guests / qty",
  "Total",
  "Currency",
  "Name",
  "Email",
  "WhatsApp",
  "Notes",
  "Status",
] as const;

type Cell = string | number;

const SERVICE_LABEL: Record<Booking["kind"], string> = {
  luggage: "Luggage storage",
  room: "Room",
  class: "Cooking class",
};

/** "2026-12-18 14:05" in the shop's timezone (sorts and reads well in a sheet). */
function shopDateTime(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: LOCATION.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}`;
}

/** One sheet row for a booking, in SHEET_HEADERS order. */
export function bookingToSheetRow(booking: Booking): Cell[] {
  const { customer } = booking;

  let what: string;
  let from: string;
  let to = "";
  let time = "";
  let quantity: number;

  if (booking.kind === "class") {
    what = getWorkshop(booking.workshopId ?? "")?.name ?? booking.workshopId ?? "Class";
    from = booking.start;
    time = booking.classTime ?? "";
    quantity = booking.people ?? 0;
  } else if (booking.kind === "room") {
    what = "Room";
    from = booking.start;
    to = booking.end;
    quantity = booking.roomQuantity ?? 1;
  } else {
    const items = booking.items ?? [];
    what = items.map((i) => `${i.quantity} × ${i.size}`).join(", ") || "Luggage";
    from = shopDateTime(booking.start);
    to = shopDateTime(booking.end);
    quantity = items.reduce((sum, i) => sum + i.quantity, 0);
  }

  return [
    shopDateTime(booking.createdAt),
    booking.ref,
    SERVICE_LABEL[booking.kind],
    what,
    from,
    to,
    time,
    quantity,
    booking.total,
    booking.currency,
    customer.name,
    customer.email,
    customer.whatsapp ?? customer.phone ?? "",
    booking.notes ?? "",
    "Requested",
  ];
}

export type SheetResult = { ok: true; skipped?: boolean } | { ok: false; error: string };

/**
 * Best-effort: the request is already saved and the owner already emailed, so a
 * sheet failure must never fail the guest's submit — callers only log it.
 */
export async function appendBookingToSheet(booking: Booking): Promise<SheetResult> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_WEBHOOK_SECRET;
  if (!url) return { ok: true, skipped: true };
  if (!secret) return { ok: false, error: "GOOGLE_SHEET_WEBHOOK_SECRET is not set" };

  try {
    const response = await fetch(url, {
      method: "POST",
      // Apps Script reads the body as text; text/plain avoids a CORS-style preflight.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, headers: SHEET_HEADERS, row: bookingToSheetRow(booking) }),
      signal: AbortSignal.timeout(8000),
    });
    const body = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !body?.ok) {
      return { ok: false, error: body?.error ?? `Sheet webhook answered ${response.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
