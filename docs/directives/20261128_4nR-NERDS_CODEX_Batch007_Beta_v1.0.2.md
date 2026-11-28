# 4nR-NERDS — CODEX DEVELOPMENT DIRECTIVE
## BATCH 007 — BETA v1.0.2: Consolidated Routing, Geographic Intelligence, Modular Workspace and Interface

**Originally issued:** 27 November 2026  
**Consolidated:** 28 November 2026  
**Target:** 4nR-NERDS BETA v1.0.2  
**Application repository:** C:\DATA_DRIVE\GITHUB\NERDS_CODEX  
**Governing new amendment:** docs/scope/20261128_4nR-NERDS_Scope_Amendment_RevF.md  
**Status:** Approved requirements; implementation and executable acceptance require independent verification.  
**Document function:** Complete consolidated Batch 007 marching orders. This file adds the approved four-column waypoint display, modular pane/workspace architecture and field-test requirements without withdrawing Batch 006 or historical SCOPE.

### Directive precedence

1. Original master SCOPE and previous approved SCOPE amendments remain preserved.
2. Rev D governs current-beta marine-chart display, CRONKITE receiver safeguards, duration formatting, buttons and related controls.
3. Rev E and Batch 006 govern offline Valhalla, ferry mapping/terminal intelligence, imagery acquisition, font controls and other retained work.
4. Rev F and this consolidated Batch 007 govern the newest additions and specific UI corrections.
5. **Specific updated requirements:** INFORMATION / ERROR & STATUS is a modular RIGHT-HAND pane, NOT a full-width bottom pane; EDITING USER PATH blinks RED rather than the older GREEN instruction; waypoint headings have FOUR columns (not the older three), including leg distance and leg duration. Unrelated requirements are unchanged.

---

## 1. MANDATORY PRESERVATION AND INITIAL AUDIT

1. Inspect the newest local CODEX source, current beta executable, tracked/untracked modifications, Git status, existing Valhalla 3.9.1 installation, local map databases, offline imagery packages, ferry indexes and nautical chart collections before editing.
2. Identify which Batch 006 work has actually been implemented, tested and packaged. Never conflate a reported result with an independently verified executable result.
3. Preserve original saved projects, waypoint locations, USER PATH, geographic libraries, source history, earlier documentation, existing installer configuration and previously approved controls.
4. Establish a verified local recoverable backup of all relevant working source, including material not committed to Git.
5. Do not reset to an older GitHub branch or overwrite current local CODEX work. Do not force-push.
6. Do not stage large raw geographic assets, secrets, generated build output or unknown untracked directories indiscriminately.
7. Keep NERDS operational independently of CRONKITE, SURVEYOR, CHEKOV and other 4nR applications.
8. Document actual implementation status and any incomplete scope honestly.

## 2. PRIORITY AND DELIVERY ORDER

**P0 — LAUNCHABLE v1.0.2:** Protect working source, integrate completed Batch 006 improvements, correct known land-crossing defects, expose focused geographic ROI investigation, implement modular right-hand panes, named workspaces, four-column waypoint headers, correct EDIT USER PATH indication and produce an actual testable Windows build.

**P1 — ROUTING VALIDITY:** Improve island, peninsula, coastline, narrow-channel and harbour connectivity. Preserve proper explicit unresolved results rather than fabricate routes.

**P2 — DATA AND MAP LAYERS:** Complete previously approved local OSM/Valhalla, independent FERRY ROUTES, genuine MARINE CHARTS display, legal offline imagery, coverage indexing, provenance and acquisition.

**P3 — FULL INTERFACE AND REGRESSION:** Complete independent FONTS & LABELS, map-location discovery, other retained UI controls and regression cases.

Do not postpone a useful, accurately labelled v1.0.2 preview to await worldwide dataset completeness. Do not claim all beta acceptance requirements are met when a required feature remains incomplete.

## 3. AUTOMATIC FOCUSED GEOGRAPHIC ROI INVESTIGATION

### 3.1 Triggers and geographic focus

When the user zooms into a portion of a route with an unresolved connector, suspected land crossing, unsupported harbour or river approach, or a potentially repairable waterway gap, automatically initiate a focused, bounded geographic investigation. Do not require repeated manual use of RECOVER MISSING COVERAGE.

