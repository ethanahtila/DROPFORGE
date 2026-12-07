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

## Match upgrade choices (1.15.0)

At each XP tier choose one option below. Choices stack, apply to future casts and
reset next match. No option changes gun damage.

| Operator | Stage | Left (Z) | Right (X) |
| --- | ---: | --- | --- |
| Venn | 1 | Long rush: +2 seconds of Cover Rush. | Quick reset: Ability cooldown -8%. |
| Venn | 2 | Overtake: Rush adds another 5% movement speed. | Second wind: Rush lasts 2 more seconds. |
| Venn | 3 | Redline: Rush adds another 8% speed. | Rapid cycle: Ability cooldown -12%. |
| Bastion | 1 | Extra reserve: Restore 10 more shield. | Quick reset: Ability cooldown -8%. |
| Bastion | 2 | Deep reserve: Restore 15 more shield. | Field rhythm: Ability cooldown -10%. |
| Bastion | 3 | Full reserve: Restore 20 more shield, capped at 100. | Rapid cycle: Ability cooldown -12%. |
| Tally | 1 | Wide sweep: Count enemies within 90m instead of 75m. | Quick sweep: Ability cooldown -8%. |
| Tally | 2 | Persistent read: Count display lasts 4 more seconds. | Far sweep: Detection radius +15m. |
| Tally | 3 | Sector census: Detection radius +25m. | Rapid census: Ability cooldown -15%. |
| Parallax | 1 | Wide watch: Sensor count radius +15m. | Long watch: Sensor lasts 4 more seconds. |
| Parallax | 2 | Fast setup: Ability cooldown -10%. | Deep watch: Sensor lasts 5 more seconds. |
| Parallax | 3 | Sector watch: Sensor count radius +25m. | Rapid network: Ability cooldown -15%. |
| Lattice | 1 | Broad cover: Cover width +1m. | Lasting cover: Cover lasts 5 more seconds. |
| Lattice | 2 | Raised cover: Cover is 0.25m taller. | Fast fold: Ability cooldown -10%. |
| Lattice | 3 | Fortify: Cover lasts 8 more seconds. | Barricade: Cover width +1.2m. |
| Veil | 1 | Wide smoke: Smoke radius +2m. | Lingering smoke: Smoke lasts 3 more seconds. |
| Veil | 2 | Fast canister: Ability cooldown -10%. | Smoke bank: Smoke radius +2m. |
| Veil | 3 | Dense bank: Smoke lasts 5 more seconds. | Rapid canister: Ability cooldown -15%. |
| Patch | 1 | Wide triage: Healing radius +3m. | Strong triage: Healing rate +1 health/sec. |
| Patch | 2 | Sustained care: Healing field lasts 2 more seconds. | Fast care: Ability cooldown -10%. |
| Patch | 3 | Trauma field: Healing rate +2 health/sec. | Squad clinic: Healing radius +4m. |
| Porter | 1 | Heavy parcel: Parcel ammunition +25%. | Medical parcel: Parcel includes 1 extra bandage. |
| Porter | 2 | Fast delivery: Ability cooldown -10%. | Deep supply: Parcel ammunition +35%. |
| Porter | 3 | Relief parcel: Parcel includes 2 extra bandages. | Rapid delivery: Ability cooldown -15%. |
| Rift | 1 | Long gap: Dash range +1.5m. | Fast gap: Ability cooldown -8%. |
| Rift | 2 | Escape burst: Dash grants 2 seconds of haste. | Wide gap: Dash range +1.5m. |
| Rift | 3 | Rapid gap: Ability cooldown -15%. | Great gap: Dash range +2m. |
| Kite | 1 | High draft: Updraft launch velocity +1m/s. | Fast draft: Ability cooldown -8%. |
| Kite | 2 | Crosswind: Updraft grants 2 seconds of haste. | Rising draft: Launch velocity +1m/s. |
| Kite | 3 | Tower draft: Launch velocity +1.5m/s. | Rapid draft: Ability cooldown -15%. |

## Match XP rates (1.15.2)

Thresholds remain 90 / 240 / 460 XP. Active survival earns 2 XP/s, actual enemy
damage earns 1 XP per damage, opening world boxes earns 0.5 XP, elimination earns
4 bonus XP and a headshot trigger earns 2. A headshot elimination has 6 total
bonus XP in addition to damage. See README for eligibility and timing details.
