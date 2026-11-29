# 4nR-NERDS — APPLICATION SCOPE AMENDMENT, REVISION F
## Beta v1.0.2: Geographic Recovery, Modular Control Panes, Named Workspaces and Four-Column Waypoint Overview

**Date:** 28 November 2026  
**Status:** Approved requirements; implementation and packaging must be verified separately.  
**Repository:** clarkgraff/NERDS_CODEX  
**Development directive:** docs/directives/20261128_4nR-NERDS_CODEX_Batch007_Beta_v1.0.2.md  
**Previous governing scope:** Revision E, 26 November 2026, and all previously approved SCOPE material.  
**Document control:** Additive amendment. Previous documents and historical requirements must remain unchanged, except for explicitly superseded points identified below.

---

## F0 — AUTHORITY, SCOPE AND PRECEDENCE

1. Revision F codifies approved additions and clarified interface behaviour for NERDS Beta v1.0.2.
2. All unrelated requirements of original master SCOPE, Rev D, Rev E and Batch 006 remain in force. Preserve their files and original wording.
3. The following specific refinements supersede older conflicting descriptions:
   - INFORMATION / ERROR & STATUS is an independently managed pane within the RIGHT-HAND CONTROL GROUP, not a full-width bottom pane.
   - The right control group consists of multiple independent functional panes, rather than one monolithic containing form.
   - Every independent pane can be vertically reordered and expanded/collapsed.
   - EDIT USER PATH active state flashes **RED** at approximately 1 Hz; PLACE MAP PIN remains **GREEN** when active.
   - Each waypoint heading contains **FOUR** aligned one-line columns: waypoint; FROM; NM; duration DD;HH;MM. This supersedes the earlier three-column-only heading.
4. Beta acceptance is based on an operational Windows executable and real test evidence. Source code, logs, a screenshot or a directive does not alone establish a completed installed release.
5. Preserve all existing user projects, precise waypoints, USER PATH, geographic data, route records and local development changes.

## F1 — IMMEDIATE BETA v1.0.2 OBJECTIVES

1. Deliver a working, testable executable using the latest local development source, incorporating completed Batch 006 work and high-priority routing/UI corrections.
2. Prioritise geographic topology correctness, focused geographic inspection, modular pane/workspace layout and the four-column collapsed waypoint trip overview.
3. Continue incomplete previously approved road maps, Valhalla, ferry routing, marine charts, offline imagery, font settings and geographic acquisition without removing them or masking their state.
4. Do not hold up an accurately labelled partial test beta for worldwide data completion; equally, do not claim that an incomplete mandatory requirement has passed.
5. Do not begin from an older remote branch if newer CODEX development is present locally. Make a recoverable local backup first.

## F2 — AUTOMATIC FOCUSED GEOGRAPHIC SEARCH / ROI RECOVERY

### F2.1 Conditions and area

1. When the user zooms into the map near an unresolved route leg, suspected land crossing, unsupported harbour/channel approach or repairable waterway gap, NERDS shall automatically initiate a focused geographic investigation.
2. The ROI must reflect visible map bounds, map zoom, affected route geometry, waypoint positions and sufficient adjacent geographic connectivity.
3. Avoid repeated searches on a route without an identified problem; debounce, deduplicate and make long-running operations cancellable.
4. Provide explicit manual investigation of the currently visible ROI.
5. Use progressive spatial refinement rather than relying on a fixed small tile/round ceiling that prevents detailed coastal work.

### F2.2 Source use

1. Evaluate all applicable available local sources first: OSM coastlines/land/river/channel geometry, water masks, local regional/world networks, detailed geographic tiles, port and ferry evidence, bathymetry, ENC information where legally and technically appropriate, cached imagery, source indexes and other retained geographic evidence.
2. An ONLINE acquisition mode may use authorised external geographic sources subject to rights, available capacity, provenance and verification.
3. OFFLINE mode must not initiate network downloads.
4. Reuse existing prepared data, avoid duplicate acquisition and report missing or insufficient evidence accurately.
5. Do not silently elevate imagery observations or ferry relations to certified navigability evidence.

### F2.3 Results and protection

1. Report current coverage, requested and available resolution, source provenance, processing and validation results.
2. Recalculate only what is supported and practical; preserve previously valid route geometry.
3. Explicitly identify unsupported links, land intersections and unresolved endpoint gaps.
4. Never move user waypoints, silently rewrite USER PATH or use fictitious water connections to force route completion.
5. Keep user evaluation of route viability distinct from any optional future vessel-specific clearance assessment.