Determine ROI from the visible Cesium viewport, zoom/scale, problematic route geometry, nearby source topology and relevant waypoint positions. Include enough context outside the viewport to avoid truncating a connected candidate passage. Provide a manual investigate-visible-ROI command. Do not repeatedly trigger recovery simply because a user pans or zooms over a valid route.

Implement debounce, cancellation, work deduplication, incremental reuse and resource-aware stopping conditions.

### 3.2 Inspect all available relevant evidence

Investigate local OSM extracts, coastlines, island/land multipolygons, waterways, canals, rivers, channel and port topology, ferry and terminal geography, worldwide and regional water grids, detailed water-area masks, prepared local geographic packages, bathymetry, ENC records where legally usable, available offline imagery for visual research, CHEKOV/SURVEYOR evidence where present and approved online geographic sources when enabled.

OFFLINE means no network requests. ONLINE may acquire authorised missing data with licensing, provenance, storage and checksum controls. Reuse cached source data before downloading.

The previously inspected recovery implementation had limited tile/round budgets. Those implementation ceilings must not prevent progressive, targeted examination of a relevant ROI. Retain safe resource limits and explain when they stop refinement.

### 3.3 Refinement and integrity

Identify an affected leg; inventory current coverage; prepare higher-resolution data as needed; inspect land polygons and channel connectivity; attempt a supported recalculation; preserve already valid leg sections; validate geometry against the best available land evidence; and clearly distinguish COMPLETE, PARTIALLY COMPLETE, UNRESOLVED and FAILED.

Do not move waypoints, silently re-route USER PATH, connect unsupported endpoints with straight lines, infer certified navigability from aerial imagery, or label a failed coverage operation as successful.

## 4. MODULAR RIGHT-HAND CONTROL GROUP — MANDATORY ARCHITECTURE

Break up the previous monolithic RIGHT CONTROL GROUP into separately managed functional panes. Proposed default order and assignments are:

1. **ROUTE PLOT** — Transport mode, start location, destination and related existing route setup.
2. **VOYAGE SCHEDULING** — Departure date/time, time zone and DST handling.
3. **MISSION OBJECTIVE** — Routing/optimisation objective controls.
4. **VESSEL PREFERENCES** — Vessel speed, route preferences, coastal separation and applicable transport/road-service settings.
5. **ROUTE REFINEMENT** — Plot route, refinement, geographic ROI investigation, coverage recovery and authorised acquisition controls.
6. **ROUTE ANALYSIS** — Route alternatives, leg calculations, geographic coverage/cache inspection and existing related analytical functions.
7. **INFORMATION / ERROR & STATUS** — Scrollable progress, application events, source evidence, warnings, errors and diagnostic history.

This list is a logical grouping, not permission to omit controls. Audit every existing right-hand control and place it in the appropriate functional pane without loss.

### 4.1 Universal pane behaviour

Every independent pane must support:

- Individual EXPAND/COLLAPSE; collapsed state displays title bar only.
- LMC on its title bar to toggle expand/collapse; use a distinct dedicated handle for dragging.
- Vertical drag-and-drop reordering to any position in its side-panel stack, whether collapsed or expanded.
- Clear insertion position while dragging; no inadvertent activation of contained controls.
- Independent vertical resizing where relevant and independent content scrolling.
- Persisted visibility, vertical order, height and collapsed/expanded state.
- Light/dark readability and keyboard-accessible management where feasible.
- No coupling of a pane's state to the expansion or order of other panes.

Retain horizontal resizing of the overall left and right side panels. Apply equivalent independent-panes behaviour to other stacked control groups as appropriate. Do not confuse pane reordering with waypoint reordering.

### 4.2 INFORMATION / ERROR & STATUS location and content

This pane is a member of the RIGHT-HAND stack and must be draggable, collapsible and resizable like other panes. It is **not** a full-width bottom panel. Remove the redundant full-width status strip/pane, while migrating its useful messages and historical information.

It must display persistent event history and contextual details: ROI location and bounds, affected leg, source files and dates, resolutions available/requested, cached sources found, missing coverage, each authorised acquisition attempt, downloads actually completed/failed, geographic tiles prepared, validation checks, selected preferences, recalculations and unresolved outcomes.

Use meaningful states (QUEUED, INSPECTING, ACQUIRING, PREPARING, VALIDATING, RECALCULATING, COMPLETE, PARTIALLY COMPLETE, UNRESOLVED, FAILED, CANCELLED), clear critical warnings, scrollable records, expandable details, retry/cancel where applicable and copy/export logs.

