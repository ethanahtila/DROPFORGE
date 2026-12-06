# DROPFORGE 1.9.1 — Operators

Venn is the only starting operator. Unlock the other nine with coins earned from elimination reward boxes. Select an owned operator before deployment; locked operators can be previewed. Q uses the active utility ability; passives require no unlock. All operators start at 100 health, zero shield and upgrade level zero. No character or upgrade increases gun damage.

| Operator | Class | Q ability | Passive | Base cooldown |
| --- | --- | --- | --- | --- |
| Venn | assault | Cover Rush: Move 25% faster for five seconds. | Field loading: Reload 10% faster. | 24s |
| Bastion | assault | Armor Reserve: Immediately restore 20 shield, up to the normal 100 cap. | Rapid dressing: Apply health consumables 20% faster. | 30s |
| Tally | recon | Headcount: Report only the number of nearby enemies. | Quiet approach: Crouch 12% faster. Visible enemies glow red (all Recon operators). | 25s |
| Parallax | recon | Watchpost: Deploy a stationary sensor that reports an enemy count for eight seconds. | Steady eye: Reduce aimed spread by 10%. Visible enemies glow red (all Recon operators). | 32s |
| Lattice | controller | Folding Cover: Place solid waist-high cover for twelve seconds. | Low profile loading: Reload 12% faster while crouched. | 30s |
| Veil | controller | Smoke Screen: Create a ten-second smoke cloud that blocks sight, but not bullets. | Smoke runner: Move 15% faster inside smoke. | 30s |
| Patch | support | Triage: Restore 20 health over four seconds to yourself and nearby squadmates. | Field pockets: Stack 15 consumables in a slot instead of 10. | 32s |
| Porter | support | Supply Parcel: Drop ammunition of all four types and a bandage for anyone to use. | Reinsertion specialist: Swipe respawn cards in two seconds instead of three. | 35s |
| Rift | skirmisher | Gap Dash: Dash forward six metres without crossing solid obstacles. | Spring heel: Wall-jump cooldown is 0.65 seconds instead of one. | 18s |
| Kite | skirmisher | Updraft: Launch upward from the ground for a better route or firing angle. | Air control: Steer your glide 20% faster. | 22s |

## Match-only upgrades

Surviving after transport departure earns 1 XP/sec. Actual damage to enemies earns 0.4 XP/damage, including shield damage. Shots into empty space, friendly fire and environmental damage grant no combat XP. Thresholds are 90, 240 and 460 XP, for upgrade levels 1–3. XP survives a squad respawn and resets in a new match; it is not stored as permanent profile power.

Each level reduces base ability cooldown by 8% (24% at level 3). Other improvements:

| Operator | Upgrade 1 / 2 / 3 |
| --- | --- |
| Venn | Rush lasts 6 / 7 / 8 seconds |
| Bastion | Restore 25 / 30 / 35 shield, capped at 100 |
| Tally | Shorter cooldown; count detection area stays fixed |
| Parallax | Watchpost lasts 10 / 12 / 14 seconds; area stays fixed |
| Lattice | Solid cover lasts 14 / 16 / 18 seconds |
| Veil | Smoke lasts 12 / 14 / 16 seconds |
| Patch | Triage restores 24 / 28 / 32 health over four seconds |
| Porter | Supply ammunition increases 15% / 30% / 45% |
| Rift | Shorter dash cooldown; six-metre dash stays wall-limited |
| Kite | Updraft impulse becomes 8.35 / 8.7 / 9.05 m/s |

Recon count abilities report only a count; no enemy distances or markers are shown. All Recon operators highlight enemies red only in clear sight. Walls, hills and smoke obstruct that highlight.

Controller cover is real collision and bullet cover and disappears on expiry. Smoke blocks visual detection and bots’ sight but not bullets. Support includes both healing and non-healing supply / reinsertion utility.


## Charged supers · F

Q utility abilities are unchanged. All F supers start at zero charge and combine
one full meter per 600 actual enemy damage with one per 120 seconds alive after
transport departure. Super damage does not normally recharge the meter; damaging six distinct enemies
with one cast refills it instantly. Allies and repeated hits on one enemy do not count. They do not use
inventory/ammo. The HUD shows charge and readiness. Waiting Island disables them.
Aim before pressing F; warning geometry locks in at activation. Weapons cannot
fire during wind-up. Death before impact cancels it. Walls block every super,
and each target takes damage at most once per cast, even where lanes overlap.

| Operator | Super | Damage | Range / pattern | Warning |
|---|---|---:|---|---:|
| Venn | Breach Wave | 160 | 22 m directional cone | 0.85 s |
| Bastion | Siegebreaker | 175 | 10 m radius at casting position | 1.1 s |
| Tally | Rail Lance | 185 | 100 m beam, 0.95 m hit radius | 1.15 s |
| Parallax | Skyfall | 155 | Aim point up to 50 m; 5.5 m blast radius | 1.5 s |
| Lattice | Fault Grid | 150 | Four crossing 24 m energy lanes, 2 m hit radius | 1.2 s |
| Veil | Vapor Collapse | 145 | Three 5 m blasts spread about 22 m ahead; four-second smoke | 1.35 s |
| Patch | Vital Shock | 135 | 12 m radius; also restores 35 ally health | 1 s |
| Porter | Express Delivery | 165 | Descending capsule up to 32 m; 7 m blast radius | 1.8 s |
| Rift | Rift Cutter | 170 | 28 m cut, 2 m hit radius; then an obstacle-safe blink | 0.7 s |
| Kite | Cyclone Array | 150 | Three diverging 40 m lances, 1.3 m hit radius | 1.1 s |

All damage is absorbed by shield first. Normal guns retain the 100-damage cap.
Supers never increase maximum health, shield or base gun damage.


## Operator identification

Suit color remains customizable. Identify operators by their equipment and
headgear even when everyone has the same suit finish:

| Operator | Signature appearance |
|---|---|
| Venn | Open helmet, oversized single shoulder and diagonal ammunition harness |
| Bastion | Enclosed slit visor, broad armor collar, reinforced knee plates and bracers |
| Tally | Knit watch cap, monocular scanner, tall antenna and wrapped scarf |
| Parallax | Broad optical visor, paired sensor fins and split survey coat |
| Lattice | Engineer helmet with brim, exposed equipment frame and tool apron |
| Veil | Deep hood, twin-filter respirator and angular shoulder cape |
| Patch | Medical headband, rescue vest, treatment canisters and medical backpack |
| Porter | Courier cap, large cargo pack, twin satchels and shoulder straps |
| Rift | Swept hair crest, lower-face mask and asymmetric cropped jacket |
| Kite | Flight helmet, round goggles, trailing scarf and twin thrusters |

Looks are cosmetic. Movement, body collision, health, damage, unlock prices,
super charge and the six-enemy chaining rule are unchanged.