## F3 — RIGHT-HAND INFORMATION / ERROR & STATUS PANE

1. Implement a separately managed INFORMATION / ERROR & STATUS pane **inside the RIGHT-HAND CONTROL GROUP**. It may be reordered among other right-hand panes.
2. Remove the redundant full-width bottom status pane, but preserve its useful messages and history in the new modular pane/event subsystem.
3. The pane shall support independent collapse/expand, appropriate height resizing, independent scrolling and persistent layout.
4. Retain log/event history, timestamps, detailed error/warning categories, expandable records, copy/export and relevant retry/cancel controls.
5. Present focused geographic investigation progress: ROI, affected leg, source datasets, local cache hits, unavailable sources, downloads attempted/completed/failed, tile preparation, refinement resolution, validation, effective route settings and unresolved conditions.
6. Include clear operation states such as QUEUED, INSPECTING, ACQUIRING, PREPARING, VALIDATING, RECALCULATING, COMPLETE, PARTIALLY COMPLETE, UNRESOLVED, FAILED and CANCELLED.
7. Differentiate offline-disabled downloads, zero downloads because source coverage is local, zero downloads because no approved source exists, and actual data transfer failures.
8. Ordinary users must see readable structured diagnostics, not an unformatted raw JSON payload; retain raw technical records only in an optional detailed view.
9. Critical errors must remain discoverable even if the pane is collapsed.

## F4 — MODULAR AND REORDERABLE RIGHT CONTROL GROUP

### F4.1 Default pane division

The existing right control group shall be divided into independent functional panes, with the following proposed initial arrangement:

1. **ROUTE PLOT** — Mode, start/destination and route setup.
2. **VOYAGE SCHEDULING** — Departure date/time, time zones and daylight-saving settings.
3. **MISSION OBJECTIVE** — Route optimisation objective.
4. **VESSEL PREFERENCES** — Vessel speed, route/coastal preferences, applicable service settings.
5. **ROUTE REFINEMENT** — Plot/refine route, missing coverage recovery and ROI acquisition.
6. **ROUTE ANALYSIS** — Leg analysis, alternatives, cache/source inspection and other relevant analytical controls.
7. **INFORMATION / ERROR & STATUS** — Event log, investigations, progress and errors.

The list groups functionality already approved or added by Batch 007; it does not authorise removal of existing controls not specifically named.

### F4.2 Universal pane contract

1. Every right-hand functional pane must be independently collapsible/expandable. Collapsed form consists of its heading/title bar only.
2. LMC on the title bar toggles collapsed/expanded state. A dedicated drag handle vertically reorders panes.
3. Panes may be moved above or below any other pane in the same stack, regardless of current collapsed state.
4. Provide a clear drop/insertion indicator and safeguards against accidental dragging while operating controls.
5. Support individual height adjustment where meaningful, independent content scrolling, and existing side-group width resizing.
6. Persist per-pane order, height, visibility and expanded/collapsed state.
7. Maintain accessible control behaviour and readability in light and dark palettes.
8. Apply compatible universal pane management to other separately stacked control groups where appropriate.
9. Reordering a pane must never reorder waypoints, alter route calculations or modify project data.

## F5 — MULTIPLE NAMED WORKSPACES

### F5.1 Top toolbar controls

1. Provide a permanently visible **SAVE WORKSPACE** button on the top application toolbar.
2. Provide a **WORKSPACES** selector that displays the active named workspace and can switch saved arrangements.
3. Clearly distinguish workspace-layout actions from expedition PROJECT save/open actions.

### F5.2 Workspace operations

Implement:

- NEW WORKSPACE, from current arrangement.
- SAVE WORKSPACE, replacing the selected saved layout.
- SAVE WORKSPACE AS, creating a distinct layout under another name.
- OPEN/LOAD WORKSPACE from saved list.
- RENAME WORKSPACE.
- DELETE WORKSPACE with user confirmation.
- IMPORT WORKSPACE with compatibility/error checks.
- EXPORT WORKSPACE for portable backup.
- DISCARD UNSAVED LAYOUT CHANGES / RELOAD SAVED WORKSPACE.
- RESTORE DEFAULT WORKSPACE.

Protect a standard **DEFAULT** workspace against accidental overwrite or deletion. Do not impose an arbitrary small maximum number of named workspaces.

### F5.3 Persisted content and isolation

