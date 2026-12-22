> Flat Render upload: 30 top-level files, exactly one package.json. Upload all extracted files to your repository root together. Keep test-sources.zip zipped for GitHub.

# DROPFORGE 22.0 — Rotation · 10v10

Rotation is a separate close-quarters playlist. Fifteen fixed arena plans rotate randomly with Wipeout or Knockout every six hours (midnight, 6am, noon and 6pm UTC). A match keeps the map and mode it started with. Arenas are 180–240 metres across with covered lanes and multiple spawn exits. Public games fill twenty seats with bots. The same playlist is available offline and in private rooms.

- Wipeout lasts five minutes; the team with the most eliminations wins. Equal scores draw.
- Knockout ends at fifty team eliminations.
- Spawn directly into the arena: no plane, chests, ground loot, cards or shrinking ring.
- After dying, press **Space** to respawn. Holding Space before dying does not count. Human players never respawn automatically. Bots simulate this action after 2.5 seconds.
- Every life starts at your original spawn with full health and shield, one loaded magazine plus three reserve magazines per gun, and one of each selected equipment. Two seconds of spawn protection end immediately on attack.
- Select your class before joining; that same saved class returns on each respawn. Keys 1/2 choose primary/secondary, 3/4 choose equipment, and left click uses the selected item. Existing movement, aiming, reload and melee controls remain.

## Armory and progression

Open **Rotation Armory** from the lobby. Six independently saved loadouts each hold a primary, optional pistol secondary, two equipment slots and three perk categories. You initially own one carbine, frag and smoke equipment, and one free perk in each category. Purchase additional ordinary guns with **Merits**, a separate Rotation-only currency; mythic guns are excluded.

Earn 10 Merits per elimination, 20 for finishing, and another 40 for winning. Three Cedarville-time daily quests award 350 for 10,000 damage, 250 for 2,500 healing and 500 for eight wins. Quests award automatically. Private matches earn no permanent progression. Progress follows this browser's existing local save; it is not an account service.

Total Rotation kills unlock stun (20), sticky (45) and impact (75) equipment and additional support, handling and awareness perks. Per-gun eliminations unlock attachments; per-gun headshots unlock bronze, teal, cobalt, crimson and obsidian paint. Workshop selectors show each requirement. Purchases and unlocks persist across matches; each gun keeps its own challenge counters.

Six new functional attachments join the original four: reflex sight, thermal sight, muzzle brake, long barrel, quick magazine and angled grip. Thermal sights reveal through smoke while aiming, but cannot reveal through solid walls; Cold Blooded prevents enemy recon/thermal highlighting. Attachment/paint selections are saved per gun in each class.

## Deployment

Node 24. Build: `npm ci --omit=dev && npm run build`. Start: `npm start`. Health Check Path: `/health`. Docker context: `.`. Expected health version: **22.0**. No npm dependencies or external art downloads are needed. See DEPLOY-ON-RENDER.txt for exact upload steps.

## Earlier update notes

# DROPFORGE 21.1 — Seasonal refresh and compact timed pass

Solstice Reach now checks the Cedarville calendar at midnight during an active match, refreshing season colors and holiday decorations without changing its physical layout or collision. Checks use America/New_York, including daylight saving. Overlapping holidays have separate decoration positions. New matches still select the current 20-minute preset; six seasonal presets now have distinct facade accents and courtyard cover, with the current setup shown in the lobby and HUD. Existing matches retain their starting cover/room arrangement.

Ignition now has a shared two-calendar-month season: December 21, 2026, 12:00 AM through February 21, 2027, 12:00 AM in Cedarville. The pass shows a live days/hours/minutes/seconds countdown. Existing XP, claimed rewards, suits and emotes are preserved. New XP stops at the end; already-earned rewards remain claimable. This update does not automatically generate a replacement pass or reset anyone's progress.

The pass has a shorter header, compact reward cards with grouped actions, and collapsed XP details. Larger desktops show ten rewards, narrower/shorter desktops five, and phones two or four depending on height. Every reward remains reachable through paging; resizing keeps the current position. Very small screens or large accessibility text retain a scroll fallback.

A zero-length squad tether no longer emits invalid geometry, and tethers are not drawn between overlapping passengers inside the plane.

Render settings remain: Node 24, build `npm ci --omit=dev && npm run build`, start `npm start`, health `/health`. Docker context remains `.`. Upload the complete folder contents and verify version **21.1**. No new dependencies or external art.

---

# DROPFORGE 21.0 — Fixed 20-minute layout presets

The regular map still rotates at midnight in Cedarville, Ohio. New matches select one of six fixed furnishing/cover presets at :00, :20 and :40 each hour. A match retains its map, preset and seasonal appearance until it ends; crossing a rotation boundary never moves a building, chest or wall under a player. Online clients receive the server's choice, including for prediction, collision, interactions, minimaps and bot navigation.

Each daily island and Solstice Reach has six coordinated setups. Roads, terrain, building footprints and stairwells remain recognizable. Outdoor cover placement and indoor furnishing arrangements vary. Non-city buildings now have four enclosed rooms around a clear main corridor. City floors retain their existing rooms and stair access. Rooms receive themed beds/sofas/workbenches, storage, floor finishes, ceilings, skirting, wall panels and light fixtures. Furniture avoids chests and entrances; misplaced yard cover is removed from building walls.

Static geometry, including furniture, uploads once when the selected layout loads. Walking into a new room no longer builds furniture or replaces static buffers during a gameplay frame. Layout descriptions and spatial indices are cached, with a bounded idle-layout cache; active matches retain their own layout. Initial map loading still requires CPU/GPU work, and animated actors, loot and effects still render during play. This is not a claim that all sources of lag are solved.

Build: `npm ci --omit=dev && npm run build` · Start: `npm start` · Health: `/health` · Node: 24. Docker context remains `.`. Upload the contents of this DROPFORGE folder together and verify version **21.0** at `/health`. Existing browser saves use the same storage key and URL. No new dependencies or external art downloads.

See MAP-LAYOUTS.md for the timing and caching implementation. Earlier release notes follow.

---

# DROPFORGE 20.4 — Enclosed stair rooms and independent chest loot

Building chests now receive independent, reproducible loot rolls using each chest’s identity, floor and full position alongside the match seed. Stacked chests no longer copy one horizontal-position roll up the whole building. Standard loot quantities and zone-rarity odds remain in place; opened chests still cannot be rerolled.

City switchback stairs now sit inside enclosed stairwells, with full-height perimeter walls, a solid divider between the two flights, wider connected floor landings and a doorway at each level. A capped stair headhouse provides a doorway onto the roof. The walls close the side gaps without blocking either flight or the half-landing turn. The unused lane at roof level has a solid floor, so leaving the top landing cannot drop you through that opening.

Exterior roof stairs on the other three islands and in the Practice Range now have enclosed stair rooms too. They have an entrance at the foot of the stairs, an upper landing, a side doorway onto the roof and a solid overhead cap. Route waypoints line up with the upper doorway. Existing roof loot, landing platforms and floor access remain.

Stair treads, walls and structural floors upload with the map. Floor visibility uses actual geometry heights, keeping stair-room walls visible when looking between levels. Furniture continues to use staggered compilation. The enclosures use simple cached geometry, without art downloads or new dependencies.

All 1.20.3 wall/doorway fixes and previous gameplay remain included. Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health: `/health`. Upload all extracted folder contents together and verify version 20.4 after deployment.

---

# DROPFORGE 1.20.3 — Flush walls and fitted doorways

Building walls now keep square, full-width ends at their joins instead of receiving the rounded treatment used for props. This applies to the rotating islands, seasonal map, waiting buildings and practice houses. City room partitions overlap the underside of the next floor slab to close the narrow ceiling seam.

Closed doors now fill their actual 5.2m or 6m opening and reach its 2.9m header. Door animation draws the rotating leaf rather than an expanding axis-aligned box. Opening the door still clears the passage; closed-door collision and bullet blocking match the fitted leaf.

Structural interior walls and floor slabs upload when the map loads, so they are not temporarily absent while furniture compiles. Furniture retains the one-chunk-per-frame budget, and appending it preserves the existing structure. Chunk visibility bounds include the full wall and floor extents so long pieces do not disappear prematurely at screen edges. No high-resolution art downloads or new dependencies were added.

