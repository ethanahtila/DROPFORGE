# DROPFORGE 1.5.0

A separate, compact first-person last-squad-standing prototype. It does not
modify CU-Escape or ZONEBREAK. Original procedural WebGL scenery, 3D operator
bodies and first-person arms keep the game small; no sprite downloads, CDN
libraries, paid services or external image assets are required.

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
1.5.0. Online play uses same-origin WebSockets, automatically WSS over HTTPS.
Keep a single server instance; sessions and matches live in that instance.

`PLAY.html` is a complete offline bot build. Download and open it directly in
a desktop browser. Online matchmaking requires the hosted Node server. On a
local computer run `npm start` and open `http://localhost:3000`.

## Preparation lobby

The centered 3D operator, side navigation and bottom event/play dock provide
mode selection, profile/name, six free cosmetic suit finishes, rank information,
and controls/settings. Ten operators are listed through five class tabs. **Venn is the only starting operator**; buy the other nine with earned coins. Once owned, an operator starts each match with a ready ability and an active passive. There is no Trophy Road, Battle Pass or Ranked Road.
Skin and character choice, victories, rank points and qualification progress save in the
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

All modes share the rotating maps, loot, shooting and closing-zone rules.
Trios use 99 to avoid an incomplete three-person team. Practice offers smaller
fields and rounds down to a complete team count. Online queues are separate
by mode. An online lobby launches after 20 seconds, or when full; vacant seats
become bots. Squads form in queue order. There is no friend invitation/party
system in this first DROPFORGE build.

Matches begin on a transport crossing the map for 50 seconds. Press Space to
jump when ready; remaining passengers are auto-deployed at the end. You begin
in third-person freefall: WASD steers, Shift dives and a fresh Space press opens
your parachute. There is no automatic parachute for human players. Deploy before
landing to avoid fall damage. The parachute is available only on this initial drop;
respawn-station reinsertions already have an open chute. Bot squadmates follow
their human teammate's drop and deploy safely. Passengers are protected aboard the
transport. Weapons and utility abilities cannot be used during intentional flight.

The closing danger zone starts after 90 seconds and gradually contracts.
The last living team wins. A time limit ends any unresolved round at 11 minutes.

## Maps and landing zones

Greywater Docks, Redstone Basin and **Ironveil City** are each 768 × 768 world
metres, with 25 named loot territories and seven respawn stations. The territories
form a complete partition of the map: roads, hills and spaces between points of
interest all belong to a region. Both map views show the full colored regions;
drop views show their boundaries. Every crate, including upper-floor and roof
crates, uses the rarity weighting of the territory containing its position.

Each map has **40 travel-route layouts** with physical cover, trees, shrubs,
planters or wayside props. Twenty of the fifty ammunition caches are placed along
these routes. Buildings remain on flat foundations; hills use a finer 4m grid,
blended hill shapes, bounded grades and shared smooth lighting normals. Walking
up/down the terrain follows the surface without repeatedly falling and landing.

The original maps each contain 25 buildings, with differing warehouse/outpost
footprints, room divisions and themed furniture arrangements. Each has an
external stair route to its roof and a roof crate. Each original map now has
**175 large crates and 50 ammunition caches**.

Ironveil has **50 buildings and 248 furnished floors**, with towers up to 16
storeys and shorter buildings. Every floor has a central passage, doorways and
three furnished rooms matching an office, apartment, clinic, laboratory, hotel
or workshop theme. Furniture is placed to leave usable passages. Switchback
stairs connect each floor and the roof; roof railings and ventilation plant
provide cover. Every floor has two crates, and every building has a roof crate.
Ironveil has **596 large crates and 50 ammunition caches** in total. Building
heights, footprints, furnishing themes and surrounding layouts vary by zone.

Stairs use actual step collision, floor slabs include stair openings, and ceilings
block upward movement. The camera eases over steps; shots use the same eye
position as the camera. Crates require the player's actual floor to be within
reach. Bots landing on roofs can descend using stair routes. Portable cover,
sensors, smoke, dropped items and crate contents respect the occupied floor.

The three maps rotate in order at midnight in **America/New_York**, including
daylight saving time. Ongoing matches retain their original map. Gray / green /
blue / purple / gold territory colors identify increasing odds of higher-rarity
**guns**; they improve odds without guaranteeing a particular rarity. Consumables
and ammunition have no rarity tiers.

Wall jumps accept **Space or C** while airborne within **1.8m** of a wall.
Inputs are buffered for 0.18 seconds so slightly early presses still work.
The cooldown is one second (0.65s for Rift), with one kick per landing. A nearby
wall prompt shows readiness, and a kick produces a contact puff, sound, brief
screen-edge cue and a small FOV/weapon impulse. These effects do not turn aim.
Crouching is now held input: release C to stand or end a slide. A low ceiling
keeps the player crouched until standing is safe. The normal jump/slide/rebound
sequence still qualifies for the existing mastery quest.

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