1. Persist left/right group widths, independent pane vertical order, pane heights where relevant, visibility and collapsed/expanded states, along with other established workspace-layout preferences.
2. Retain stable workspace identity, unique user-visible name, schema version and modification timestamp.
3. Store layouts separately from project data in the established Windows application-data location, with reliable writes and recovery from corrupt records.
4. Remember and restore the last active named workspace on application launch. Persist user-created layouts across application upgrades.
5. Indicate unsaved layout changes and acknowledge SAVE WORKSPACE only after verified persistence.
6. Workspace save/load/switch must not change waypoints, waypoint order, USER PATH, project metadata, calculated routes, source data or running acquisitions.
7. Preserve existing project keyboard shortcuts; use nonconflicting shortcuts and established menus for workspace management.

## F6 — FOUR-COLUMN WAYPOINT HEADING AND COLLAPSED VOYAGE SCAN

### F6.1 Permanent heading content

Each waypoint entry displays FOUR aligned data columns within the existing compact heading height:

| Column | Visible field | Alignment |
| --- | --- | --- |
| 1 | Current waypoint number and name | Left |
| 2 | FROM preceding waypoint number/name; for first waypoint = START POINT | Fixed left-aligned column |
| 3 | Actual calculated incoming-leg distance, NM | Right |
| 4 | Actual calculated incoming-leg duration, DD;HH;MM | Right |

**Illustrative only; these numbers are not route measurements:**

    01 — HAMBURG       = START POINT                     —           —
    02 — KIEL          FROM 01 — HAMBURG              48.6 NM     00;08;06
    03 — LÜBECK        FROM 02 — KIEL                 57.2 NM     00;09;32
    04 — ROSTOCK       FROM 03 — LÜBECK               64.1 NM     00;10;41

### F6.2 Behaviour

1. The four-column heading appears both when the waypoint card is **COLLAPSED** and when it is **EXPANDED**.
2. Expanding shows existing details below the heading. Do not add extra rows or increase the compact heading's vertical footprint.
3. Column 2 begins at a constant horizontal position; both numeric columns align right. Use actual grid/column layout, not hardcoded text spaces.
4. The distance is derived from the actual supported routed incoming leg rather than an automatically substituted straight line.
5. The duration is derived from the same incoming leg and applicable transport/speed settings. The display is per leg, not cumulative voyage duration.
6. Use the approved **DD;HH;MM** days;hours;minutes format, with leading zeroes, expandable days and clear tooltip/help description.
7. A published ferry-crossing time is not a substitute for the expedition vessel's distance-and-speed-based travel duration.
8. Unresolved measurements display **UNRESOLVED** rather than estimates invented without sufficient route evidence; never leave stale values visible after a route change.
9. Update all affected headers on routing/refinement, waypoint insert/delete/reorder/drag, transport or vessel-speed changes, original/reverse direction and project save/reopen.
10. The first waypoint displays START POINT with no incoming leg distance or duration.
11. Preserve existing controls in the heading and all existing waypoint card details. Use a responsive layout that retains leg-distance and duration visibility when collapsed.

## F7 — EDIT USER PATH VISUAL STATE REVISION

1. Idle label: **EDIT USER PATH**.
2. Active label: **EDITING USER PATH**; flashing **RED** approximately 1 Hz.
3. End editing: return label and visual state to normal; no route editing outside the active mode.
4. **PLACE MAP PIN** retains the previously approved flashing **GREEN** active indication; do not apply the RED revision to that control.
5. Preserve ENTER MAP COORDINATES behaviour without redundant +; retain selection, drag, original/reverse route state and informative tooltips.
6. Verify the visual states and functional safeguards in both LIGHT and DARK modes.

## F8 — ROUTING GEOGRAPHY, ISLAND AND HARBOUR REGRESSIONS

### F8.1 Global/transferable handling

1. Route calculations must distinguish connected water network, coarse-grid uncertainty, mapped land crossings, channel/ferry evidence and harbour endpoint gaps.
2. Use detailed island and coastline polygons and local waterway/harbour topology where available.
3. Recheck computed segments against the best available land evidence; a coarse source must not override known mapped land.
4. Reject visibly unsupported land-crossing connections as successful water routes.
5. Avoid unsupported rectangular geographic detours; preserve accurate partial/unresolved leg outcomes.
6. Do not hardcode corrective routes at named test ports: repair the underlying geographically reusable system.

### F8.2 Baltic observed regression locations

