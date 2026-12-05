# DROPFORGE 1.0.0

A separate, compact first-person last-squad-standing prototype. It does not
modify CU-Escape or ZONEBREAK. Original procedural WebGL scenery, 3D operator
bodies and first-person arms keep the game small; no sprite downloads, CDN
libraries, paid services or external image assets are required.

## Deploy

Upload the **contents** of `DROPFORGE/` to a new GitHub repository connected to
a new Render Web Service. Keep `package.json` at the repository root.

- Node: 24
- Build: `npm ci --omit=dev && npm run build`
- Start: `npm start`
- Health check path: `/health`
- Root Directory: blank, when the package is at the repository root
- Docker Build Context Directory, if using Docker: `.`

The included Dockerfile and render.yaml are alternatives for the same game.
No API keys or database setup are needed. `/health` should report DROPFORGE
1.0.0. Online play uses same-origin WebSockets, automatically WSS over HTTPS.
Keep a single server instance; sessions and matches live in that instance.

`PLAY.html` is a complete offline bot build. Download and open it directly in
a desktop browser. Online matchmaking requires the hosted Node server. On a
local computer run `npm start` and open `http://localhost:3000`.

## Preparation lobby

The centered 3D operator, side navigation and bottom event/play dock provide
mode selection, profile/name, six free cosmetic suit finishes, rank information,
and controls/settings. There is no Trophy Road, Battle Pass or Ranked Road.
Skin choice, victories, rank points and qualification progress save in the
current browser. Clearing browser storage or changing website origin loses
that local profile. There are no paid cosmetics or accounts in this build.

## Modes

| Mode | Squad | Maximum operators |
| --- | --- | --- |
| Solo Showdown | 1 | 100 |
| Duo Showdown | 2 | 100 |
| Trio Showdown | 3 | 99 |
| Quad Showdown | 4 | 100 |
| Ranked Showdown | 1 | 100 |

All modes share the rotating maps, loot, shooting and closing-zone rules.
Trios use 99 to avoid an incomplete three-person team. Practice offers smaller
fields and rounds down to a complete team count. Online queues are separate
by mode. An online lobby launches after 20 seconds, or when full; vacant seats
become bots. Squads form in queue order. There is no friend invitation/party
system in this first DROPFORGE build.

Matches begin on a transport crossing the map for 50 seconds. Press Space to
jump when ready; remaining passengers are auto-deployed at the end. WASD steers
the glide. Bot squadmates follow their human teammate's drop. Passengers are
protected aboard the transport. Players cannot fire while aboard or gliding.

The closing danger zone starts after 90 seconds and gradually contracts.
The last living team wins. A time limit ends any unresolved round at 11 minutes.

## Maps and landing zones

Greywater Docks and Redstone Basin are each 768 × 768 world metres, with
25 points of interest, cover, trees, 150 supply crates, seven respawn stations,
and enterable warehouse/outpost buildings. Each building has two interior crates.
Walls and roofs stop bullets; jumpable low cover can create firing angles.

The map alternates at midnight in **America/New_York**, including daylight
saving time, matching Cedarville, Ohio. Ongoing matches retain their original
map. New deployments use that day's map.

Gray / green / blue / purple / gold landing-zone rings identify increasing
odds of higher-rarity **guns**. They are visible on the tactical map and in
world while dropping. Better zones improve odds; they do not guarantee a rarity.
Bandages and elixir have no rarity tiers.

## Controls

| Input | Action |
| --- | --- |
| WASD | Move; steer while gliding |
| Shift | Run |
| Space | Jump; leave the transport |
| C | Toggle crouch; slide while running; wall kick while airborne beside a wall |
| E | Open a crate, equip nearby loot, recover a teammate card |
| Hold E at a station | Three-second respawn-card swipe |
| 1–5 / mouse wheel | Select one of five shared inventory slots |
| Left click / hold | Fire a gun or use the selected consumable |
| Right click / hold | Aim down sights; marksman optic |
| R | Reload |
| G | Drop selected slot |
| Tab / hold | Full map, landing-zone colors and squad stations |
| Escape | Release mouse; settings |

Click the arena to capture the mouse. Settings include sensitivity, volume and
view distance. Bot matches pause in the menu; online matches continue.
The first release is desktop-only.

## Loot and combat

Each crate opens once and scatters **4–6** pickups, including at least one gun.
Five shared slots can contain any combination of guns, bandages and elixir.
Consumables stack up to ten per slot. When no slot is free, E replaces and drops
the selected slot, preserving the replaced gun's ammunition.

Everyone starts unarmed with **100 health and zero shield**. Maximum shield is
100. Elixir grants 25 shield after a two-second use; a bandage restores 35 health
after a three-second use. Running, switching slots or clicking again cancels use.
There is no automatic health regeneration. Health and shield never exceed 100.

Only guns have Common, Uncommon, Rare, Epic and Legendary rarities. Rarity boosts
damage by 1 / 1.12 / 1.24 / 1.36 / 1.5. Guns have finite magazines and reserve ammo.
There are no headshot multipliers. Every trigger pull is capped at 90 damage;
that cap covers the **combined shotgun pellets**, not each pellet.

| Gun | Type | Common damage | Legendary damage | Range |
| --- | --- | --- | --- | --- |
| Kestrel | Carbine | 19 | 28.5 | 110 m |
| Needle | SMG | 11 | 16.5 | 55 m |
| Breaker | Shotgun | 60 maximum | 90 maximum | 24 m, with falloff |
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

Ranked is online Solo Showdown. A win gives 100 rank points, a top-ten placement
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
fixture and camera/geometry checks, rather than a hardware browser visual run.

Profile and Ranked qualification are browser-saved, and their queue claims are
not account-authenticated. Production competitive integrity needs server-backed
profiles/qualification and anti-cheat work. No global ranked leaderboard,
account sync, voice chat, paid shop or friend-party invitations are included.
