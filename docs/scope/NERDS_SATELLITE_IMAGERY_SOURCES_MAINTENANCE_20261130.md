# 4nR-NERDS — SATELLITE IMAGERY PROVIDERS AND MAINTENANCE REQUIREMENTS

**Date:** 30 November 2026
**Status:** Approved cross-application requirement; **not yet implemented or tested**.
**Repository:** clarkgraff/NERDS_CODEX (active NERDS development repository).
**Authority:** User explicitly required the CRONKITE multi-source satellite imagery catalogue and seven-day maintenance behavior in NERDS as well.

**Scope:** Add the same supplier options, provenance fields, freshness verification, selective caching and imagery maintenance design to NERDS' Cesium mapping interface. Respect NERDS' independent operation and route-planning requirements.

## Approved supplier catalogue

| Provider/product | Access type | Primary purpose | Integration / provenance |
|---|---|---|---|
| NASA GIBS MODIS | Open public WMS/WMTS | Daily optical/environmental layers | NASA GIBS time-enabled layers; acquisition/observation time where supplied |
| NASA GIBS VIIRS | Open public WMS/WMTS | Fires, night lights, smoke, environmental change | NASA GIBS time-enabled layers |
| Copernicus Sentinel-1 SAR | Open data; Copernicus account/API quota | Cloud-penetrating radar imagery | CDSE catalogue STAC/OData and suitable render/processing service |
| Copernicus Sentinel-2 | Open data; Copernicus account/API quota | Recent optical scenes | CDSE catalogue and Sentinel Hub WMS/WMTS, subject to current quota |
| Copernicus Sentinel-3 | Open data; Copernicus quota | Coarse-scale ocean/land observations | CDSE catalogue; use appropriate visualisation |
| USGS Landsat 8/9 Collection 2 | Open data | Historical and recent land imagery | USGS catalogue/STAC and cloud-optimised raster; rendered tiles as needed |
| NASA Harmonized Landsat/Sentinel-2 (HLS) | Open data; distribution access conditions | More frequent cross-mission observations | NASA data catalogue and scene-specific assets; do not mislabel 30 m products as 10 m |
| NOAA GOES | Public open data | Frequently refreshed weather imagery, Americas | NOAA/NODD products; derive imagery from NetCDF when pre-rendered tiles unavailable |
| JMA Himawari | Public data subject to distributor limits | Frequently refreshed Asia-Pacific weather imagery | Approved JMA/distribution imagery endpoint |
| EUMETSAT Meteosat | Open/registered/licensed according to product | Weather imagery for Europe/Africa | Product-specific registered access and terms |
| USGS/USDA NAIP | Public aerial orthophotography, US | High-detail historic aerial basemap | USGS image service; geographic/date-dependent coverage |
| IGN BD ORTHO | French government aerial service subject to usage terms | High-detail France basemap | Géoplateforme WMS/WMTS; geographic/date-dependent coverage |
| Esri World Imagery | Licensed/service terms | Detailed conventional basemap | Imagery provider/distributor attributions; metadata may be incomplete |
| Google Maps satellite | Licensed/service terms and configured access | Detailed conventional basemap | Only authorised Google/Cesium ion integration |
| PlanetScope | Commercial; optional | Near-daily commercial optical scenes | Require user-supplied entitlements, credentials and spending caps |
| Custom WMS/WMTS/STAC/XYZ | Source-specific | Extensible imagery catalogue | Validate capabilities, provider metadata, licensing and provenance |

NASA GIBS: https://nasa-gibs.github.io/gibs-api-docs/access-basics/
Copernicus APIs: https://dataspace.copernicus.eu/analyse/apis
Copernicus quotas: https://documentation.dataspace.copernicus.eu/Quotas.html
USGS Landsat access: https://www.usgs.gov/landsat-missions/landsat-data-access
NOAA open data: https://www.noaa.gov/nodd/datasets
IGN Géoplateforme WMTS: https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetCapabilities

## Required user controls and status