All 1.20.2 randomized facilities and previous gameplay features remain included. Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health: `/health`. Upload the complete folder contents and verify version 1.20.3 after deployment.

---

# DROPFORGE 1.20.2 — Scattered field facilities

Recon towers, controller satellites, respawn stations and craft stations now receive new locations for each match. There is no fixed station cluster beside a respawn point and no station in every loot zone.

- Seven respawn stations, three recon towers, three controller satellites and three craft stations occupy 16 separate zones out of 25.
- Every facility is at least 75m from other facilities. Recon, controller and craft stations of the same type are at least 180m apart; respawn stations are at least 130m apart.
- Each set of three machines uses three different rarity tiers. Respawn stations cover at least four rarity tiers, with at most two in one tier. Rarity is checked against that match's shuffled zone colors.
- Valid ground locations are cached once per map. Match setup chooses from that cache; no placement work runs during a frame. Sites avoid solid scenery, steep ground, supply crates, the shoreline and the city train corridor.
- World models, minimap icons, tactical-map labels, bot rescue routes, card swipes and class-restricted interactions all use the same match-owned coordinates. Separate matches cannot change each other's layouts.

Applies to all four islands, including the seasonal playlist, online matches and bot matches. Waiting Island and the Practice Range keep their dedicated layouts. Automatic landing boosters and all 1.20.1 content remain included.

Upload the complete folder contents together. Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health: `/health`. Verify version 1.20.2 after deployment.

---

# DROPFORGE 1.20.1 — Automatic landing boosters

Parachutes have been replaced by compact back-mounted landing boosters for transport drops, respawn flights and Aerie evacuation. No second Space press is needed. WASD still steers; Shift still dives. Near a surface, the boosters automatically brake toward 14m/s instead of the old 5m/s parachute speed, then give a safe landing. They turn off on landing. Ordinary jumps and falls still cause normal fall damage; the wingsuit travel item is unchanged.

Squad jumpmasters and hold-E detachment remain. Tethered and detached passengers both receive their own safe deployment landing. Boosters detect rooftops as well as terrain. The HUD, operator preview and controls describe automatic landings. Small cached booster packs and four exhaust triangles per visible active operator avoid large effects or art downloads. The GPU pose-buffer optimization remains included.

Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health path: `/health`. Upload the entire folder contents together and verify version 1.20.1 at your live health endpoint.

---

# DROPFORGE 1.20.0 — Squad flight and operator expansion

Five operators join the roster, bringing each class to three: Breach (assault), Echo (recon), Mason (controller), Aerie (support), and Talon (skirmisher). Preview abilities and match upgrade choices on the operator page; test all operators in the Practice Range. Venn remains the only starting unlock.

- Squad deployment randomly assigns a jumpmaster. Attached squadmates follow their jump, steering and dive. Hold E for one second in the plane or during the fall to detach. Detaching as master transfers leadership to another attached squadmate.
- Aerie surveys airborne enemies with boxed distance markers. Skyhook Evac launches nearby standing squadmates into a fresh tethered freefall with automatic landing boosters. It requires open sky; passengers can detach. Rescue Screen provides temporary cover.
- Talon hooks terrain or enemies up to 50 metres away. Terrain anchors reel Talon in; enemy hits reel the target in, prevent actions while pulling, and stun for 0.2 seconds after the pull. Solid walls stop pulls. Anchor Storm adds a charged multi-lane hook strike.
- Breach vaults low cover; Echo places a squad scanner; Mason lays a slowing trap. Their supers, passive effects, appearances and upgrade choices are distinct.

Actor transforms and pose interpolation now run in the GPU shader using reusable pose buffers instead of rebuilding transformed character vertices every frame. An inactive damage indicator no longer clears a full-screen canvas every frame. See PERFORMANCE.md for the controlled comparison and its limits.

Upload the complete folder contents together. Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health path: `/health`. Use Node 24 or the included Dockerfile. Docker build context is `.` (a directory, not a command). Keep one server instance for online rooms. PLAY.html includes offline bot play.

---

# DROPFORGE 1.19.1 — Dedicated seasonal playlist

Choose the **Solstice Reach** island tile in Game Modes. That single selection sets the map and format: **Reloaded Trios**, three players per squad, up to 99 operators. You do not need to choose a squad size or format afterward. Format buttons are hidden while the island is selected; choose a regular squad tile to leave the seasonal playlist.

- Solstice Reach is always selectable, outside the normal midnight map rotation.
- Regular public playlists rotate through Greywater Docks, Redstone Basin and Ironveil City at Cedarville midnight.
- The seasonal landscape and fixed-date holiday decorations still follow the calendar.
- Play Online and Play vs Bots both support this playlist. Its online queue is separate from regular Reloaded Trios; the authoritative simulation locks its map to Solstice Reach.
- Normal Reloaded rules apply: 20-second team respawns until ten teams remain, with card-swipe respawns still supported. No separate seasonal ranked queue is added.
- Custom Squads also offers Solstice Reach · Reloaded Trios as a fixed-map format. Existing private room map choices remain available.

All 1.19.0 training-complex features and 1.18.2 performance improvements remain included. Upload the full DROPFORGE folder contents together. Render build, start and health settings are unchanged.

---

# DROPFORGE 1.19.0 — Forge Training Complex

A rebuilt practice facility replaces the empty three-target field. Enter from Practice Range in the lobby. Weapon selection happens **inside** the range.

## Facility

- Eight measured firing lanes: 10, 25, 50, 75, 100, 125, 150 and 175 metres from each lane's firing line. Covered firing positions, lane markings, target rails and backstops.
- Three enterable shoot houses: Breach House, Cover House and Utility House. Rooms, furniture, open window frames, external roof stairs and landing platforms.
- Cover courtyard for peeking and corner drills, a movement course with stairs/landing, wall-jump walls, a slide-under gate and a low obstacle, plus a separate utility/super sandbox.
- 20 practice targets, including six humanoid training bots in the buildings. All start at **100 health and 100 shield**. Gunfire consumes shield first, then health. Bots die, award a practice elimination, stay down for three seconds and respawn with full health/shield. Target boards reset after 1.5 seconds. These are practice targets and do not fire back.

## In-range armory

Press **H** anywhere in the range, click the Armory HUD button, or press **E** beside one of the four workbenches. Escape / H / Return closes the armory and restores mouse capture. The range keeps running while it is open.

| Category | Available |
| --- | --- |
| Weapons | All 96 guns, including all six Mythics. Filter by class, search by name, choose rarity and equip to any of five slots. Mythics retain their own rarity. |
| Equipment / melee | All nine consumables/travel items, every melee weapon and all ammunition types. Consumables equip as stacks of ten; ammo reserves automatically refill. |
| Attachments | All four attachments, applied directly to the gun in the selected slot; a remove-all option is included. |
| Operators | Every operator, including locked ones, with their match upgrade choices, utility and super available to test. |
| Drills / reset | Mixed/stationary/moving targets, 0/50/100 target shield, target/stat reset, restore your health/shield, take nonlethal practice damage, refill loadout and return to the armory pavilion. |

Damage, target eliminations, gun accuracy and headshots appear in the practice HUD. Nearby target labels show remaining health/shield. No coins, locker ownership, achievements, pass progress or ranked qualification are gained or spent. Equipment choices do not change your real loadout. Practice-only APIs reject normal matches.

The lightweight board targets and static facility scenery use the existing renderer and its 1.18.2 culling/adaptive-resolution improvements. No new art downloads or dependencies.

Upload the complete DROPFORGE folder contents together to GitHub, then deploy that commit. Render build: `npm ci --omit=dev && npm run build`; start: `npm start`; health path: `/health`. Node 24 or the included Dockerfile. PLAY.html remains self-contained for offline play, including the full practice facility.

---

# DROPFORGE 1.18.2 — Rendering performance and live settings menu

- Players and loot outside the camera view are skipped before their meshes are built. Visibility checks include steep flight views and large objects touching the screen edge.
- Smaller interior cells limit nearby room rendering. One interior mesh is compiled per frame to spread work; aimed views retain a longer interior distance. Collision, stairs, loot and bullets are unchanged.
- Nearby operators retain detailed models; distant operators use lighter models and interpolated poses.
- Rendering starts at native pixel density rather than supersampling high-DPI screens. Slow frames gradually reduce resolution to 65% minimum, then recover when frame times improve. The selected world view distance is preserved.
- Terrain setup reuses shared height/normal samples. Inland terrain queries avoid unnecessary coastline calculations. Train geometry/collision data is reused for the current and previous simulation steps instead of allocated repeatedly for each collision query.
- Escape / Settings is a live menu for every match, including offline bots. It clears movement, attack and action inputs while the world continues. Your operator can still take damage. Resume restores controls. Settings text states this explicitly.

