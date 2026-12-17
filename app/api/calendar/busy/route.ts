import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getGoogleBusyRange, getGoogleBusyTimes } from "@/lib/calendar";
import { addDaysStr, chileTodayStr, isValidDateStr, slotsForDate } from "@/lib/scheduling";
import { clientIp, pruneRateLimit, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_RANGE_DAYS = 42;

/**
 * GET /api/calendar/busy?date=YYYY-MM-DD
 *   → { date, busy, dbBusy, gBusy, allHours }
 * GET /api/calendar/busy?from=YYYY-MM-DD&days=14
 *   → { from, days: { [date]: { busy, dbBusy, gBusy, allHours } } }
 * Fusiona las reservas de la base local con los eventos de Google Calendar.
 */
export async function GET(req: NextRequest) {
  pruneRateLimit();
  const rl = rateLimit(`busy:${clientIp(req)}`, 90, 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Demasiadas consultas de disponibilidad." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const url = new URL(req.url);
  const rangeFrom = url.searchParams.get("from");

  // --- Rango de días (una sola consulta a Google) ---
  if (rangeFrom) {
    if (!isValidDateStr(rangeFrom)) return NextResponse.json({ error: "Fecha inválida" }, { status: 400 });
    const today = chileTodayStr();
    const start = rangeFrom < today ? today : rangeFrom;
    const reqDays = Number(url.searchParams.get("days") || "14");
    const days = Math.min(Math.max(Number.isFinite(reqDays) ? Math.trunc(reqDays) : 14, 1), MAX_RANGE_DAYS);
    const dates: string[] = [];
    for (let i = 0; i < days; i += 1) dates.push(addDaysStr(start, i));

    const dbRows = await prisma.appointment.findMany({
      where: { date: { gte: dates[0], lte: dates[dates.length - 1] }, status: { not: "cancelled" } },
      select: { date: true, time: true },
    });
    const gMap = await getGoogleBusyRange(start, days);

    const out: Record<string, { busy: string[]; dbBusy: string[]; gBusy: string[]; allHours: string[] }> = {};
    for (const d of dates) {
      const dbBusy = dbRows.filter((r) => r.date === d).map((r) => r.time);
      const gBusy = gMap[d] || [];
      out[d] = { busy: [...new Set([...dbBusy, ...gBusy])], dbBusy, gBusy, allHours: slotsForDate(d) };
    }
    return NextResponse.json({ from: start, days: out });
  }

  // --- Un día específico ---
  const date = url.searchParams.get("date");
  if (!date || !isValidDateStr(date)) {
    return NextResponse.json({ error: "Indica una fecha válida (date=YYYY-MM-DD)" }, { status: 400 });
  }
  const [dbRows, gBusy] = await Promise.all([
    prisma.appointment.findMany({
      where: { date, status: { not: "cancelled" } },
      select: { time: true },
    }),
    getGoogleBusyTimes(date),
  ]);
  const dbBusy = dbRows.map((a) => a.time);
  const busy = [...new Set([...dbBusy, ...gBusy])];
  return NextResponse.json({
    date,
    busy,
    dbBusy,
    gBusy,
    allHours: slotsForDate(date),
    closed: slotsForDate(date).length === 0,
  });
}
