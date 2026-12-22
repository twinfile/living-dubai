import { defineAdapter } from '../../../../server/src/core/adapter.ts';
import { readings } from '../../../../server/src/adapters/env/_readings.ts';

/** Gulf water off Dubai Creek. Open-Meteo marine sea level; Dubai Municipality gauges are not a public live feed. */
const AT = { lat: 25.265, lon: 55.31 };
const URL = 'https://marine-api.open-meteo.com/v1/marine?latitude=25.265&longitude=55.310&current=sea_level_height_msl&timezone=Asia%2FDubai';

export default defineAdapter({
  id: 'tide-dubai',
  intervalMs: 15 * 60e3,
  staleAfterMs: 90 * 60e3,
  async poll(ctx) {
    const j = await ctx.json<{ current?: { time?: string; sea_level_height_msl?: number } }>(URL);
    const level = j.current?.sea_level_height_msl, t = Date.parse(j.current?.time ?? '');
    if (level == null || !Number.isFinite(level) || !Number.isFinite(t)) throw new Error('Open-Meteo marine sea level missing');
    const prev = ctx.cacheGet<{ t: number; level: number }>('prev');
    const rate = prev && t > prev.t ? (level - prev.level) / ((t - prev.t) / 3600e3) : 0;
    ctx.cacheSet('prev', { t, level }, 6 * 3600e3);
    const trend = Math.abs(rate) < 0.02 ? 'steady' : rate > 0 ? 'rising' : 'falling';
    ctx.env('tide', { levelMsl: +level.toFixed(2), trend, rateMPerH: +rate.toFixed(2), datum: 'MSL', station: 'Open-Meteo marine, Gulf off Dubai Creek' }, t, 'estimated');
    ctx.setEntities([{
      id: 'tide-dubai:gulf', kind: 'gauge', source: 'tide-dubai', basis: 'estimated', label: 'Gulf water off Dubai Creek', ...AT, t,
      props: { readings: readings([['Water level', level, 'm above mean sea level'], ['Change', rate, 'm an hour']]), status: trend, url: 'https://open-meteo.com/en/docs/marine-weather-api' },
    }]);
  },
});