Replace raw JSON presented to ordinary users with structured readable fields; retain raw diagnostics behind an optional detail view. Specifically differentiate 0 downloads due to offline mode, existing local coverage, lack of approved source or actual failure. A successful operation does not itself prove coverage was repaired.

## 5. NAMED WORKSPACE SYSTEM — TOP TOOLBAR AND MANAGEMENT

### 5.1 Always-visible controls

Provide a permanent **SAVE WORKSPACE** button on the top toolbar and a **WORKSPACES** selector that identifies the active named workspace. These are layout controls; they do not replace NERDS project SAVE/OPEN.

### 5.2 Functions

Provide NEW WORKSPACE, SAVE WORKSPACE, SAVE WORKSPACE AS, OPEN/LOAD WORKSPACE, RENAME WORKSPACE, DELETE WORKSPACE with confirmation, IMPORT WORKSPACE, EXPORT WORKSPACE, RELOAD SAVED WORKSPACE/DISCARD UNSAVED LAYOUT CHANGES, and RESTORE DEFAULT WORKSPACE.

Preserve a protected DEFAULT workspace that cannot be accidentally deleted or overwritten. Permit multiple user-defined workspaces without an arbitrary small cap. Show unsaved layout changes and acknowledge saving only after confirmed persistence. Invalid import must fail without destroying valid workspaces.

### 5.3 Workspace contents

Store each workspace's stable ID, name, format version, last-updated timestamp, panel widths, vertical pane order, per-pane height where relevant, visibility and collapsed/expanded state, and other application layout settings previously established as workspace settings.

Store this separately from expedition projects in the standard Windows application data location. Use safe/atomic writes where possible and recovery on corrupt/missing records. Restore the last active workspace at startup and retain user-created workspaces through application upgrades.

Workspace changes must not change waypoint coordinates, waypoint order, USER PATH, route geometry/calculation, expedition project data, running acquisition state or source datasets. Preserve existing project shortcuts; avoid keyboard conflicts and expose workspace actions in the normal menu.

### 5.4 Layout acceptance

Create at least two differently arranged named workspaces, save them, switch back and forth, fully restart the executable, confirm exact pane order/dimensions/states, check unsaved layout indicator and recovery/DEFAULT behaviour. Test light and dark palettes.

## 6. WAYPOINT ENTRY HEADINGS — FOUR FIXED COLUMNS, ALWAYS VISIBLE

The waypoint heading layout is now **four aligned columns on the same compact line**, replacing the earlier three-column proposal.

| Column | Content | Alignment |
| --- | --- | --- |
| 1 | Current waypoint number and name | Left |
| 2 | FROM previous waypoint number and name; first waypoint displays = START POINT | Fixed left-aligned position |
| 3 | Actual calculated incoming-leg distance in nautical miles (NM) | Right |
| 4 | Actual calculated incoming-leg duration, DD;HH;MM (days;hours;minutes) | Right |

**Examples below are illustrative, NOT authoritative routing measurements:**

    01 — HAMBURG       = START POINT                     —           —
    02 — KIEL          FROM 01 — HAMBURG              48.6 NM     00;08;06
    03 — LÜBECK        FROM 02 — KIEL                 57.2 NM     00;09;32
    04 — ROSTOCK       FROM 03 — LÜBECK               64.1 NM     00;10;41

Requirements:

1. All FOUR columns are present in a collapsed waypoint heading; expanding shows existing details beneath the unchanged heading.
2. No extra information row and no increase in the heading's vertical footprint. Maintain consistent tab/grid positions and retain space for existing expand/collapse controls.
3. Implement actual layout columns, not string padding. At narrower widths preserve legibility and correct alignment without silently deleting the distance or duration; use responsive sizing or deliberate horizontal scrolling if unavoidable.
4. Distance is the actual geographic/road/ferry-supported routed leg distance, not a substituted straight-line distance.
5. Duration is calculated from that same **individual incoming leg**, based on its transport mode and applicable routing/speed assumptions. Do not accidentally display cumulative voyage duration or a published ferry schedule duration as expedition-vessel time.
6. Use the existing required DD;HH;MM duration format, with leading zeroes and expanded days when needed; label meaning in tooltip/help.
7. Where a leg has no defensible computed distance, show UNRESOLVED in its distance field; where no defensible duration exists, show UNRESOLVED in its duration field. Do not fabricate estimates or retain stale readings.
8. Update following replot/refinement, waypoint insertion/deletion/reorder/move, incoming mode/speed changes, original/reverse mode, save/reopen and any affected user-controlled change.
9. First waypoint displays START POINT with no incoming NM or duration.
10. Distances and durations remain visible at a glance when all waypoint cards are collapsed.