The existing lobby layout and all 1.18.0 features remain included. Upload the whole DROPFORGE folder together. Render build, start and health settings are unchanged.

---

# DROPFORGE 1.18.1 — Lobby navigation

Lobby buttons no longer form a scrolling column. Operators, Game Modes and My Rank are on the left; Rewards, Ignition Pass and Achievements are on the right. Practice Range, Custom Squads, Settings and Controls are below the operator. Match selection and Play remain along the bottom. The layout compresses on shorter screens.

Render build/start/health settings are unchanged. Upload all files from the DROPFORGE folder together.

---

# DROPFORGE 1.18.0 — Islands, stations and private practice

Three feature updates after 1.15.3. Upload the complete contents of the DROPFORGE folder together to GitHub, then deploy that commit on Render. No external dependencies or art downloads added.

## Roof landings, practice and custom squads

- Every exterior staircase ends at a broad 5.2m roof deck. City roofs have expanded landings beside their stairwell exits. Follow stairs down to avoid fall damage.
- **Practice Range**, in the lobby and Game Modes, lets you try any operator and gun, including locked ones. Choose gun rarity before entering. Three moving targets reset after elimination. Reserve ammunition refills, utility/super recharge immediately, and all three upgrade choice tiers are ready. Escape → Leave returns to preparation. No permanent rewards, achievements, pass progress or ranked qualification credit.
- **Custom Squads**, in the same menus, works on your Render URL. Create a room and share its six-character code. Up to 24 human players can join. Consecutive slots form squads; the host can use Move Up to arrange teams. Choose duo/trio/quad, normal or Reloaded, any map, bot difficulty and field size. Size rounds up to complete squads. Empty seats fill with bots. The host transfers on disconnect. Private matches give no permanent rewards or ranked progress.

## Field stations

Hold Tab for a labeled tactical map. All stations appear on it. Press E nearby.

| Station | Appearance | Use |
| --- | --- | --- |
| Respawn | Cyan pad, terminal, tall beacon and cross | Carry a recovered/crafted teammate card, then hold E for the existing swipe and reinsertion aircraft. |
| Craft | Gold workbench | Healing: 12 scraps for 2 bandages and 2 elixirs. Ammo: 10 scraps for a bundle of all four types. Card: 35 scraps to recover a chosen dead teammate's uncollected card into your carried cards; you still need to swipe it. |
| Controller | Violet dish console | Controllers only. Squad sees one ring farther ahead than the public white forecast, shown violet. Scan again after the next arrival. 30-second station cooldown. |
| Recon | Pink console and tall antenna | Recon only. Squad sees live map contacts for enemies within 100m of the tower for 15 seconds. No remote loadouts or extra distant actors are sent. 30-second cooldown. |

Scraps are match-only: +6 per supply crate, +3 per small cache, +1 per 20m on foot. No floating pickup, notification or general wallet HUD. Your balance appears only at a craft station. Crafting does not pause the game. Escape or Return closes the menu. Costs, distance, line of sight, class and card ownership are server-validated.

## Rings and islands

The first closure starts 70 seconds after deployment begins (50-second transport + 20 seconds). Each closure takes 15 seconds; subsequent holds last 20 seconds. Destinations stay inside the previous circle. Recent zone activity decides the destination first, then lower gun rarity breaks activity ties. Player presence and firing count; activity decays.

The public white forecast advances when a moving circle arrives. The following destination stays hidden until then, except for a controller's squad-only violet forecast. All four battle maps have rounded coastlines, sandy shore transitions and an ocean. The outside water cannot be walked into.

## Solstice Reach and calendar events

A fourth rotating match map: a wooded settlement with winding lanes and a different building layout. All four maps rotate at Cedarville (America/New_York) midnight. Appearance is set when a match starts.

| Months | Season |
| --- | --- |
| December–February | Winter: snow ground and roof caps |
| March–May | Spring: fresh green terrain/foliage |
| June–August | Summer: deep foliage, warm terrain |
| September–November | Fall: amber foliage, brown terrain |

Decorations run from seven days before through seven days after New Year (Jan 1), Valentine's Day (Feb 14), St. Patrick's Day (Mar 17), Juneteenth (Jun 19), Independence Day (Jul 4), Halloween (Oct 31), Veterans Day (Nov 11), and Christmas (Dec 25). These include flags/lights, Halloween pumpkins, and Christmas trees/gifts. Year-boundary windows work; holidays with changing dates are not included.

## Deployment

Node 24 or the included Dockerfile. Build: `npm ci --omit=dev && npm run build`. Start: `npm start`. Health path: `/health`. Docker build context: `.` (a directory, never a command). Keep one server instance because matches and private rooms are in memory. The self-contained PLAY.html includes offline matches and the practice range; online/custom play needs the server.

---

# DROPFORGE 1.18.0

A separate, compact first-person last-squad-standing prototype. It does not
modify CU-Escape or ZONEBREAK. Original procedural WebGL scenery, 3D operator
bodies and first-person arms keep the game small; no sprite downloads, CDN
libraries, paid services or external image assets are required.

## New in 1.18.0 — clear ADS and a functional low-power optic

- Removed your own eye-origin tracer lines and muzzle flashes during ADS,
  including when spectating a teammate. Other shot trails are thinner, shorter
  lived and clipped outside a 1.2m sphere around the camera. Hipfire trails start
  at an offset muzzle position, not at the eye; near-wall shots cannot fill the lens.
- Magnified aiming hides the held weapon/scope model immediately, so opaque lens
  meshes cannot sit between the camera and target during the zoom transition.
- The existing sight attachment (same saved item ID) is now named **2× Focus optic**.
  It gives an actual 2× view with a transparent open reticle and small red dot.
  Its zoom is stronger than iron sights but weaker than the native marksman scope.
  Marksman guns keep their existing stronger scope even if this attachment is fitted.
- Aiming without a gun cannot trigger optical zoom. Removing/dropping the attachment
  restores iron-sight magnification. Existing sight spread/movement effects remain.
- ADS hit markers are smaller, no longer glow and fade after 70ms (hipfire stays
  150ms). Damage, hit detection, bullet range, ammunition and recoil/aim inputs
  retain their existing behavior; these changes clear the sight picture.

## New in 1.15.2 — faster match upgrade XP

Operator upgrade costs remain **90 / 240 / 460 total XP**. Earning rates are now:

| Action | Match XP |
| --- | ---: |
| Active survival after leaving transport | 2 per second |
| Actual enemy damage (health, shield or downed health) | 1 per damage |
| Opening a supply crate, small cache or event crate | 0.5 |
| Final elimination | +4 |
| Gun headshot trigger that damages an enemy | +2 |
| Headshot elimination | +6 total bonus (the +4 and +2 above) |

Damage XP stacks with bonuses. A headshot elimination dealing 30 actual damage
therefore earns 36 XP, not 42. Shotgun headshot XP is once per trigger, not per
pellet. Knocks do not pay the elimination bonus until final elimination; overkill,
misses, friendly/self damage, passive bleed ticks, reopening a crate and
waiting-island activity do not generate action/damage XP. Legitimate combat credit
can be retained after the attacker is eliminated. Plane passengers and dead
players do not gain survival XP. Match upgrade XP still resets next match and
remains separate from battle-pass and coin-box XP.

With survival alone, upgrades now arrive after **45 seconds, 2 minutes, and
3 minutes 50 seconds** of active time. Damage and other actions shorten that.
A downed-bot upgrade-choice loop was also fixed: bots defer unavailable choices
until recovered, rather than repeatedly attempting a forbidden selection.

## New in 1.15.1 — operator upgrade previews

Open Operators and preview any operator to compare both choices at all three
match XP tiers (90 / 240 / 460). Every card shows the upgrade name, effect and
left/right match shortcut, directly from the gameplay upgrade catalogue. Locked
operators can also be previewed. This page helps plan your build; the actual
choice is still made when you earn each tier in a match. No purchase is needed
for match upgrades, and choices reset each match.

