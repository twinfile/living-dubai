import { listedHolidays } from '@twinfile/feeds';
import { defineAdapter, localTime } from '../../../../server/src/core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';

/**
 * UAE public holidays. Nager.Date does not publish AE. Fixed dates follow Cabinet Resolution No. 27 of 2024.
 * Islamic dates follow moon sighting; 2026 days are the announced private-sector holidays, 2027 days are expected.
 */
export default defineAdapter({
  id: 'us-holidays',
  intervalMs: 12 * 3600e3,
  async poll(ctx) {
    const now = Date.now(), out: CityEvent[] = [];
    for (const h of listedHolidays({ country: 'AE' })) {
      const start = localTime(`${h.date} 00:00`);
      const last = localTime(`${h.endDate ?? h.date} 00:00`);
      if (!start || !last) continue;
      const end = last + 864e5 - 1;
      if (end < now - 864e5 || start > now + 400 * 864e5) continue;
      out.push({
        id: 'us-holidays:' + h.date + ':' + h.name, kind: 'community', source: 'us-holidays', title: h.name,
        detail: h.expected ? 'Expected date; Islamic holidays follow moon sighting.' : 'UAE public holiday.',
        lat: CENTER.lat, lon: CENTER.lon, t: now, start, end,
        severity: 0, basis: 'scheduled', url: h.citation.url,
        expires: end, props: { allDay: true, expected: !!h.expected },
      });
    }
    ctx.setEvents(out);
  },
});