## 7. EDIT USER PATH AND OTHER ACTIVE CONTROL STATES

- INACTIVE: **EDIT USER PATH**, normal inactive state.
- ACTIVE: **EDITING USER PATH**, flashing **RED**, approximately one complete cycle each second (1 Hz).
- The RED active state explicitly supersedes earlier GREEN for this one control. Restore normal appearance when editing ends; do not permit accidental editing while inactive.
- **PLACE MAP PIN** remains **PLACING MAP PIN**, flashing GREEN at approximately 1 Hz when active. Remove redundant + symbols.
- **ENTER MAP COORDINATES** retains its dialog without redundant +.
- **ORIGINAL / REVERSE ROUTE** remains a clear mutually exclusive toggle with highlighted selected state (yellow per Rev D).
- Tooltips must explain purpose, state, effects, caution and consequences, in light and dark themes.

## 8. ROUTE LANDMASS AND ISLAND INTERSECTION CORRECTIONS

Recent Baltic tests show some valid winding approaches and some apparent land crossings. Correct the underlying world-capable geographic routing engine rather than introducing hardcoded location-specific exceptions.

1. Verify OSM coastlines, islands, land multipolygons, holes and topology ingest.
2. Inspect regional/wider water grids (previous inspection showed approximately 0.025-degree Europe and 0.1-degree worldwide grids) versus finer water-area preparation.
3. Use sufficiently detailed land exclusion and water-channel information wherever available.
4. Validate resulting segments against higher-quality available mapped land boundaries. A coarse fallback must not override stronger evidence.
5. Expose uncertainty and specific missing topology when a narrow passage cannot be confirmed.
6. Preserve valid sections and do not replace them with artificial rectangular detours.
7. Treat mapping connectivity and vessel-specific clearance as separate questions.

Baltic regression evidence:

- LÜBECK: successful autonomous winding waterway approach, preserve.
- VYBORG: apparent island/peninsula crossing and approximately 8.846 NM offshore gap, FAILED investigation target.
- HAAPSALU: partial island/coastal improvement, still angular/unresolved.
- HELSINKI: apparent island avoidance but excessive offshore approach; investigate.
- KRONSTADT/ST. PETERSBURG: do not presume flood-protection barrier crossing is correct; validate actual navigation openings, including S-1/S-2 where mapped.

Eastern Caribbean / Season Two field test: user-observed oversized angular/rectangular detours, inconsistent island-routing behaviour, offshore endpoint connections and coverage recovery UNRESOLVED. Investigate northern Lesser Antilles / Antigua-Barbuda / Virgin Islands with geographic provenance. Do not invent passage geometry or claim a specific island intersection solely from screenshot appearance.

## 9. HARBOUR AND WATERWAY ACCESS CORRECTIONS

- KOSZALIN: approximately 14.509 NM inland/offshore gap was an appropriate explicit unresolved maritime outcome; do not invent direct passage.
- GDAŃSK: placing a waypoint in the large-ship harbour produced a route connection; preserve user coordinate control; potential distinct maritime arrival point may be shown separately from the originally named city.
- KLAIPĖDA: approximately 7.367 NM unresolved gap even after waypoint relocation to commercial harbour/channel; investigate source-network attachment.
- ŚWINOUJŚCIE / ŚWINA: approximately 9.384 NM offshore connection gap; inspect mapped Świna waterways and port/channel network.
- RØNNE, KARLSKRONA, STRALSUND: preserve Batch 006 ferry-assisted approach evidence and regression coverage, distinguishing ferry route mapping from certified water navigation.

Verify actual connected geography, maintain port/terminal source evidence and accurately quantify unresolved gaps. Never silently move waypoints or manufacture a successful harbour connection.

## 10. ROUTE PREFERENCE ACTUAL FUNCTION