## New in 1.15.0 — moving rail cover, upgrade choices and sound

**Ironveil freight train.** A locomotive and two low flatbeds run nonstop on a
rounded city-avenue loop at 4m/s. Jump onto the 0.8m-high flatbed from either side;
the moving deck carries standing/crouched passengers through turns. You can walk,
fight behind the engine/cargo, or jump off. Train bodies block shots and movement.
It gently pushes pedestrians aside and breaks temporary cover placed on its path.
The rail corridor clears parked cars and relocates an obstructing station onto
nearby clear ground. Other maps and Haven have no train. Rails use cached geometry;
three moving car models are reused. Online passenger prediction follows server
train time. There is no stop button or boarding teleport.

**Choose operator upgrades.** At 90, 240 and 460 match XP you earn one choice from
two operator-specific utility upgrades (60 options total across ten operators).
Press **Z** for the left option or **X** for the right. **U** releases/reclaims the
cursor so you can click the cards. The match continues while selecting. Choices
apply to future ability casts, stack across stages, survive reinsertion, and reset
next match. They never increase gun damage or permanent operator level. Existing
base match-tier improvements remain. Bots choose from the same legal options.
The server checks XP, operator, next stage and mutually exclusive choice IDs.

**Ping your death card.** While eliminated, press **P**, click the HUD card button,
or press the middle mouse button. All teammates receive a private recovery alert
with district and distance from their viewing position, plus the existing map and
world card markers. Coordinates come from the actual loose card, not input data.
The ping lasts 15 seconds with a 5-second cooldown; recovery removes it. A carried
or already recovered card cannot be pinged. Dead input still cannot move, fire,
revive or change upgrades. Short online ping presses are retained between ticks.

**Procedural game sound.** No sound downloads are needed. Synthesized weapon
reports differ by gun class and suppression; nearby sounds have distance falloff,
stereo panning and muffling behind cover. Added footsteps, metal train footsteps,
slides, jumping/landing, magazine handling, loot/crates, doors and breaking props,
consumables, rescue feedback, upgrade cues, card alerts and a storm-entry alarm.
There are light environmental beds, flight noise, nearby train rumble/clacks and
an occasional train horn. Sound begins after a user gesture. Volume settings apply
live, zero mutes effects, menu/paused local matches fade environmental loops, and
short effect voices are capped at 24. Browser audio support is optional and a
failure to initialize audio does not stop the game.

## New in 1.14.0 — squad return flights and detachable parts

**Every Reloaded or card-swipe respawn boards a reinsertion plane over surviving
teammates.** It follows a standing teammate during a 12-second boarding window;
Space jumps into freefall; boosters automatically brake near landing. If
nobody jumps, the plane automatically drops its passengers when that window ends.
Bots jump after 1.5 seconds. Planes remain above rooftops and terrain, do not alter
the initial transport route, and disappear shortly after everyone exits.

Card batches and simultaneous Reloaded returns share a squad plane. The 20-second
Reloaded timer, final-ten-teams cutoff, station rescue requirements and common-gun
reinsertion kit remain intact. A normal revive from downed status stays on the
ground. Plane passengers use the existing third-person deployment view and cannot
shoot or take damage aboard. The HUD shows the return-flight countdown, jump
instructions and a squad plane marker on the tactical map.

**Dropping a gun removes every installed attachment.** The unmodified gun and
individual attachment pickups land together. This applies to G, replacement when
all five slots are full, and final elimination. Removing an extended magazine
limits loaded rounds to normal capacity; overflow drops as matching ammo, so
rounds are conserved. Parts can be recovered and installed again on a held gun.
Installed parts remain on a gun while it is simply holstered or carried in a slot.

## New in 1.13.0 — carried melee locker

New profiles own **fists only**. Your five loadout slots start empty, and your
selected carried melee starts in hand. Open **Operators → Melee Locker** before
playing to buy a weapon with earned coins or equip one you own. Purchases and
selection persist in the same browser profile as coins/operators. There are no
melee drops in crates, event crates, loose ground loot or the waiting island.
Elimination never drops or removes your permanently owned melee.

- **Ctrl** toggles between carried melee and the last selected loadout slot.
  It does not spend an inventory slot, discard a gun, alter ammunition, or grant
  ammunition. Number keys/scroll select loadout items directly. Empty selections
  keep fists/the chosen melee in hand; Ctrl with no inventory stays on melee.
- **Left click** punches/swings while melee is held. Every attack has a cooldown,
  short reach, directional cone, height limit and a cover check. Shields absorb
  damage normally. Friendly fire, knockdown, death and island protection still
  apply. Melee can break windows/doors and detonate nearby explosive barrels.
- All carried melees, **including free fists**, give **20% faster grounded
  sprinting while held** (15m/s instead of 12.5m/s before operator/item modifiers).
  Walking, crouching, sliding, jumping and flight do not receive that boost.
- Knives and larger weapons trade damage, reach and recovery speed. Purchases do
  not change the movement bonus. Right-click scope/aim is disabled with melee.
  Switching cancels an unfinished reload or item action. G cannot drop a hidden
  loadout item while melee is held. Reloaded/card respawns still equip their
  common gun; Ctrl brings out your saved melee again.
- Distinct procedural models appear in the locker, first person and remote
  operators' hands. Fists punch, thrusting knives stab and other weapons
  slash. Melee swings/hits/damage have their own field-report section.
- Online joins normalize the carried-melee selection against declared ownership;
  live input can toggle only, never set a weapon ID, reach, speed or damage.
  As with existing coins/operator ownership, profile claims remain browser-local
  and advisory; this update does not introduce server accounts or paid purchases.

| Melee | Coins | Damage | Reach | Attack interval |
| --- | ---: | ---: | ---: | ---: |
| Fists | 0 | 20 | 1.75m | 0.48s |
| Shiv | 175 | 22 | 1.85m | 0.42s |
| Field knife | 300 | 28 | 2m | 0.55s |
| Butterfly knife | 575 | 24 | 1.95m | 0.4s |
| Bowie knife | 625 | 35 | 2.2m | 0.7s |
| Tanto | 700 | 31 | 2.1m | 0.58s |
| Dagger | 850 | 29 | 2.15m | 0.53s |
| Push dagger | 900 | 27 | 1.8m | 0.43s |
| Stiletto | 1100 | 33 | 2.25m | 0.62s |
| Slugger | 450 | 36 | 2.4m | 0.8s |
| Karambit | 500 | 25 | 1.9m | 0.44s |
| Kukri | 650 | 34 | 2.15m | 0.66s |
| Hatchet | 750 | 40 | 2.05m | 0.85s |
| Tonfa | 800 | 30 | 2.2m | 0.57s |
| Machete | 950 | 38 | 2.45m | 0.78s |
| Saber | 1400 | 42 | 2.6m | 0.9s |
| Forgehammer | 1800 | 55 | 2.25m | 1.2s |

## New in 1.12.0 — field teamwork and encounters

- **Squad pings:** hold the middle mouse button, move toward one of six choices,
  and release. Go, Danger, Loot, Need help, Hold and Regroup are squad-private.
  Settings lets you choose the double-middle-click shortcut before deploying.
  A quick single click uses Go; a double click uses your chosen shortcut. Pings
  expire after 12 seconds, have a 0.7-second rate limit, and appear in the world
  and tactical maps. Mouse look is suspended while choosing; pointer lock stays.
- **Knockdowns:** in team modes, lethal damage knocks you if a teammate is still
  standing. Downed health starts at 100 and bleeds at 1 per second. You can crawl
  and ping, but cannot fire, use consumables, abilities or supers. Hold E within
  2.6m with line of sight for six seconds to revive with 35 health and your kit.
  Bleeding pauses during a valid revive. **Damage to either participant does not
  interrupt it.** Bullets can still finish the casualty or knock the reviver.
  Releasing E, moving away, losing sight, running or firing cancels progress.
  Healing fields and Patch's super cannot restore downed health or shield.
  When the final standing squadmate falls, remaining casualties are finished.
  Cards, spectating and Reloaded timers begin only after final elimination.
  Bots help nearby downed allies when there is no visible enemy within 18m.
