import { defineAdapter, localTime } from '../../../../server/src/core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';

/**
 * UAE public holidays. Nager.Date does not publish AE. Fixed dates follow Cabinet Resolution No. 27 of 2024.
 * Islamic dates follow moon sighting; 2026 days are the announced private-sector holidays, 2027 days are expected.
 */
const DAYS: { date: string; title: string; end?: string; expected?: boolean }[] = [
  { date: '2026-01-01', title: "New Year's Day" },
  { date: '2026-03-19', title: 'Eid Al Fitr', end: '2026-03-22' },
  { date: '2026-05-26', title: 'Arafah Day and Eid Al Adha', end: '2026-05-29' },
  { date: '2026-06-15', title: 'Hijri New Year' },
  { date: '2026-08-28', title: "Prophet's Birthday" },
  { date: '2026-12-02', title: 'National Day', end: '2026-12-03' },
  { date: '2027-01-01', title: "New Year's Day" },
  { date: '2027-03-09', title: 'Eid Al Fitr', end: '2027-03-12', expected: true },
  { date: '2027-05-15', title: 'Arafah Day and Eid Al Adha', end: '2027-05-18', expected: true },
  { date: '2027-06-06', title: 'Hijri New Year', expected: true },
  { date: '2027-08-14', title: "Prophet's Birthday", expected: true },
  { date: '2027-12-02', title: 'National Day', end: '2027-12-03' },
];

export default defineAdapter({
  id: 'us-holidays',
  intervalMs: 12 * 3600e3,
  async poll(ctx) {
    const now = Date.now(), out: CityEvent[] = [];
    for (const h of DAYS) {
      const start = localTime(`${h.date} 00:00`);
      const last = localTime(`${h.end ?? h.date} 00:00`);
      if (!start || !last) continue;
      const end = last + 864e5 - 1;
      if (end < now - 864e5 || start > now + 400 * 864e5) continue;
      out.push({
        id: 'us-holidays:' + h.date + ':' + h.title, kind: 'community', source: 'us-holidays', title: h.title,
        detail: h.expected ? 'Expected date; Islamic holidays follow moon sighting.' : 'UAE public holiday.',
        lat: CENTER.lat, lon: CENTER.lon, t: now, start, end,
        severity: 0, basis: 'scheduled', url: 'https://u.ae/en/information-and-services/public-holidays-and-religious-affairs/public-holidays',
        expires: end, props: { allDay: true, expected: !!h.expected },
      });
    }
    ctx.setEvents(out);
  },
});