Inspect the existing coastalPreferenceEnabled flag, effective bypass logic and route preference interface. Ensure selected CUSTOM OFFSHORE DISTANCE or other preferences actually affect applicable calculations where supported; 0 NM does not impose a separation buffer. Distinguish soft preference from an enforceable restriction; disclose when unsupported, bypassed or unable to find a viable alternative. Log effective options and resulting route decisions in the INFORMATION pane. Preserve user overrides and USER PATH.

## 10A. WAYPOINT ENDPOINT PRIORITY — ZERO COASTAL SEPARATION AND TRUE MARITIME ACCESS

**Approved additional Batch 007 requirement, 28 November 2026.** Source inspection establishes that the SOFT COASTAL SEPARATION penalty and the automatic waypoint-to-water attachment are separate operations. A selected 0 NM does not presently force an exact waypoint connection; the worldwide coarse grid can independently replace near-shore routing coordinates with offshore access candidates. The 3 NM source search, 15 NM base automatic connector and 24 NM worldwide grid-scaled guard observed in the 25 November backup are **search/diagnostic thresholds, not requested stand-off distances**. Verify the latest local code before any changes.

**Authoritative principle:** A BY SEA ADD POINT in geographically supported, connected navigable water is the routing destination at its precise WGS84 coordinates. **SOFT COASTAL SEPARATION = 0 NM** means no optional coastal stand-off penalty; it does **not** guarantee a navigable connection onto land or through missing/unsafe geography. The selected preference must not silently substitute an arbitrary offshore endpoint.

1. **Preserve user coordinates.** Never silently move or replace the designated waypoint. Harbour, maritime arrival and offshore-access candidates are separately identified, sourced geographic entities, not modifications of the selected ADD POINT.
2. **Endpoint-first classification.** Before coarse-grid snapping or automaticAccess(), examine the exact coordinate against the most detailed relevant available local evidence: prepared water-area topology, mapped land exclusions, waterways, harbour/channel geometry and source network connectivity. A coarse worldwide grid classification must not override more reliable finer local evidence.
3. **Supported navigable water.** When a connected route to the exact waypoint is geographically supported, calculate and validate the entire final approach, including any junction between detailed coastal routing and coarse ocean routing. Do not create an optional stand-off merely because the coarse grid cannot represent the harbour.
4. **Land, disconnected or unsupported endpoint.** Never fabricate a sea passage. Identify a defensible distinct maritime arrival point when possible; measure and display the actual unverified gap in NM and the explicit reason (INLAND/LAND TRANSFER, MISSING COVERAGE, DISCONNECTED WATERWAY, etc.). Exclude unverified transfers from confirmed BY SEA distances and durations.
5. **Focused geographic refinement.** Automatically invoke the approved bounded ROI investigation for an unsupported near-shore destination when suitable higher-resolution evidence exists or may be acquired through authorised channels. Reuse local data first; report which sources were checked, prepared, unavailable or rejected.
6. **Separate preference from endpoint accessibility.** At 0 NM remove the optional routing penalty; at nonzero values (for example 5 NM), prefer offshore travel where practical without overriding the exact supported destination. Do not equate 0 NM with an instruction to route onto blocked land, ignore hazards or guarantee vessel clearance.
7. **Check active/bypass path.** Audit s.coastalPreferenceEnabled, options.bypass, routePreference, separationNM and effective preference propagation through main.cjs, passage.cjs and water-route.cjs. In INFORMATION / ERROR & STATUS display **REQUESTED vs EFFECTIVE**, including when the preference is bypassed or unsupported. A 5-to-0 NM change must remove the applicable soft penalty; do not claim that an unchanged route proves the preference worked.
8. **Do not conceal a geometry failure.** Do not solve this by increasing automatic connector limits, extending dotted offshore transfers, drawing a straight line to an unsupported waypoint, disabling land-intersection verification or marking unsupported access as CONNECTED.
9. **Shared waypoint continuity.** Incoming and outgoing legs must use the same verified arrival/attachment where geographic evidence supports it; otherwise show an explicitly unresolved network transition.
10. **Diagnostic evidence.** Log original waypoint coordinates, chosen grid and resolution, detailed-source classification, access-point candidate coordinates, connector distance, applicable preferences, source provenance and each exact reason the waypoint could not be reached.