- Preserve the existing **BASE MAP** and **APPEARANCE** controls. Add an independent **IMAGERY SOURCE** selector and, where applicable, **IMAGERY PRODUCT**, **MOST RECENT / HISTORICAL DATE**, **MAXIMUM CLOUD COVER**, **REFRESH IMAGERY STATUS** and overlay opacity. Standard road/vector imagery is not mistaken for a dated satellite acquisition.
- Where supported, overlay dated imagery on the selected detailed basemap. Keep camera position, zoom, map overlays, application layout, saved project/workspace and current selections unchanged while switching suppliers.
- For imagery actually covering the selected map location/ROI, always display **ACQUISITION DATE/TIME** (UTC, or date range/multiple scenes for mosaics), **GROUND RESOLUTION** (metres per pixel; distinguish native resolution from rendered map scale), and **SUPPLIER** (original acquisition producer separately from distributor/service). Optional fields: cloud cover, collection identifier, processing date, product type, scene footprint, verification time, coverage completeness.
- If a supplier does not expose a field, display **NOT AVAILABLE**. If a composite contains varying acquisitions, do not present one misleading date for the whole visible mosaic.
- Upon imagery-source selection, ROI change or explicit manual refresh, query the provider's **scene catalogue/metadata endpoint** when supported; compare most recent qualifying acquisition with the currently displayed image. A successful tile download does **not** prove the imagery is latest.
- States: **LATEST SUITABLE VERIFIED**, **NEWER AVAILABLE**, **CURRENCY UNVERIFIED**, **SUPPLIER UNAVAILABLE**, **AUTHENTICATION REQUIRED**, **QUOTA EXCEEDED** and **NO COVERAGE**. Qualification takes account of acquisition time, coverage, resolution, cloud/quality metrics, and source product; a newer, cloud-covered image must not silently replace a clear earlier one.
- Provider health and acquisition metadata refresh independently of map rendering. Error, stale-data, missing-metadata and offline states must be visible and logged.
- Save the imagery source, layer, opacity and date selection as part of the user workspace/project. Never leak API secrets into logs, configuration files committed to Git, UI URLs or telemetry.

## Seven-day imagery maintenance (default ON; user-controllable)

- **Inactivity definition:** seven consecutive 24-hour days without **user-initiated satellite imagery requests** (not general application inactivity).
- At threshold and every further seven days of continued imagery-request inactivity, run an autonomous **catalogue/metadata check** for all configured sources across **all saved ROIs**. Do not initiate global downloads, scans outside saved ROIs, or unrestricted archives.
- When new usable imagery is identified, download/cache **only authorised scene assets or tiles** needed for those saved ROIs, subject to provider rights, bounded storage, per-provider quota, metered-network policy and explicit spending caps. Default to no chargeable downloads absent prior explicit user authorisation.
- Cache replacements are validated and then swapped atomically; preserve the prior working cache, active map view and saved workspace.
- If offline, suspended or shut down, a consented Windows scheduled task/maintenance worker may run at the next available system opportunity. It must not install an invisible persistently running service by default.
- Maintenance report: last success, next eligibility, source, ROI, acquisition date, resolution, supplier, result, cache change, bytes, usage, and error/retry reason. Add **RUN MAINTENANCE NOW** and **AUTO-REFRESH AFTER 7 DAYS — ON/OFF**.
- High-frequency weather imagery currently being actively displayed can update under its own operational refresh controls, independent of the seven-day inactive maintenance.
- Each provider must have request throttling, pagination/timeout handling, retry/backoff, credential protection, attribution and license checks. Publicly available data does not automatically mean unlimited cost-free API, processing or redistribution.

## Delivery and verification

- Use standard remote APIs and map-tile services; **no full-source satellite archive shall be pre-downloaded or bundled in the installer**. Cache ROI-scoped imagery only when needed.
- Direct WMS/WMTS tiled sources can be connected to Cesium. STAC/COG/NetCDF/SAR raw products may require a converter, tiling service or supported renderer; DO NOT label raw assets as ready-to-display Cesium layers without a verified rendering path.
- Functional acceptance requires live catalogue queries, time-series selection, metadata-source proof, provider outage and no-coverage tests, licensing/quota tests, scene comparison, cache rollback, and simulated seven-day inactivity. No claim of completion from a source-list dropdown alone.
- Preserve all third-party attribution and copyright information. No provider is assumed permanently free, accessible or capable of reporting acquisition time everywhere.

## NERDS-specific acceptance

- Preserve the existing Cesium map, high-resolution satellite imagery, user path/waypoints, project/route state, and controls while providers change.
- Source imagery is for visual inspection and reference, **not** a source of automated vessel-safety or marine-chart-aware routing decisions.
- The separate MARINE CHARTS display toggle remains **OFF by default**. This requirement neither replaces charts nor adds automated chart-based validation to the beta.
- NERDS must remain functional for saved projects and existing cached reference data while off-network; imagery catalogue refresh may fail gracefully without disabling route editing.
- Keep the seven-day maintenance implementation optional (default ON, operator can disable), bounded, source-aware and independent of other applications.
- This addendum records requirements and does not imply that imagery integration, installer updates or field testing have been completed.