- **Match events:** seeded random supply drops, district blackouts and short
  armored supply convoys, with no immediate type repeats. Events start after
  95–130 seconds and recur every 95–135 seconds, at most five per match. Supply
  crates descend for 18 seconds. Convoys expose their crate after 12 seconds;
  they stop if their short route is obstructed. Blackouts darken local sky/fog
  for 40 seconds. Events are shared on the map and HUD, and do not run on Haven.
- **Mythic prototypes:** one exclusive gun for each of six weapon classes,
  red rarity/background, distinctive red gun details and pickup particles.
  Sovereign (Carbine), Wildfire (SMG), Cataclysm (Shotgun), Judgment (Marksman),
  Regicide (Pistol), Leviathan (LMG). Event crates award one random prototype,
  supplies and an attachment. They never appear in ordinary crates, loose
  weapon spawns, respawn kits or waiting-island racks. Damage/handling exceed
  ordinary guns; the existing 100-damage trigger cap still applies.
- **Attachments:** small ammunition caches can drop them, and up to 14 loose
  attachments appear around buildings. E installs on the selected gun, using
  no inventory slot; dropping detaches parts into separate pickups. Suppressor:
  quieter shot audio, 15% less range. Focus sight: tighter spread, 15% slower
  aimed movement. Extended magazine: 40% more capacity, 20% slower reload.
  Stability grip: 30% tighter spread, 8% slower reload. Reloading uses modified
  capacity and consumes shared finite ammunition; installing a part grants none.
- **Environmental interaction:** E opens/closes breakable entrance doors.
  Closed doors block movement and shots; doors start open. Twelve buildings per
  map have real breakable side-window openings. Explosive barrels damage nearby
  enemies and their shooter with cover checks and can chain to nearby barrels.
  Three bidirectional rooftop zipline pairs per map and eight city lifts provide
  traversal. Hold E for a city lift; E mounts a zipline. Blocked rides stop safely.
- **Measured field report:** trigger accuracy, shots/hits, headshot triggers,
  taken damage, healing, shield recovery, knocks, revives, station rescues and
  K/D; weapon-by-weapon accuracy/damage; all squad contributions; last elimination
  source/time; your twelve most recent opponent damage exchanges; and successful
  ranked technique counts. This is match telemetry, not a replay or kill camera.
  Reports and pings are scoped to the requesting player/squad by the server.

Sound localization improvements are reserved for a later update. No additional
runtime files, npm dependencies or external assets are required for this release. Upload
all replacement files together and rebuild PLAY.html for offline bot play.

## New in 1.11.0

**Compact ranked readiness:** the main Rank button now shows a checklist badge.
Open it to see a highlighted wins/skills summary, overall readiness bar and seven
compact progress rows. Tap a row for detailed instructions. Rating ladders and
playlist/rating explanations are in a collapsible section, keeping the checklist
prominent. Requirements and existing progress are unchanged.

**Bot difficulty:** only Play vs Bots uses the saved difficulty selector.

| Level | Offline behavior |
|---|---|
| Rookie (Easy) | Slower decisions, shorter sight, forgiving aim and firing pauses |
| Soldier (Normal) | Existing standard combat |
| Veterans (Hard) | Faster decisions, more accurate aim and ranked movement/recovery techniques |
| Officer (Extreme) | Still faster decisions, longer sight and tighter aim with advanced tactics |
| Special Forces (Pro) | Elite tracking, ranked techniques and adaptive combat choices |

Unranked online fill bots are always Soldier. Ranked fill bots are Veterans;
when a Masters or Pro participant queues, that match's fill bots are Special
Forces. This uses the highest participant rank in that playlist. Client-selected
bot difficulty cannot override online assignment. None of these levels changes
health, bullet damage, ammo capacity, firing cooldowns or the world collision rules.

**Special Forces adaptation:** real damage dealt/taken in human encounters trains
aggregate tactical scores for pressure, strafing and holding an angle, separately
for close/mid/long distance. Exploration gives way to responses with better combat
outcomes; bounded experience also refines aiming. Learning does not come from
bot-on-bot farming. It is lightweight adaptive policy learning, not unrestricted
neural-network training or a promise to win every fight. Online learning models
are private to the server and contain no player identities or movement histories.

Offline learning is saved in the current browser with your profile. Online
learning is shared between matches on one server, saved atomically every thirty
seconds when changed and on graceful shutdown, then restored at startup. The
default file is `.data/bot-learning.json`; optionally set **BOT_LEARNING_FILE** to
a path on retained storage, such as `/var/data/bot-learning.json`. Learning can
survive a restart only if that file remains available, and retaining it across
redeployments requires durable storage. `/health` shows aggregate sample count,
file/memory storage mode and save-error status, without exposing the file path.
No additional dependency or paid API is required by the implementation.

**Map readability:** map north is now +Z/up, matching the game's facing and right
turns. Both map views have compass labels, a large gold YOU arrow with heading line,
and bright numbered squad markers. Nearby overlapping teammates are separated
with leader lines; far teammates clamp to the minimap edge with distance and
floor arrows. Full-map names and labels remain upright.

**Incoming damage:** a rounded 30-degree red arc sits around the aim point in
the attacker's direction (ahead/top, behind/bottom, right/right). It rotates with
your view and fades after 1.3 seconds. Up to four recent directions can appear.
It uses the bearing at impact, not live attacker tracking, and environmental/fall
damage does not generate it. Bearings are sent only to the victim and an
already-authorized teammate spectating that victim.

Upload the new **bots.js** and **bot-store.cjs** with all the other files.

## Light machine guns (1.10.1)

**LMGs** are the sixth gun family, with fifteen designs (90 guns total).
The base Beltfire has a 48-round magazine versus the carbine’s 24, an SMG-matching
0.085-second fire interval, and a slow 4.6-second reload. Variants carry 42–54
rounds; each has twice its corresponding carbine’s magazine, matching SMG fire
intervals and reloads of about 4.4–4.9 seconds. Base range is 85 metres, between
SMGs and carbines. LMGs use the existing Light rounds pool alongside carbines
and pistols. They have bulky receivers, long shrouded barrels, drum/box magazines,
visible ammunition belts, carry handles and bipods.

They can appear in crates, loose map loot and respawn kits, and all fifteen
have common-only practice pickups on Haven Island. Bot targeting, scopes/ADS,
rarity, finite shared ammo and reload rules apply normally. Headshots still use
the gun’s current-rarity maximum; normal gun damage never exceeds 100. LMG play
counts toward the existing elimination, damage, headshot and technique tracks;
the existing 500 achievement/title IDs remain intact.

## Achievements, headshots and ranked readiness (1.10.0)

**500 achievements and earned titles:** the Achievements tab has 25 challenge
ladders, each with twenty progressively harder milestones. Every milestone
unlocks a distinct title; there are no bought, random or default achievement
titles. Filter by challenge or earned/locked status, page through twenty cards
at a time, equip an earned title or remove it. Your title appears beside your
profile name, in squad status and above nearby visible operators. Equip before
joining a new online match. Progress and titles save in the current browser.

Tracks cover victories, ranked/solo/Reloaded victories, eliminations, damage,
headshots, all five weapon styles, health/shield recovery, boxes, card rescues,
six combat/survival techniques, super eliminations/chains and sprint distance.
Example first milestones: 100 headshot triggers, 10 wins, 25 super eliminations,
20 wall-rebound hits or 2 six-enemy super chains. Every later milestone raises
the goal. These are cumulative long-term challenges. Earlier saved career wins
and kills seed those two tracks; other statistics begin with this update.
Waiting-island actions never advance them. Replayed snapshots and repeated
match-finish messages cannot award progress twice. No currency reward is added.

**Headshots:** every gun now distinguishes head and body hits. A headshot deals
that gun’s full existing damage at its current rarity. Body shots deal 75% of
that value (shotgun body damage also keeps distance falloff). Gun maximums and
the 100-damage trigger cap are unchanged. A shotgun critical consumes its full
trigger budget; stray pellets cannot add extra damage. Supers retain their
separate 135–185 damage rules. Headshot hits have feedback and achievement stats.

Include the new **achievements.js** when uploading all files for deployment.

## Ranked readiness checklist

Ranked readiness is now a repeatable checklist: each skill needs 3–6 distinct
successful executions and practice in at least three different matches. The
menu displays both totals. Repeated shots from one maneuver, duplicate snapshots
and multiple pellets do not create extra credit. Progress saves automatically,
including the final action of a match. Existing fully qualified players keep
access, and completed Fifth Reversal mastery receives replacement credit.

