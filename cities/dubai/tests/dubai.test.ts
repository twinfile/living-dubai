import { describe, expect, it } from 'vitest';
import { loadAdapters, loadRegistry } from '../../../server/src/core/load.ts';
import { localTime } from '../../../server/src/core/adapter.ts';
import { Intelligence } from '../../../server/src/intel/engine.ts';
import { Store } from '../../../server/src/core/store.ts';
import { RULES } from '../rules.ts';

describe('time', () => {
  it('parses times in Dubai, which keeps UTC+4 all year', () => {
    expect(localTime('2026-11-30 19:05')).toBe(Date.parse('2026-11-30T19:05:00+04:00'));
    expect(localTime('2026-07-04T21:30:00')).toBe(Date.parse('2026-07-04T21:30:00+04:00'));
  });
});

describe('feeds', () => {
  it('does not load Boston, Chattanooga or Inglewood feed ids', async () => {
    const ids = (await loadAdapters()).map((a) => a.id);
    expect(ids.filter((id) => /boston|mbta|bluebikes|logan|kbos|carta|chattanooga|inglewood|culvercity|metro-bikes|caltrans/i.test(id))).toEqual([]);
    expect(ids).toEqual(expect.arrayContaining(['weather-now', 'weather-forecast', 'air-quality', 'radar', 'nws-alerts', 'tide-dubai', 'careem-bike', 'safecast', 'safecast-air', 'firms-fires', 'space-weather', 'us-holidays', 'venues']));
  });
  it('keeps RTA live vehicles and municipal tide gauges off the map', () => {
    const reg = loadRegistry();
    expect(reg.find((r) => r.id === 'rta-gtfs-rt')?.status).toBe('restricted');
    expect(reg.find((r) => r.id === 'dm-tide')?.status).toBe('unavailable');
    expect(reg.find((r) => r.id === 'nws-alerts')?.status).toBe('unavailable');
  });
  it('notices a strong geomagnetic storm and a holiday', () => {
    const now = Date.parse('2027-01-01T08:00:00Z'), s = new Store();
    s.setEnv({ key: 'aurora', value: { kp: 8 }, t: now, source: 'space-weather', basis: 'observed' });
    s.setEvents('us-holidays', '', [{ id: "us-holidays:2027-01-01:New Year's Day", kind: 'community', source: 'us-holidays', title: "New Year's Day", t: now, start: Date.parse('2026-12-31T20:00:00Z'), end: Date.parse('2027-01-01T19:59:59Z'), severity: 0, basis: 'scheduled', props: { allDay: true } }]);
    new Intelligence(s, null, RULES).tick(now);
    expect([...s.observations.values()].map((o) => o.id)).toEqual(expect.arrayContaining(['aurora', "holiday:us-holidays:2027-01-01:New Year's Day"]));
  });
});
