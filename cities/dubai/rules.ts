import type { Rule } from '../../server/src/intel/engine.ts';

export const RULES: Rule[] = [
  { id: 'weather', run(c) {
    const w = c.env('weather');
    if (w?.tempC != null && (w.gustMps ?? 0) > 13.4) c.emit({ id: 'wind', kind: 'weather', text: `${Math.round(w.tempC)}°C with gusts to ${Math.round(w.gustMps * 3.6)} km/h at Dubai International.`, certainty: 'observed', lat: 25.2498, lon: 55.371, weight: 0.55, sources: ['weather-now'] });
    if (w?.tempC != null && w.tempC >= 42) c.emit({ id: 'heat', kind: 'weather', text: `${Math.round(w.tempC)}°C at Dubai International.`, certainty: 'observed', lat: 25.2498, lon: 55.371, weight: 0.6, sources: ['weather-now'] });
  } },
  { id: 'air', run(c) {
    const a = c.env('air'); if (a?.aqi != null && a.aqi > 100) c.emit({ id: 'aqi', kind: 'weather', text: `Air quality near Dubai is ${a.category ?? 'unhealthy'} (AQI ${a.aqi}).`, certainty: a.stations?.length ? 'observed' : 'inferred', weight: 0.7, sources: ['air-quality'] });
  } },
  { id: 'tide', run(c) {
    const t = c.env('tide'); if (t?.levelMsl == null) return;
    if (t.levelMsl >= 0.7) c.emit({ id: 'high-tide', kind: 'flood', text: `The Gulf off Dubai is ${t.levelMsl.toFixed(2)} m above mean sea level, ${t.trend ?? 'high'}.`, certainty: 'inferred', lat: 25.265, lon: 55.31, weight: 0.55, sources: ['tide-dubai'] });
  } },
  { id: 'fire', run(c) {
    const fires = c.events('fire').filter((e) => e.source === 'firms-fires');
    if (fires[0]) c.emit({ id: 'firms', kind: 'weather', text: `${fires.length === 1 ? 'A satellite fire detection is' : fires.length + ' satellite fire detections are'} inside the city bounds.`, certainty: 'observed', lat: fires[0].lat, lon: fires[0].lon, weight: 0.75, evidence: fires.slice(0, 4), sources: ['firms-fires'] });
  } },
  { id: 'sky', run(c) {
    const a = c.env('aurora'); if (a?.kp >= 8) c.emit({ id: 'aurora', kind: 'sky', text: `Geomagnetic storm: Kp ${a.kp}. Aurora this far south is rare, and only if skies are dark and clear.`, certainty: 'inferred', weight: 0.9, sources: ['space-weather'] });
  } },
  { id: 'holiday', run(c) {
    const today = c.events('community').find((e) => e.source === 'us-holidays' && e.start && e.start <= c.now && (e.end ?? e.start) >= c.now);
    if (today) c.emit({ id: 'holiday:' + today.id, kind: 'city', text: `Today is ${today.title}.`, certainty: 'observed', weight: 0.4, evidence: [today], sources: ['us-holidays'] });
  } },
];