**Break Contact** replaces The Fifth Reversal: take enemy damage, break sight
for two continuous seconds, then finish health/shield recovery while still
hidden within 20 seconds. Repeat in five distinct encounters across three games.
**Bring Them Home** requires actual card collection and station swipe rescues
in three games. Reloaded automatic respawns never count.

Ranked bots now use a separate tactical controller: sliding aimed attacks,
early-slide reloads, wall rebounds, jumping onto low cover, retreating behind
cover to reload/heal, then peeking to re-engage. It uses the same inputs,
movement, ammunition and healing rules as players. Soldier and Rookie bots do not run these advanced routines; selected offline
Veterans/Officer/Special Forces do. Basic combat, healing and squad rescue behavior remains. Ranked Reloaded uses the ranked controller.

See TECHNIQUES.md for the full checklist and controls.

## Distinct operator looks (1.9.1)

Every operator now has signature headgear, clothing, equipment and accent trim.
These are distinct 3D models using the existing lightweight procedural renderer,
visible in preparation, online play, bots, emotes and airborne views. Selected
suit finishes still recolor the base outfit. First-person sleeves/cuffs carry
operator details too. No image downloads, stats or hitboxes were added/changed.
See OPERATORS.md for the identification guide.

## Interactive items and supers (1.9.0)

Each match starts with **twelve loose weapons** distributed across its loot
regions. They are mostly common, occasionally uncommon, do not respawn, and
use the same proximity checks and inventory slots as boxed weapons.

Non-weapon pickups gently turn and bob. Boxes have hinged opening animations;
consumables now have item-specific hand actions: bandage wrapping, bottle
lifting/tilting, opening trauma kits, battery connections, foam spray, injector
plungers, spinning phase relays and unfolding travel gear. Nearby operators
show their use poses too. Utility activations have visible pulses, expanding
scans, unfolding cover, animated smoke/healing fields and moving sensor sweeps.
These visual effects do not change their original use times or effects.

Every operator now has an **F super**, separate from Q utility. Supers begin
empty and charge through actual enemy damage (600 damage for a full meter),
plus time alive after leaving the transport (120 seconds for a full meter).
Both sources combine. Supers deal 135–185 damage, exceeding the **gun-only**
100-damage cap; health and shield still cap at 100 each. Super damage grants no normal recharge, but damaging six different enemies
with one cast immediately refills the super meter. Allies do not count. Waiting-island play gives no super charge or damage.

Press F to commit your current aim. The attack shows a 0.7–1.8 second warning
before impact. You can move while it winds up, but cannot fire a weapon during
that wind-up. Its origin and target remain fixed. Solid cover blocks damage,
allies are safe, and dying before the impact cancels it. Bots use the same
charge rules. Charges persist through reinsertion but reset for a new match.
See OPERATORS.md for each super’s range, damage and effect.

## Condensed mode selection (1.8.1)

Mode selection now groups the options: choose Solo, Duo, Trio or Quad, then
Normal, Reloaded or Ranked. Reloaded needs a squad. Ranked squads have a compact
Normal/Reloaded format selector, retaining all seven independent ranked tracks.

## Haven Island and Ignition (1.8.0)

Preparation takes place in a dedicated indoor operator room. Online matchmaking
then takes you to **Haven Island**, a shared practice space with rolling hills,
ten accessible huts and replenishing common guns and ammunition. Practice is
invulnerable and awards no progression. Matchmaking still deploys after 20 seconds
(or when full), with bots filling remaining seats. Deployment always creates a
fresh unarmed inventory; nothing from the island carries over. Escape > Leave
cancels matchmaking. Offline bot games go straight into their selected match.

**IGNITION** is a free, 100-level gameplay pass with 500 XP per level and a
reward at every level: twelve animated emotes, eight exclusive suit finishes,
five coin caches and coins. Earn 100 XP per elimination, 60 per active minute,
and a match-finish bonus (300 for a win, 100 for top ten, otherwise 25).
Three daily challenges give extra XP for five eliminations, five active minutes
and one victory, resetting at midnight in America/New_York. The first pass has
no expiration timer or paid track. Claim rewards in the pass tab; unlocked suits
join your customization options. Existing saves are preserved.

Press **B** for the emote menu. Wave is available immediately; twelve more emotes
come from the pass. Emotes animate your full operator in a third-person view for
up to five seconds. Moving, jumping or firing cancels them. They offer no combat
protection. Preview emotes from the pass or the preparation room.

## Deploy

Upload the **contents** of `DROPFORGE/` to your existing DROPFORGE GitHub repository,
including the new `arsenal.js` and `operators.js`. Keep `package.json` at the
repository root and deploy the latest commit on your existing Render service.

- Node: 24
- Build: `npm ci --omit=dev && npm run build`
- Start: `npm start`
- Health check path: `/health`
- Root Directory: blank, when the package is at the repository root
- Docker Build Context Directory, if using Docker: `.`

The included Dockerfile and render.yaml are alternatives for the same game.
No API keys or database setup are needed. `/health` should report DROPFORGE
1.11.0. Online play uses same-origin WebSockets, automatically WSS over HTTPS.
Keep a single server instance; sessions and matches live in that instance.

`PLAY.html` is a complete offline bot build. Download and open it directly in
a desktop browser. Online matchmaking requires the hosted Node server. On a
local computer run `npm start` and open `http://localhost:3000`.

## Preparation lobby

The preparation screen now uses its own indoor staging room, with a display
platform, equipment lockers, benches and soft lighting. It does not render or
simulate a battlefield. Your selected operator and suit appear in a relaxed
standing pose; changing either updates the preview. Joining online matchmaking loads the separate practice island. Starting a match loads its actual map;
returning to the menu restores the staging room. Daily map rotation changes the
event information, not this room.

The centered 3D operator, side navigation and bottom event/play dock provide
mode selection, profile/name, six free cosmetic suit finishes, rank information,
and controls/settings. Ten operators are listed through five class tabs. **Venn is the only starting operator**; buy the other nine with earned coins. Once owned, an operator starts each match with a ready ability and an active passive. There is no Trophy Road or Ranked Road. The Ignition pass is described above.
Pass progress, emotes, suit and character choice, victories, rank points and qualification progress save in the
current browser. Clearing browser storage or changing website origin loses
that local profile. There are no paid cosmetics or accounts in this build.

## Elimination rewards and operator unlocks

Reward XP is separate from match upgrades. Each elimination earns **100 permanent
reward XP**, in both bot and online matches. Every **300 XP** earns a coin box;
leftover XP carries forward. Open earned boxes in the new **Rewards** tab.
Box type and coin amount are rolled when the box is earned and saved together,
so returning to the menu or reloading does not reroll the contents. Repeated
match snapshots do not award the same eliminations again. Boxes never cost money.

| Box | Chance | Coins |
| --- | --- | --- |
| Field | 65% | 60–110 |
| Supply | 25% | 120–200 |
| Elite | 9% | 240–360 |
| Vault | 1% | 500–750 |

| Operator | Coins |
| --- | --- |
| Venn | Starter |
| Bastion / Tally | 350 each |
| Patch | 400 |
| Rift | 450 |
| Veil / Porter | 500 each |
| Kite | 550 |
| Lattice | 600 |
| Parallax | 650 |

Locked operators can be previewed. Buying one spends coins once and permanently
unlocks it for that browser profile. Existing profiles keep their match/ranked
records and suit choice; this update starts the new economy with Venn, zero
reward XP and zero coins. Previous lifetime kills are not retrospectively paid.

These saves are browser-local, including coins, boxes and purchased operators.
Keep the same website URL and browser; clearing its storage loses that profile.
There is no account sync or secure server-backed economy yet. Online combat and
kill counts come from the server; the server accepts the browser's ownership
claim when selecting an operator, so this is not anti-cheat-secure progression.

## Surface and character update

Characters have a shaped ribcage/pelvis, tapered arms and legs, articulated joints,
faces, hands, curved boots and rounded equipment. Smooth analytic normals soften
lighting on curved surfaces. Distant actors use fewer segments to limit drawing
cost. Props, caches, car bodies, roof trim and upper tower corners have curved or
bevelled edges. Architectural wall collision stays conservative.

