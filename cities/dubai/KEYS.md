# Recommended keys for Living Dubai

The city runs with no credentials. These keys are the ones worth adding later. Store values in local `.env` and on the Railway `living-dubai` service. Do not commit them.

`OPENWATERS_TOKEN` is already in use. It raises Open Waters AIS limits. Ships still appear without it.

## Add next

| Priority | Variable | Unlocks | Get it |
|---|---|---|---|
| 1 | `DATA_DUBAI_CLIENT_ID` and `DATA_DUBAI_CLIENT_SECRET` | DXB and DWC arrival and departure boards; RTA metro, tram and bus station lists and static GTFS | Register at [data.dubai](https://data.dubai), then request `da_flight_information_arrivals-open-api`, `da_flight_information_departures-open-api`, `rta_gtfs-open`, `rta_metro_stations-open`, and the matching tram and bus datasets. Approval can take up to 14 days. The portal has rejected automated clients; use a normal browser. |
| 2 | `OPENAQ_API_KEY` | Nearby air-quality station readings beside the CAMS model already in use | [explore.openaq.org/register](https://explore.openaq.org/register) |
| 3 | `WAQI_TOKEN` | Station AQI republished from local agencies, including Dubai monitors | [aqicn.org/data-platform/token](https://aqicn.org/data-platform/token/) |
| 4 | `EBIRD_API_KEY` | Recent bird observations around the Creek, wetlands and desert edge | [ebird.org/api/keygen](https://ebird.org/api/keygen) |
| 5 | `TICKETMASTER_API_KEY` | Dubai concerts, shows and some Expo City dates | [developer.ticketmaster.com](https://developer.ticketmaster.com/) |
| 6 | `ADSB_LOL_API_KEY` | Higher adsb.lol quota. Aircraft already run without it. Railway sets `AIRCRAFT_PROVIDER=adsb.lol`. | [adsb.lol/request](https://www.adsb.lol/request) for a lasting key, or the anonymous puzzle at [adsb.lol/mmb](https://www.adsb.lol/mmb) for a one-month key |
| 7 | `NCM_API_USER` and `NCM_API_PASSWORD` | Official UAE meteorology API, if NCM grants access | Register at [eservices.ncm.gov.ae](https://eservices.ncm.gov.ae/en/signup). This is an institution account, not open data. |

Most of these adapters are not wired yet. Adding the variable is the first step; the matching feed still has to be built.

## Optional

| Variable | When it is worth adding |
|---|---|
| `AISHUB_USERNAME` | Only if a local AIS receiver is running and sharing data with AISHub |

## Skip

| Variable | Why |
|---|---|
| `AISSTREAM_API_KEY` | aisstream.io no longer issues keys and shuts down on 31 December 2026. Open Waters already covers ships. |
| US keys such as `AIRNOW_API_KEY`, `MBTA_API_KEY`, `MASSDOT_CWZ_API_KEY`, `NPS_API_KEY` | Those services do not cover Dubai. |

## No key needed

These remain useful and public: OMDB and OMDW METAR and TAF, Open-Meteo weather, air and marine, Careem Bike GBFS, UAE holidays, FIRMS worldwide fire files, and UAE Agenda events. Expo City and Al Maktoum also need a southward bounds expansion and a rebake before those places appear on the map.