Local comparison against 1.3.0: a 100-actor, 30-game-second simulation's largest
measured tick fell from about 263ms to 20ms, and its 95th-percentile tick from
9.38ms to 3.73ms. The crowded mesh/DOM fixture dropped from about 561ms to 136ms
per measured render and from 744,408 to 384,804 submitted vertices, despite the
larger city. This is an instrumented local fixture, **not a real-device FPS or
internet load benchmark**. Initial map construction/preparation is separate.

Sprint now moves at **12.5 m/s**, compared with 7 m/s walking. A running slide starts at **20 m/s** and slows to 8 m/s over 0.8 seconds. Sprint and slide smoothly widen the field of view, lower/sway the held weapon, and have movement sounds. ADS retains its normal zoom and centered aim. Other players see a faster run cycle and an extended-leg slide pose. The existing Slide Focus, Slip Reload and Vector Break timing windows are unchanged.

## Team spectating, falls and travel

Eliminated squad members drop all carried items and ammunition. They can only
watch living teammates until a station respawn or the end of the match. The view
follows the teammate's camera, aim, health, shield, inventory, reload/action and
full-map state. Previous/Next buttons, A/D, arrow keys, wheel or left/right clicks
switch teammates. Watching cannot move or control that teammate. When the watched
teammate dies, another living ally is selected automatically. A station respawn
returns you to your own empty inventory. Online views use the normal network
updates and interpolation; they are not a video stream or a zero-latency feed.

Ordinary falls over 4 metres inflict 8 health damage per extra metre, rounded and
capped at 100. Fall damage bypasses shield; short jumps are safe. A deployed chute
or active wingsuit protects its landing. Normal jumps, wall jumps and rooftop
falls remain first person. Only transport deployment, parachute flight and the
wingsuit use a third-person camera.

Three new large-crate travel consumables have distinct models:

| Item | Effect |
| --- | --- |
| Overdrive injector | Use for 0.5s, then gain 40% movement speed for 12s |
| Phase relay | Use for 0.4s to travel up to 18m forward; stops at walls and unsafe terrain |
| Wingsuit launcher | Use for 1s to launch into third-person flight; steer with WASD, dive with Shift |

Travel relay/launcher use requires being on the ground. A blocked activation does
not consume the item. The launcher refuses low ceilings. These items do not grant
a reusable midgame parachute. Small ammunition caches still contain no guns.

## Controls

| Input | Action |
| --- | --- |
| WASD | Move; steer while gliding |
| Shift | Run on foot; dive in freefall or wingsuit flight |
| Space | Jump; leave transport; open initial-drop parachute; airborne wall jump near walls |
| Hold C | Crouch; slide while running. Release to stand when headroom permits. |
| E | Open a crate, equip nearby loot, recover a teammate card |
| Hold E at a station | Three-second respawn-card swipe |
| 1–5 / mouse wheel | Select one of five shared inventory slots |
| Left click / hold | Fire a gun or use the selected consumable |
| Right click / hold | Aim down sights; marksman optic |
| R | Reload from the gun type’s shared ammo pool |
| Q | Use the selected character’s utility ability |
| G | Drop selected slot |
| Tab / hold | Full map, landing-zone colors and squad stations |
| Escape | Release mouse; settings |

Click the arena to capture the mouse. Settings include sensitivity, volume and
view distance. Bot matches pause in the menu; online matches continue.
The first release is desktop-only.

## 1.5.0 arsenal, operators and upgrades

The original five guns remain, with 14 additions per style: **75 guns total**. Each has its own model, used in first person, on other operators, as ground loot and in inventory thumbnails. Within a style, base damage stays within roughly ±7% of the original; capacity, handling and accuracy vary. The total trigger-pull cap is 100, including combined shotgun pellets. See ARSENAL.md for all 75 models and shared ammunition.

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
damage by 1 / 1.12 / 1.24 / 1.36 / 1.5. Guns have finite magazines and four shared reserve types: Light (pistols + carbines), SMG, Marksman and Shells. Reloading one gun reduces the same reserve used by other carried guns of that ammo type.
There are no headshot multipliers. Every trigger pull is capped at 100 damage;
that cap covers the **combined shotgun pellets**, not each pellet.

| Gun | Type | Common damage | Legendary damage | Range |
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
with 100 health, no shield and empty inventory. Carried cards drop back onto the
ground if their carrier is defeated. Cards do not expire in this build.

An eliminated operator watches a surviving squadmate while waiting. The round
ends if the whole squad is eliminated; cards cannot revive an entirely defeated
team. A first-place victory belongs to all members of the winning squad.

## Ranked and special techniques

Ranked requires **25 first-place victories and all seven qualification quests**.
Bot and online wins both count in this initial build. The first six challenges
each require execution in three different matches. The seventh requires five
Vector Break hits in **one** match. Partial mastery counts do not carry between
matches; a completed qualification quest stays saved. See TECHNIQUES.md.

Ranked has separate online Solo, Duo, Trio and Quad queues and saved rating tracks.
Your previous rating remains the Solo rating; the other tracks begin at zero.
The rank tab lets you inspect each track. A win gives 100 rank points, a top-ten placement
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