The built-in procedural material pack adds higher-contrast grass/dirt patches, asphalt grain, visible masonry courses/mortar, concrete
panel seams and grain, corrugated metal, granular ground/asphalt and reflective
glass shading. Patterns are evaluated in world coordinates in the shader, with
no external textures, CDN or image download. This remains compact stylized 3D;
it is not photorealistic character art.

## Modes

| Mode | Squad | Maximum operators |
| --- | --- | --- |
| Solo Showdown | 1 | 100 |
| Duo Showdown | 2 | 100 |
| Trio Showdown | 3 | 99 |
| Quad Showdown | 4 | 100 |
| Ranked Solo | 1 | 75 |
| Ranked Duo | 2 | 74 |
| Ranked Trio | 3 | 75 |
| Ranked Quad | 4 | 72 |
| Reloaded Duos | 2 | 100 |
| Reloaded Trios | 3 | 99 |
| Reloaded Quads | 4 | 100 |
| Ranked Reloaded Duos | 2 | 74 |
| Ranked Reloaded Trios | 3 | 75 |
| Ranked Reloaded Quads | 4 | 72 |

All modes share the rotating maps, loot, shooting and closing-zone rules.
Trios use 99 to avoid an incomplete three-person team. Practice offers smaller
fields and rounds down to a complete team count. Online queues are separate
by mode. An online lobby launches after 20 seconds, or when full; vacant seats
become bots. Squads form in queue order. There is no friend invitation/party
system in this first DROPFORGE build.

Matches begin on a transport crossing the map for 50 seconds. Press Space to
jump when ready; remaining passengers are auto-deployed at the end. You begin
in third-person freefall: WASD steers and Shift dives. Back-mounted boosters
briefly brake near the surface and prevent deployment landing damage. No manual
parachute input is needed. The same landing protection applies to reinsertion
and Aerie evacuation. Random squad jumpmasters steer tethered teammates;
hold E for one second to detach. Passengers are protected aboard the
transport. Weapons and utility abilities cannot be used during intentional flight.

The first ring movement starts after the 50-second transport and a 20-second hold. Closures take 15 seconds, followed by 20-second holds. See 1.18.0 notes above.
The last living team wins. A time limit ends any unresolved round at 11 minutes.

## Reloaded Showdown (1.11.0)

Reloaded has Duos, Trios and Quads, plus an independently rated ranked queue for
each. Ranked qualification is shared with regular ranked; ratings are not.
The seven rank tabs show the four original tracks and three Reloaded tracks.
Existing ratings are preserved; new Reloaded ratings begin at zero.

Each elimination starts that player's own **20-second countdown**. Keep at least
one teammate alive until it expires and the eliminated player returns beside a
living teammate at their current location. No card pickup is required for this
return. A full squad wipe eliminates the team. Different players may have
different countdowns; every new elimination starts a new 20 seconds. Spectating
and the squad HUD show the countdown while you wait.

Once **10 teams remain**, automatic returns shut off permanently for that match,
including timers already running. Smaller practice fields that begin with ten
teams or fewer start with automatic returns disabled. Cards and station swipes
continue to work before and after that cutoff. A successful earlier swipe skips
the remaining automatic wait. Automatic returns remove the obsolete card from
the world and any carrier, preventing a second return from the same elimination.

Automatic and card-swipe returns board a plane above surviving teammates.
After jumping, automatic boosters protect the deployment landing. Ordinary
Showdown never gets automatic respawns.

**Every respawn in all modes**, whether automatic or by card, now grants:

- One random Common gun, with its full magazine and three magazines in reserve.
- A stack of three of one randomly selected consumable: bandages, shield elixir,
  trauma kit, shield battery, repair foam or stride injector.
- One random travel item: Overdrive injector, Phase relay or Wingsuit launcher.
- Two empty slots, 100 health and zero shield. Your old equipment stays dropped.

These rolls are made by the server online. Initial deployment remains unarmed.
Match upgrades and earned match statistics survive reinsertion.

## Rebuilt maps and per-match landing zones (1.11.0)

All three playable areas remain 768 × 768 metres, but their settlement shapes,
streets, terrain and cover are now different. Geometry is fixed for a map so
players and bots agree on walls, stairs and paths. The maps rotate in order at
midnight in America/New_York; active matches keep their map.

**Ironveil City** is now a continuous, dense urban map with 232 enterable
buildings, 1,167 furnished floors, narrow 10–12m streets, sidewalks,
6–8m alleys, packed blocks and a six-block central park. Financial towers rise
up to 24 storeys alongside lower shops, apartment blocks and industrial blocks.
Every building retains doors, themed rooms, physical stairs and roof access.
The park has footpaths and trees; through-streets stop at its boundaries.
Rooftop equipment, window bands, roof tanks, parked cars and lamps add detail.
There are 2,572 supply crates plus 50 small ammunition caches.

**Greywater Docks** uses a working-harbor layout with 25 larger freight buildings
clustered around irregular yards, over 100 shipping containers, rail sidings,
a quay and cranes. Its wooded western belt has low rolling hills; the warehouse
and dock areas are level. The water is scenery beyond the eastern boundary.
Main service roads and yard lanes replace the old identical road grid.

**Redstone Basin** has 25 scattered outposts around a rocky central quarry bowl,
a raised rim, winding tracks, switchbacks, sparse trees and sandstone cover.
Its circular quarry road and branching routes give it a different shape from
the harbor and the city's street blocks. Each original map retains 175 large
crates and 50 small caches; twenty caches are distributed along travel routes.

All maps have 25 named loot territories that partition the whole map and seven
respawn stations. **Each match independently shuffles the zone rarity tiers**:
six Common, seven Uncommon, six Rare, four Epic and two Legendary regions.
The assignments stay fixed for that match and are sent by the server to every
player. The plane/drop boundaries, minimap, full map and crate rolls use that
same assignment. A new match refreshes the colors even on the same map.
A high-tier territory improves gun-rarity odds; it does not guarantee the drop.
Only guns have rarity tiers. Roof and upper-floor crates use their territory's
current match tier as well.

Terrain transitions use continuous normals and bounded slopes. City ground is
level between building foundations; the wilderness maps keep their hills.
Interiors are prepared by location and floor, so a dense city's unrelated
floors do not need to be drawn from street level.

Wall jumps accept Space or C while airborne within 1.8m of a wall, with a
0.18s input buffer and one kick per landing. Cooldown is one second, or 0.65s
for Rift. Crouch is held input: release C to stand when headroom permits.
Camera eye height eases over stairs, and shots use the same eye height.

## Performance work

Static scenery is split into spatial sections. Sections outside the view/range and
interiors on unrelated floors are skipped. Interior meshes are prepared a few
sections at a time as the player approaches. Flat windows, slabs and stairs use
simple geometry; curved furniture and character surfaces retain rounded shapes.
Character poses and crate meshes are cached, with pose interpolation between
cached frames. Sphere geometry is reused and the minimap's static background is
cached instead of redrawing every floor every frame.

Bot decisions are staggered. At most three new path searches run per simulation
tick, static navigation is reused when temporary cover changes, and collision
queries use height slices. This keeps a tower's other storeys out of local
movement checks. These changes target CPU spikes; they do not guarantee a
particular frame rate or live Render capacity.

The denser city has more total geometry and furnished floors. Placement checks
use spatial buckets, exterior walls share compact full-height shells, interior
meshes are loaded by nearby floor, and bots use height-aware paths around roof
obstacles before descending stairs. This limits repeated work; actual device
FPS and production server capacity still require live playtesting.

Sprint now moves at **12.5 m/s**, compared with 7 m/s walking. A running slide starts at **20 m/s** and slows to 8 m/s over 0.8 seconds. Sprint and slide smoothly widen the field of view, lower/sway the held weapon, and have movement sounds. ADS retains its normal zoom and centered aim. Other players see a faster run cycle and an extended-leg slide pose. The existing Slide Focus, Slip Reload and Vector Break timing windows are unchanged.

Ground cards have persistent name/distance markers, edge indicators when offscreen,
and icons on both maps, including distant teammates outside the actor view radius.
Vertical arrows show when a card is above/below your floor. Carried cards stop
showing a ground marker; recovered or respawned players leave no stale marker.

## Team spectating, falls and travel

