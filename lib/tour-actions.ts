"use server";

import { getTour } from "./config";

/**
 * The departure times a tour runs on a date. As with classes every departure is
 * open — the owner confirms each request by hand — so this only validates the
 * input and lists the times.
 */
export async function getTourAvailability(slug: string, date: string): Promise<string[]> {
  const tour = getTour(slug);
  if (!tour || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return [];
  }
  return tour.departures.map((d) => d.time);
}