- **Lübeck:** previously observed successful autonomous waterway routing; preserve.
- **Vyborg:** apparent island/peninsula crossings and approximately 8.846 NM access gap; correction/validation required.
- **Haapsalu:** partial coastal/island routing; excessive angular or unresolved sections remain.
- **Helsinki:** some apparent island avoidance; unresolved offshore approach.
- **Kronstadt / St. Petersburg:** investigate routing through the actual mapped flood-protection-barrier navigation passages rather than assuming any crossing is valid.
- **Gdańsk:** moving a user waypoint to the large-ship harbour enabled a connected route; retain precise user waypoint control and allow separate identified arrival-place records.
- **Klaipėda:** approximately 7.367 NM unresolved maritime access despite placement in harbour channel; inspect geographic network and source coverage.
- **Świnoujście / Świna:** approximately 9.384 NM gap; investigate port/channel topology and waterway connectivity.
- **Koszalin:** approximately 14.509 NM offshore/inland separation was accurately identified as unresolved; do not invent sea access.
- **Rønne / Karlskrona / Stralsund:** continue Rev E/Batch 006 ferry-derived geographic connectivity and harbour approaches with source attribution and gap integrity.

These distances are historical field-test observations, not newly calculated route measurements.

### F8.3 Eastern Caribbean field test

The Season Two Eastern Caribbean test showed user-observed oversized rectangular/angled detours, questionable island-water topology near the Lesser Antilles / Antigua-Barbuda / Virgin Islands, unresolved offshore connections and coverage recovery UNRESOLVED.

Record these as geographic/regression investigation targets. Do not claim a specific island intersection based solely on screenshot appearance. Check the actual current route geometry against locally sourced land data.

## F9 — EFFECTIVE ROUTE PREFERENCES

1. Confirm route preference selections, including CUSTOM OFFSHORE DISTANCE, affect applicable routing logic.
2. Verify the separate enable/bypass state of the coastal preference and prevent silent discrepancies with displayed controls.
3. Differentiate soft coastal-separation preference from mandatory restrictions; 0 NM means no requested buffer.
4. Report effective settings, unsupported modes and bypass conditions in the INFORMATION pane.
5. Preserve all existing manual USER PATH and route alternative functions.
6. Never represent incomplete topology as a problem solved by a preference setting.

## F10 — DISCOVER GEOGRAPHIC LOCATION

1. Right-click discovery captures exact WGS84 map coordinate.
2. Inspect locally available named features, settlements, harbours, wharves, businesses, ferry terminals, waterways and landmarks.
3. Distinguish exact feature identification from a nearby candidate; show geographic separation and provenance.
4. Provide an optional external Google Maps coordinate lookup without mandatory paid API integration.
5. Respect data-source and provider licensing; do not invent feature names.
6. Do not modify current user waypoints or USER PATH through discovery.
7. CHEKOV/SURVEYOR geographic research may contribute source intelligence, without becoming a required runtime dependency.


### F10.1 Direct coordinate-to-name discovery — approved clarification, 29 November 2026

**Observed Beta v1.0.2 deficiency:** Right-click DISCOVER GEOGRAPHIC LOCATION shows WGS84 coordinates and an irrelevant CRONKITE placeholder; WORLDWIDE PLACE SEARCH and optional online **forward** search do not identify a geographic point simply because latitude/longitude were pasted into their place-name query field.

**Authoritative requirement:** From the original clicked WGS84 point, NERDS shall provide offline-first **reverse geographic discovery** within DISCOVER GEOGRAPHIC LOCATION itself, without copying coordinates or requiring a separately configured AI assistant. It shall:

1. Preserve exact clicked coordinates and distinguish them from any nearby candidate's coordinates or an administrative area centroid.
2. Reuse the installed offline gazetteer, local geographic feature index and accessible geospatial boundary/source records to identify the most specific supportable locality and nearby named features; implement actual coordinate/proximity querying instead of reusing a textual name-search API as-is.
3. Return available municipality, state/province, country, local district or neighbourhood, and relevant nearby roads, geographic features, landmarks, businesses, ports, wharves and waterways with measured distances and source attribution. Identify containing versus nearby versus unavailable evidence; do not invent exact matches.
4. Provide a separate, explicitly optional **ONLINE REVERSE GEOCODING** action that sends numeric latitude/longitude to an authorised reverse-capable provider, with source/provider error handling, attribution and licensing compliance. Preserve existing forward place-name search independently. No paid Google API dependency.
5. Show resulting facts in the GEOGRAPHIC LOCATION UI, with COPY COORDINATES, optional RESEARCH LOCATION ONLINE and ADD AS WAYPOINT using original clicked coordinates unless the user explicitly chooses otherwise.
6. Remove the irrelevant CRONKITE planned-service message; preserve CRONKITE/SURVEYOR/CHEKOV as independent optional systems and do not make 4nR-AI a requirement.
7. Report no-match or missing-coverage states clearly; visual labels rendered by a map service are not proof that those records are available to the local search index.

