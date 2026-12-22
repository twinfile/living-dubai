import { defineAdapter } from '../../../../server/src/core/adapter.ts';

const CHECKED = Date.parse('2026-12-22T12:00:00Z');
const VENUES = [
  { key: 'burj-khalifa', name: 'Burj Khalifa', kind: 'landmark', lat: 25.197197, lon: 55.274376 },
  { key: 'dubai-mall', name: 'Dubai Mall', kind: 'mall', lat: 25.1985, lon: 55.2796 },
  { key: 'museum-of-the-future', name: 'Museum of the Future', kind: 'museum', lat: 25.2194, lon: 55.2819 },
  { key: 'dubai-frame', name: 'Dubai Frame', kind: 'landmark', lat: 25.2355, lon: 55.3004 },
  { key: 'burj-al-arab', name: 'Burj Al Arab', kind: 'landmark', lat: 25.1412, lon: 55.1853 },
  { key: 'ain-dubai', name: 'Ain Dubai', kind: 'landmark', lat: 25.0797, lon: 55.122 },
];

/** Downtown, Jumeirah and Bluewaters landmarks. Points are mapped locations. */
export default defineAdapter({
  id: 'venues',
  intervalMs: 24 * 3600e3,
  async poll(ctx) {
    ctx.setEntities(VENUES.map((v) => ({
      id: 'venues:' + v.key, kind: 'venue' as const, source: 'venues', label: v.name, lat: v.lat, lon: v.lon, t: CHECKED, basis: 'observed' as const,
      props: { venue: v.key, kind: v.kind },
    })));
  },
});
