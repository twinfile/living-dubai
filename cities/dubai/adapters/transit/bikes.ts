import { gbfsStations } from '@twinfile/feeds';
import { defineAdapter } from '../../../../server/src/core/adapter.ts';
import { BOUNDS, type Entity } from '../../../../shared/model.ts';

const INFO = 'https://careem.publicbikesystem.net/customer/gbfs/v3.0/station_information';
const STATUS = 'https://careem.publicbikesystem.net/customer/gbfs/v3.0/station_status';
const PAGE = 'https://www.careem.com/en-AE/careem-bike/';

/** Careem Bike docks (GBFS 3.0). */
export default defineAdapter({
  id: 'careem-bike',
  intervalMs: 60e3,
  async poll(ctx) {
    const rows = await gbfsStations({ infoUrl: INFO, statusUrl: STATUS, bounds: BOUNDS, ebikeTypeIds: ['EFIT', 'BOOST', 'ASTRO', 'ICONIC'] });
    const out: Entity[] = rows.map((row) => {
      const out0 = !row.renting && !row.returning;
      return {
        id: 'careem-bike:' + row.id.replace(/^gbfs:/, ''), kind: 'bikeshare', source: 'careem-bike', label: row.name, lat: row.lat, lon: row.lon, t: row.t, basis: 'observed', expires: Date.now() + 15 * 60e3,
        props: { bikes: row.bikes, ebikes: row.ebikes, docks: row.docks, capacity: row.capacity, status: out0 ? 'Out of service' : !row.renting ? 'Returns only' : !row.returning ? 'Rentals only' : undefined, url: PAGE },
      };
    });
    if (!out.length) throw new Error('no Careem Bike stations in bounds');
    ctx.setEntities(out);
  },
});