**Regression reference:** WGS84 **51.849612° N, 12.219694° E**, identified by the user's separate external geographic search as **Dessau-Roßlau, Saxony-Anhalt, Germany**, near Ziebigk / Georgengarten. Treat this as an expected verification case, not a hardcoded result. Also test a riverfront/wharf and a location outside available offline coverage.

This clarification adds details to F10 without deleting or weakening any earlier approved SCOPE requirement. See full implementation and executable acceptance details in Batch 007 Section 13.1.

## F11 — RETAINED PREVIOUS SCOPE

1. **MARINE CHARTS:** Required independent ON/OFF display, default OFF, real georeferenced charts and coverage/attribution where available. Do not conflate parsing with display. Automated vessel-specific clearance is not a current-beta dependency.
2. **VALHALLA / BY LAND:** Local Valhalla 3.9.1; true offline road-following routes and georeferenced road maps; incoming leg transport-mode semantics and user override preserved.
3. **FERRY ROUTES:** Independent layer on satellite and compatible map backgrounds, ferry terminal names/inspection, source-connected ferry evidence, separate vessel duration from ferry-service published duration.
4. **IMAGERY:** Legal locally retained satellite/aerial source indexing, local Cesium tile availability and genuine offline tests. Online imagery alone is not an offline asset.
5. **FONTS & LABELS:** Separate interface and map-label controls, persisted across restarts and map styles.
6. **CRONKITE:** No runtime waiting message or mandatory external application; preserve existing approved pending-waypoint receiver protection, status indications, metadata, routing exclusion and approval/rejection.
7. **CHEKOV:** Retain red exclamation geographic warnings and provenance details, distinct from yellow-orange CRONKITE pending discovery.
8. **OTHER UI:** Preserve original/reverse route controls, map pin, coordinate dialog, informative tooltips, all map modes, light/dark operation, duration formatting and project persistence.
9. **SOURCE DATA:** Inventory and reuse earlier acquisitions; keep massive raw datasets outside source Git history; retain rights and provenance.

## F12 — VERIFICATION, PACKAGING AND DELIVERY

### F12.1 Test coverage

1. Verify geographic regression cases in F8 with current executable and evidence.
2. Verify zoom-triggered ROI refinement, source reuse/acquisition, proper logged outcomes and no waypoint alteration.
3. Verify right-side seven-pane architecture, independent collapse/expand, drag order, resize and scrolling.
4. Verify multiple named workspace creation, toolbar SAVE, dropdown switching, persistence, import/export, restoration and layout isolation from projects.
5. Verify four-column waypoint headings in collapsed and expanded states, including recalculation, first point, unresolved legs, route reversals and saved/reopened projects.
6. Verify blinking RED EDITING USER PATH, GREEN PLACING MAP PIN and light/dark states.
7. Verify available offline Valhalla, ferry overlay, chart display and local imagery with external network disconnected.
8. Run previous regression tests. Skipped or unavailable tests are reported as not run, not passed.

### F12.2 Installer and evidence

1. Provide an actual Windows **Beta v1.0.2** executable, verified launchable with current source.
2. Package a properly branded MSI with copyright, third-party attributions, checksum, previous-version upgrade/uninstall behaviour and preservation of user workspaces/projects/caches.
3. Record build/version, branch/SHA, executable and MSI output paths, test evidence, screenshots, data acquisition results, failed/unverified features and omissions.
4. An unfinished installer must not be described as delivered; a build with incomplete requirements must be explicitly labelled as such.
5. Preserve previous recoverable application builds and relevant local source.

## F13 — GITHUB SOURCE CONTROL AND DOCUMENT HISTORY

1. This SCOPE amendment and the consolidated Batch 007 directive are documentation additions only; they do not by themselves back up CODEX's newest local uncommitted source.
2. Keep historical SCOPE/Batch 006 documentation unchanged.
3. Preserve CODEX local uncommitted work and untracked files; inventory and back up safely before resets or destructive operations.
4. Stage and push only appropriate source/documentation after reviewing large files and secret risks. Never force-push.
5. Verify remote commit SHA and distinguish a documentation branch backup from a complete local-source backup.
6. Do not automatically merge this documentation branch into the development branch while local CODEX work is active; integrate under the source-control workflow.

**END — 4nR-NERDS APPLICATION SCOPE, REVISION F — 28 NOVEMBER 2026.**
