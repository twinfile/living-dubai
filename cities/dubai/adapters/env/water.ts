import { marineSeaLevel, SOURCES } from '@twinfile/feeds';
import { defineAdapter } from '../../../../server/src/core/adapter.ts';
import { readings } from '../../../../server/src/adapters/env/_readings.ts';

/** Gulf water off Dubai Creek. Open-Meteo marine sea level; Dubai Municipality gauges are not a public live feed. */
const AT = { lat: 25.265, lon: 55.31 };

export default defineAdapter({
  id: 'tide-dubai',
  intervalMs: 15 * 60e3,
  staleAfterMs: 90 * 60e3,
  async poll(ctx) {
    const rec = await marineSeaLevel({ at: AT, tz: 'Asia/Dubai' });
    const prev = ctx.cacheGet<{ t: number; level: number }>('prev');
    const rate = prev && rec.t > prev.t ? (rec.levelMsl - prev.level) / ((rec.t - prev.t) / 3600e3) : 0;
    ctx.cacheSet('prev', { t: rec.t, level: rec.levelMsl }, 6 * 3600e3);
    const trend = Math.abs(rate) < 0.02 ? 'steady' : rate > 0 ? 'rising' : 'falling';
    ctx.env('tide', { levelMsl: +rec.levelMsl.toFixed(2), trend, rateMPerH: +rate.toFixed(2), datum: 'MSL', station: 'Open-Meteo marine, Gulf off Dubai Creek' }, rec.t, 'estimated');
    ctx.setEntities([{
      id: 'tide-dubai:gulf', kind: 'gauge', source: 'tide-dubai', basis: 'estimated', label: 'Gulf water off Dubai Creek', ...AT, t: rec.t,
      props: { readings: readings([['Water level', rec.levelMsl, 'm above mean sea level'], ['Change', rate, 'm an hour']]), status: trend, url: SOURCES['open-meteo'].marineDocs },
    }]);
  },
});