Eliminated squad members drop all carried items and ammunition. They can only
watch living teammates until a station respawn or the end of the match. The view
follows the teammate's camera, aim, health, shield, inventory, reload/action and
full-map state. Previous/Next buttons, A/D, arrow keys, wheel or left/right clicks
switch teammates. Watching cannot move or control that teammate. When the watched
teammate dies, another living ally is selected automatically. A station respawn
returns you to your own new respawn kit. Online views use the normal network
updates and interpolation; they are not a video stream or a zero-latency feed.

Ordinary falls over 4 metres inflict 8 health damage per extra metre, rounded and
capped at 100. Fall damage bypasses shield; short jumps are safe. A deployed chute
or active wingsuit protects its landing. Normal jumps, wall jumps and rooftop
falls remain first person. Only transport deployment, booster-protected freefall and the
wingsuit use a third-person camera.

Three new large-crate travel consumables have distinct models:

| Item | Effect |
| --- | --- |
| Overdrive injector | Use for 0.5s, then gain 40% movement speed for 12s |
| Phase relay | Use for 0.4s to travel up to 18m forward; stops at walls and unsafe terrain |
| Wingsuit launcher | Use for 1s to launch into third-person flight; steer with WASD, dive with Shift |

Travel relay/launcher use requires being on the ground. A blocked activation does
not consume the item. The launcher refuses low ceilings. These items do not grant
a reusable midgame landing booster. Small ammunition caches still contain no guns.

## Controls

| Input | Action |
| --- | --- |
| WASD | Move; steer while gliding |
| Shift | Run on foot; dive in freefall or wingsuit flight |
| Space | Jump; leave transport; airborne wall jump near walls |
| Hold C | Crouch; slide while running. Release to stand when headroom permits. |
| E | Open a crate, equip nearby loot, recover a teammate card |
| Hold E at a station | Three-second respawn-card swipe |
| 1–5 / mouse wheel | Select one of five shared inventory slots |
| Left click / hold | Fire a gun or use the selected consumable |
| Right click / hold | Aim down sights; marksman optic |
| R | Reload from the gun type’s shared ammo pool |
| Q | Use the selected character’s utility ability |
| F | Activate the operator’s charged super |
| G | Drop selected slot |
| Tab / hold | Full map, landing-zone colors and squad stations |
| Escape | Release mouse; settings |

Click the arena to capture the mouse. Settings include sensitivity, volume and
view distance. Bot matches pause in the menu; online matches continue.
The first release is desktop-only.

## Arsenal, operators and upgrades

Six gun styles have fifteen designs each: **90 guns total**. Each has its own model, used in first person, on other operators, as ground loot and in inventory thumbnails. Within a style, base damage stays within roughly ±7% of the original; capacity, handling and accuracy vary. The total trigger-pull cap is 100, including combined shotgun pellets. See ARSENAL.md for all 90 models and shared ammunition.

Characters span Assault, Recon, Controller, Support and Skirmisher (two per class). Abilities use **Q** and cooldowns, with no charge or unlock requirement. Passives are active from the start. Survival earns 1 match XP per second after leaving the transport; enemy hits earn 0.4 XP per actual damage. Automatic utility upgrades occur at 90 / 240 / 460 XP. Match XP and upgrades survive reinsertion but reset to zero in each new match. They do not increase weapon damage. See OPERATORS.md for the complete roster and upgrade effects.

Recon enemies glow red only within clear sight. Headcount and Watchpost report only an enemy count within their fixed detection area, never distance or enemy markers. Terrain, walls and smoke block the red visual highlight.

New consumables: Trauma kit (100 health / 6s), Shield battery (75 shield / 5s), Repair foam (25 health + 25 shield / 4s), Stride injector (15% speed for 6s after a 1s use). All have distinct 3D designs, and health/shield remain capped at 100. Bandages and elixir remain available.

## Loot and combat

Each large crate opens once and scatters **4–6** pickups, including at least one gun. Smaller blue ammunition caches drop 2–3 ammo / bandage / elixir pickups and never guns.
Five shared slots can contain any combination of guns and the nine consumables. Ammunition lives in four shared reserve pools, outside those slots.
Consumables stack up to ten per slot (15 for Patch). When no slot is free, E replaces and drops
the selected slot, preserving the replaced gun's ammunition.

Everyone starts unarmed with **100 health and zero shield**. Maximum shield is
100. Elixir grants 25 shield after a two-second use; a bandage restores 35 health
after a three-second use. Running, switching slots or clicking again cancels use.
There is no automatic health regeneration. Health and shield never exceed 100.

Only guns have Common, Uncommon, Rare, Epic and Legendary rarities. Rarity boosts
damage by 1 / 1.12 / 1.24 / 1.36 / 1.5. Guns have finite magazines and four shared reserve types: Light (pistols + carbines + LMGs), SMG, Marksman and Shells. Reloading one gun reduces the same reserve used by other carried guns of that ammo type.
Headshots use the gun’s current-rarity maximum; body hits use 75% of it. Every gun trigger pull is capped at 100 damage;
that cap covers the **combined shotgun pellets**, not each pellet.

| Gun | Type | Common maximum/headshot | Legendary maximum/headshot | Range |
| --- | --- | --- | --- | --- |
| Kestrel | Carbine | 19 | 28.5 | 110 m |
| Needle | SMG | 11 | 16.5 | 55 m |
| Breaker | Shotgun | 66.67 maximum | 100 maximum | 24 m, with falloff |
| Longwatch | Scoped marksman | 48 | 72 | 175 m |
| Sidewinder | Pistol | 23 | 34.5 | 70 m |

Shields absorb damage before health. Friendly fire is disabled. Walls and
physical cover block shots and nearby loot must be visible to equip it.
Deaths drop the operator's remaining kit. Damage numbers and hit markers confirm
hits; the result screen records placement, eliminations, damage and survival time.

## Squad respawns

In Duos, Trios and Quads, death creates a teammate-only respawn card. A living
teammate recovers it with E, carries it separately from inventory slots, and
holds E at a cyan respawn station for three seconds. Releasing E, moving away,
firing, running or taking damage cancels the swipe without consuming the card.
A completed swipe reinserts all carried teammates **above the station**, gliding
with 100 health, no shield and a random Common gun / consumable / travel kit. Carried cards drop back onto the
ground if their carrier is defeated. Cards do not expire in this build.

An eliminated operator watches a surviving squadmate while waiting. The round
ends if the whole squad is eliminated; cards cannot revive an entirely defeated
team. A first-place victory belongs to all members of the winning squad.

## Ranked and special techniques

Ranked requires **25 first-place victories and all seven qualification quests**.
Bot and online wins both count in this initial build. All seven quests now require
repeatable skill demonstrations and at least three separate matches. The Fifth
Reversal is no longer a gate. See TECHNIQUES.md for each technique, controls,
required uses and the rules that prevent duplicate credit.

Ranked has separate online Solo, Duo, Trio and Quad queues and three Reloaded squad
queues, each with its own saved rating track.
Your previous rating remains the Solo rating; the other tracks begin at zero.
The rank tab lets you inspect all seven tracks. A win gives 100 rank points, a top-ten placement
25, and another placement loses 10. Each rank has five 100-point levels; an earned
rank is protected from demotion. Ranks are Wood, Bronze, Silver, Gold, Diamond,
Mythic, Platinum, Legendary, Masters and Pro. There is no Ranked Road.

## Validation and current limits

Run `npm test` with Node 24. Tests use built-in Node tools and vendored ws;
no external install is required for testing or running the game.

The online server owns movement, damage, ammo, loot, cards and respawns. Inputs
are sanitized, short presses survive network coalescing, and remote snapshots
omit unrelated inventories and far-away actors. Nearby actors interpolate and
local movement predicts from shared rules.

This is a **first playable prototype**, not a production-certified 100-player
shooter. One hundred local WebSocket clients were matched and received state;
real internet latency, a deployed Render instance under that load, and hardware
WebGL frame rates have not been certified. The test environment lacked a working
browser binary: UI tests validate the actual scripts with a DOM/WebGL command
fixture and camera/geometry checks. The new graphics shaders were also compiled,
linked and rendered with software GLES2 for visual inspection. This is not a
hardware browser visual or frame-rate certification.

Profile, reward economy and Ranked qualification are browser-saved, and their queue claims are
not account-authenticated. Production competitive integrity needs server-backed
profiles/qualification and anti-cheat work. No global ranked leaderboard,
account sync, voice chat, paid shop or friend-party invitations are included.
