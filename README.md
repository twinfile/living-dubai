# Living Dubai

**A miniature Dubai that runs on the real city's live data, from the Creek to the Palm.** Careem Bike docks, aircraft at Dubai International, Gulf water off the Creek and the weather at DXB move with the real city.

Part of [Living World](https://world.pja.fyi), a globe of places other people have built. Built on [Living Boston](https://github.com/RealMithrandir/living-boston).

**Build your own city:** [Start a city](docs/NEW_CITY.md). One folder holds the place; the worldwide bake builds its map from open data.

![Downtown Dubai, the Creek and the Gulf coast as a 3D miniature](docs/media/skyline.jpg)

| | |
|---|---|
| ![Downtown Dubai after dark](docs/media/night.jpg) | ![Dubai International Airport](docs/media/dxb.jpg) |
| ![Dubai Creek](docs/media/creek.jpg) | ![Fog preview over Downtown Dubai](docs/media/fog.jpg) |
| ![Dubai Marina](docs/media/marina.jpg) | ![Palm Jumeirah](docs/media/palm.jpg) |
| ![Greater Dubai from the Creek to the Marina](docs/media/whole.jpg) | ![Downtown towers above the fountains](docs/media/downtown.jpg) |

## What it does

- **A real place.** Buildings, streets, rail, Dubai Creek, Downtown, the Palm and DXB come from OpenStreetMap, Overture Maps and open elevation tiles, baked for Dubai from the Creek to the Marina.
- **Real motion.** Careem Bike docks fill and empty with the live station list. Aircraft around Dubai International and vessels in the Gulf and the Creek come from the worldwide feeds. RTA metro, tram and bus lines stay still: live vehicle positions are not published.
- **Real conditions.** Sun, moon, cloud, rain, visibility, dust and wind shape the scene. The 48-hour forecast and air quality follow the same live feeds. The weather is the METAR at OMDB, filled in by Open-Meteo. Gulf water in the model rises and falls with the Open-Meteo marine sea-level model.
- **A city that notices things.** Rules read across sources: heat or gusts at DXB, poor air, a high Gulf, a satellite fire detection, a UAE public holiday. Each note says whether it is observed and what it rests on.
- **Landmarks.** Burj Khalifa, Dubai Mall, the Museum of the Future, Dubai Frame, Burj Al Arab and Ain Dubai are marked as venues. Satellite fire detections appear when a pass sees one inside the city. Safecast is watched and drawn only if a current local reading appears.
- **Also:** search, saved views, weather and time previews, playback, ambient mode, source health.

Every item shows its source, its age, and whether it is *observed, estimated, scheduled, historical* or *simulated*.

## Run it

Needs Node 22.12 or newer. Node 20.19 and later 20 releases also work.

```sh
git clone https://github.com/twinfile/living-dubai && cd living-dubai
npm install
npm run bake      # needs uv; builds the map from the GCC States OSM extract
npm run build
npm start         # http://localhost:8787
```

`.env.example` already sets `CITY=dubai`. No keys are needed. Recommended keys to add later are listed in [cities/dubai/KEYS.md](cities/dubai/KEYS.md). `npm run dev` gives hot reload on port 5173.

The bake needs [uv](https://docs.astral.sh/uv/), several GB of disk, and a few minutes. All of it runs on Linux and macOS, and on Windows inside WSL.

**Deploy it** on a small server with Docker and Cloudflare: [docs/DEPLOY.md](docs/DEPLOY.md).

## How it works

```
 public sources ──► adapters ──► store ──► one shared stream ──► browser
                       │           ├──► rules ──► observations
                       │           └──► SQLite history
 OSM · Overture · elevation ──► bake ──► compressed tiles ──► browser
```

Three.js with hand-written shaders, one Node process, SQLite, server-sent events. Everything about this place is in `cities/dubai/`. `cities/boston/` and `cities/seattle/` stay as engine references. Details: [ARCHITECTURE.md](ARCHITECTURE.md), [writing an adapter](docs/ADAPTERS.md).

## Data

The records live in `cities/dubai/registry/` and `registry/engine.json`. Probe one with `CITY=dubai npm run probe -- '<id>' 10`.

Dubai feeds in use: weather at OMDB, the 48-hour forecast, CAMS air quality, Careem Bike, Open-Meteo marine sea level off the Creek, worldwide FIRMS fire detections, a Safecast watch, NOAA space weather, UAE public holidays, and mapped landmarks. NWS alerts, NEXRAD radar, AirNow monitors, USGS gauges and ACIS climate records cover the United States and stay off. Dubai Municipality tide gauges are not a public live feed.

Worldwide feeds: aircraft, ships, Open-Meteo, sky, earthquakes and iNaturalist.

Keys worth adding later, and the ones to skip, are in [cities/dubai/KEYS.md](cities/dubai/KEYS.md).

Privacy: no named people, no 311 street addresses, no camera video.

## Other cities

A city is one folder, `cities/<id>/`. To start yours, follow [docs/NEW_CITY.md](docs/NEW_CITY.md). The engine default remains Boston when `CITY` is unset; this fork sets Dubai in `.env.example`, the Dockerfile and Compose.

Keep the OpenStreetMap attribution with the tiles. The default aircraft feed is for personal, non-commercial use.

About still shows **Built on Living Boston** and **Part of Living World**. That credit is how people find the other places.

## Using it

Drag to pan, right-drag to turn and tilt, scroll to zoom. On touch, pinch and twist. Click anything; double-click a vehicle to ride along.
`/` search · `L` layers · `P` places · `T` time and playback · `M` ambient · `H` hide interface · `?` about

## Known limits

- Building heights come from mapped values or from the kind of building. Trees, lit windows and some street detail are stylized.
- RTA live vehicles are not published. Static GTFS on Dubai Pulse needs a portal grant, so metro lines appear only after a public zip is added to the bake.
- Gulf water follows a marine model, not a Dubai Municipality gauge.
- No NWS alerts, no NEXRAD radar, and no live RTA map.

## Development

`npm test` · `npm run typecheck` · `CITY=dubai npm run probe -- 'careem|tide|weather|firms' 20`

Code is [MIT](LICENSE). Data keeps its own licenses. Not affiliated with or endorsed by the Government of Dubai, RTA, Careem or any data provider. Not for navigation or safety decisions.