**Acceptance regressions:** Northern European harbours (retain observed successful improvements), Canary Islands, Cape Verde and Eastern Caribbean/Season Two. Include: an exact near-shore point supported as connected water; a truly inland point; an explicit user-provided access location; and missing-data endpoints. Test 0 NM and nonzero SOFT COASTAL SEPARATION. Verify real route geometry, no silent waypoint movement, accurate unresolved gaps and no hardcoded regional fixes in the actual Beta v1.0.2 executable.

## 11. MARINE CHARTS — RETAINED REQUIRED DISPLAY

The independent MARINE CHARTS ON/OFF layer must work and default OFF. Display real georeferenced chart features where coverage exists, including depth contours, soundings, navigation aids, waterways/shorelines, coverage boundaries, source and edition/attribution; preserve pan/zoom/map modes and offline use from authorised local assets. Inventory local NOAA ENC and other legally available chart data. Parsing imported charts without rendering them does not satisfy acceptance.

**Current-beta limit:** Automatic chart-derived vessel-depth, air-draft or clearance blocking is NOT a prerequisite. The user evaluates route suitability. Preserve the optional future vessel assessment boundary from earlier SCOPE without adding hidden route constraints.

## 12. RETAIN BATCH 006: ROADS, FERRIES, OFFLINE IMAGERY, FONTS

### Valhalla and roads
Preserve the existing Valhalla 3.9.1 local installation and graphs; show actual locally mapped roads; connect BY LAND legs to road-following geometry, distance and time; separate service absence from absent graphs or disconnected road; verify Bordeaux–Toulouse and a second region with internet disconnected. Incoming waypoint leg mode indicates how that waypoint was reached; preserve user override.

### Ferry mapping and harbour evidence
FERRY ROUTES is an independent layer, including over SATELLITE and CARTOGRAPHIC + SATELLITE. Display ferry route geometry, readable terminal/route names and LMC terminal details, preserve offline overlays and source IDs. Use ferry terminal geometry only as supplementary evidence for candidate connected water routes, not guaranteed navigability. Compute mapped ferry distance in NM and vessel-speed duration separately from any published ferry crossing time. Retain Rønne/Karlskrona/Stralsund cases.

### Offline imagery and geographic acquisition
Inventory all existing data before downloading; preserve prior Batch 001/001B states (GEBCO 2026/TID, GSHHG, OSM water, HydroRIVERS and South America extracts). Acquire and index legal, locally retainable geographic imagery with coverage, source date, resolution, checksum, licence and attribution. Serve Cesium-compatible imagery locally and verify with network disconnected; online Esri imagery does not automatically count as retained offline imagery. Store raw archives outside Git under the established NERDS geographic data library, prepare an acquisition manifest and confirm disk/rights before bulk acquisition.

### Font controls
Preserve distinct SETTINGS → GLOBAL PREFERENCES → FONTS & LABELS controls for interface font and map-label style, size, weight, colour, halo/backing, density and category visibility. Vector ferry labels must obey those settings. Persist across startup and map modes; acknowledge limitations of labels baked into raster images.

## 13. DISCOVER GEOGRAPHIC LOCATION

Support map right-click DISCOVER GEOGRAPHIC LOCATION. At selected WGS84 coordinate, search locally available named geographic features (businesses, wharves, harbours, terminals, waterways, roads, settlements), identify exact versus nearby candidates, show distance and provenance and provide an optional Google Maps coordinate-search link externally. Do not silently move current waypoint; no mandatory paid Google API or scraping contrary to licensing. SURVEYOR/CHEKOV research may be supplemental rather than required.

## 14. CRONKITE BOUNDARY AND PROTECTION

Remove the misleading persistent **AWAITING CRONKITE CONNECTION** status; CRONKITE is not required for normal NERDS operation or the v1.0.2 release. Preserve approved receiver code, inbound metadata, yellow-orange 1 Hz pending waypoint marker/list warning, pending route exclusion, approval/rejection, duplicate handling, save/reopen and separation from CHEKOV red ! warnings. A working simulated inbox must not be reported as verified live transfer.

## 15. OTHER RETAINED CONTROLS AND PRESENTATION

- Keep DD;HH;MM for voyage/leg durations, including unresolved state.
- Preserve CHEKOV red ! geographically positioned warnings and evidence details.
- Preserve ORIGINAL/REVERSE toggle, route data, map modes and project save/reopen.
- Preserve coordinate dialog, map-pin behaviour and tooltip requirements.
- Ensure light and dark modes expose readable sliders, labels, maps, controls and warnings.
- Do not remove historical routing and interface regressions to make current tests pass.

