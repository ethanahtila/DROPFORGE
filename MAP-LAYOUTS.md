# Daily maps and 20-minute layouts

- `rotation(now)` retains the existing America/New_York daily map selection.
- `layoutRotation(now)` selects one of six authored setups. It uses 1,200,000ms slots, aligned to local :00/:20/:40 in Cedarville, including daylight-saving changes. The six setups repeat every two hours.
- `create(config)` samples its clock once. `layout`, `layoutSlot`, `layoutStarted` and `map` are fixed on the new match state. As of 21.1, the seasonal calendar appearance refreshes at Eastern midnight while physical geometry stays pinned. A match that crosses a boundary continues on its original setup.
- `view(state, player)` sends those identifiers. Player inputs cannot select a layout. Standard online queues, private squads, ranked and bot matches use the same selection; the waiting island and Practice Range keep their dedicated fixed layouts.

## Fixed content

`buildLayout(base, index)` applies fixed furnishing recipes to a map template once on first use. There is no per-frame random layout generator or background wall replacement. Each room selects a coordinated placement from the six presets. A verified alternate corner is used if loot or a structural obstacle occupies the preferred position. Complete floor/ceiling finishes, wall trim, light panels, main furniture and storage finish the room. The appearance uses the existing procedural materials.

Terrain, coastlines, roads, exterior building shells, structural floors, stairs and chest coordinates remain stable for the daily map. The layouts change room furnishing arrangements and outdoor cover. Non-city rooms have full-height divisions, open doorways with headers, and a clear 7.2m main corridor. City rooms keep their established corridor and stair geometry. This feature does not shuffle the entire street network.

Loot contents, zone rarities and the separated station locations retain their existing per-match rules. A room layout is shared between matches in its time slot, but their opened chests, loose loot, operators, damage and other match state stay independent.

## Collision and rendering

`mapFor(world)` resolves the pinned map preset. Collision grids, bot navigation, facilities, loot interactions, minimaps, prediction and rendering all use that resolution. A weak state-to-layout reference keeps an active match stable even when an old idle cache entry is removed. Navigation and facility caches include the preset in their keys.

`Renderer.setMap(map, calendar, layout)` builds static visibility chunks before play and reuses them whenever that identity is unchanged. `render()` only culls/draws static geometry; it never compiles furniture. Temporary chunk vertices are released after GPU upload. Animated props, players and effects remain dynamic as required by gameplay.

## Editing and checking

The preset recipes and timing helpers are in core.js, the static loading path is in render.js, and the lobby countdown/prediction wiring are in app.js. No new service or package is needed.

Run `npm ci --omit=dev`, `npm run build`, then `npm test`. Focused coverage is in test/layout210.test.cjs, test/layout-online210.test.cjs and test/layout-render210.test.cjs. The build regenerates PLAY.html from the same sources for offline bot play.

## 21.1 seasonal visibility and refresh

Solstice presets include distinct facade accents and verified courtyard cover positions. The lobby shows the currently offered setup; the match HUD names the setup actually in use. A match started before a 20-minute boundary retains its earlier setup, while new matches use the next one.

`refreshCalendar(state, now)` only recomputes the seasonal calendar when the cached Eastern day expires or the clock moves backward. The simulation checks it once per second. A changed season/holiday key rebuilds cosmetic static art once; physical objects, crates, navigation and layout identity are unchanged. Ordinary frames keep reusing the prepared buffers.