## 16. BETA v1.0.2 TEST MATRIX

### Geographic cases
Lübeck; Gdańsk; Klaipėda; Świnoujście/Świna; Vyborg; Haapsalu; Helsinki; Kronstadt; Koszalin; Rønne; Karlskrona; Stralsund; Eastern Caribbean / Lesser Antilles route; Bordeaux–Toulouse and another Valhalla region.

### Focused ROI
Demonstrate automatic zoom-triggered investigation only when a route problem exists, accurate ROI, local reuse, online acquisition where authorised, inspect/prepare/recalculate stages, source and resolution evidence, correctly reported 0-download reasons, no waypoint movement and explicit unresolved outcomes.

### Pane/workspaces
Seven independently collapsible/reorderable right-hand panes; drag and resize without activating contained controls; INFORMATION pane in the right stack, not bottom; correct logging; two named layouts, SAVE WORKSPACE toolbar, WORKSPACES selector, save/save-as/load/restart/import/export/delete/default/invalid recovery; no project mutation.

### Waypoint headings and controls
Four headings columns visible while collapsed and expanded; fixed FROM alignment, correct NM and DD;HH;MM per incoming leg; start and unresolved; replot, edit, reorder, speed/mode and save/reopen; blinking RED EDITING USER PATH, blinking GREEN PLACING MAP PIN, consistent LIGHT/DARK.

### Offline
Offline road routing with local Valhalla, ferry routes/terminals, locally retained imagery, available marine-chart display and geographic source reuse. Clearly list unavailable data/features, not false passes.

Run existing automated regression suite and capture packaged-executable screenshots and diagnostic logs. Tests skipped because of missing environment/dependency must be recorded as NOT RUN, not PASS.

## 17. WINDOWS EXECUTABLE AND MSI DELIVERY

Produce an actual testable **4nR-NERDS BETA v1.0.2** from current verified source.

1. Validate build/version, running packaged Windows executable and core map UI.
2. Preserve product logo, 4nR branding, copyright, third-party licensing and attribution.
3. Produce a correctly configured MSI using the existing approved packaging workflow.
4. Test previous-version upgrade/uninstall, no conflicting duplicate installations, and preservation of projects, caches and workspaces.
5. Generate SHA-256 hashes and report exact installer and executable paths.
6. Preserve recoverable prior builds.
7. Do not claim that a source test, screenshot or packaging initiation proves finished MSI delivery.
8. If remaining required scope is incomplete, explicitly label the build as a test/partial beta and identify deficiencies; do not silently redefine acceptance.

Report the actual branch, source SHA, files changed, all tests run/skipped/failed, datasets reused/acquired, known gaps, screenshots and resulting installer status. No fabricated delivery claims.

## 18. SOURCE CONTROL, SCOPE AND BACKUP

Keep historical docs unchanged. Rev F is additive. Preserve all newest local CODEX work. Back up local changes including untracked but valuable work before destructive operations. Inspect staging, secrets and large files; avoid force-push and unreviewed source merges. Create verified development commits and safe backups according to the source-control mandate, and confirm remote SHA if/when user-authorised. Do not mistake a GitHub documentation backup for backup of uncommitted local executable source.

## 19. EXECUTION MANDATE

Start with the newest local working source; preserve successful Batch 006 improvements; correct geographic integrity and core UI first; produce a usable, truthfully described v1.0.2 soon rather than await global data completion.

**USER WAYPOINTS AND USER PATH ARE AUTHORITATIVE.**  
**GEOGRAPHIC EVIDENCE MUST BE REAL, WITH UNCERTAINTY EXPLICIT.**  
**OFFLINE-FIRST OPERATION MUST BE MAINTAINED.**  
**ALL USER-FACING CONTROLS MUST WORK AS LABELLED.**  
**FOUR-COLUMN WAYPOINT HEADINGS, MODULAR RIGHT-HAND PANES AND NAMED WORKSPACES ARE REQUIRED.**  
**NO PREVIOUSLY APPROVED FUNCTIONALITY MAY BE REMOVED.**  
**DELIVER AN ACTUAL TESTABLE BETA v1.0.2 AND REPORT INCOMPLETE ITEMS ACCURATELY.**

**END — 4nR-NERDS CODEX BATCH 007, CONSOLIDATED 28 NOVEMBER 2026.**
