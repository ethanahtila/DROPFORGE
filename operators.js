(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DropforgeOperators=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const CLASSES=[{id:'assault',name:'Assault'},{id:'recon',name:'Recon'},{id:'controller',name:'Controller'},{id:'support',name:'Support'},{id:'skirmisher',name:'Skirmisher'}];
const OPERATORS=[
{id:'venn',name:'Venn',classId:'assault',ability:'Cover Rush',effect:'Move 25% faster for five seconds.',passive:'Field loading',passiveInfo:'Reload 10% faster.',cooldown:24,kind:'haste'},
{id:'bastion',name:'Bastion',classId:'assault',ability:'Armor Reserve',effect:'Immediately restore 20 shield, up to the normal 100 cap.',passive:'Rapid dressing',passiveInfo:'Apply health consumables 20% faster.',cooldown:30,kind:'armor'},
{id:'tally',name:'Tally',classId:'recon',ability:'Headcount',effect:'Report only the number of nearby enemies.',passive:'Quiet approach',passiveInfo:'Crouch 12% faster. Visible enemies glow red (all Recon operators).',cooldown:25,kind:'scan'},
{id:'parallax',name:'Parallax',classId:'recon',ability:'Watchpost',effect:'Deploy a stationary sensor that reports an enemy count for eight seconds.',passive:'Steady eye',passiveInfo:'Reduce aimed spread by 10%. Visible enemies glow red (all Recon operators).',cooldown:32,kind:'sensor'},
{id:'lattice',name:'Lattice',classId:'controller',ability:'Folding Cover',effect:'Place solid waist-high cover for twelve seconds.',passive:'Low profile loading',passiveInfo:'Reload 12% faster while crouched.',cooldown:30,kind:'cover'},
{id:'veil',name:'Veil',classId:'controller',ability:'Smoke Screen',effect:'Create a ten-second smoke cloud that blocks sight, but not bullets.',passive:'Smoke runner',passiveInfo:'Move 15% faster inside smoke.',cooldown:30,kind:'smoke'},
{id:'patch',name:'Patch',classId:'support',ability:'Triage',effect:'Restore 20 health over four seconds to yourself and nearby squadmates.',passive:'Field pockets',passiveInfo:'Stack 15 consumables in a slot instead of 10.',cooldown:32,kind:'heal'},
{id:'porter',name:'Porter',classId:'support',ability:'Supply Parcel',effect:'Drop ammunition of all four types and a bandage for anyone to use.',passive:'Reinsertion specialist',passiveInfo:'Swipe respawn cards in two seconds instead of three.',cooldown:35,kind:'supply'},
{id:'rift',name:'Rift',classId:'skirmisher',ability:'Gap Dash',effect:'Dash forward six metres without crossing solid obstacles.',passive:'Spring heel',passiveInfo:'Wall-jump cooldown is 0.65 seconds instead of one.',cooldown:18,kind:'dash'},
{id:'kite',name:'Kite',classId:'skirmisher',ability:'Updraft',effect:'Launch upward from the ground for a better route or firing angle.',passive:'Air control',passiveInfo:'Steer your glide 20% faster.',cooldown:22,kind:'updraft'}];
const UPGRADE_SPECS={
venn:[[['Long rush','+2 seconds of Cover Rush.','hasteSeconds',2],['Quick reset','Ability cooldown -8%.','cooldown',.08]],[['Overtake','Rush adds another 5% movement speed.','hasteBoost',.05],['Second wind','Rush lasts 2 more seconds.','hasteSeconds',2]],[['Redline','Rush adds another 8% speed.','hasteBoost',.08],['Rapid cycle','Ability cooldown -12%.','cooldown',.12]]],
bastion:[[['Extra reserve','Restore 10 more shield.','armor',10],['Quick reset','Ability cooldown -8%.','cooldown',.08]],[['Deep reserve','Restore 15 more shield.','armor',15],['Field rhythm','Ability cooldown -10%.','cooldown',.1]],[['Full reserve','Restore 20 more shield, capped at 100.','armor',20],['Rapid cycle','Ability cooldown -12%.','cooldown',.12]]],
tally:[[['Wide sweep','Count enemies within 90m instead of 75m.','scanRange',15],['Quick sweep','Ability cooldown -8%.','cooldown',.08]],[['Persistent read','Count display lasts 4 more seconds.','scanDuration',4],['Far sweep','Detection radius +15m.','scanRange',15]],[['Sector census','Detection radius +25m.','scanRange',25],['Rapid census','Ability cooldown -15%.','cooldown',.15]]],
parallax:[[['Wide watch','Sensor count radius +15m.','scanRange',15],['Long watch','Sensor lasts 4 more seconds.','sensorSeconds',4]],[['Fast setup','Ability cooldown -10%.','cooldown',.1],['Deep watch','Sensor lasts 5 more seconds.','sensorSeconds',5]],[['Sector watch','Sensor count radius +25m.','scanRange',25],['Rapid network','Ability cooldown -15%.','cooldown',.15]]],
lattice:[[['Broad cover','Cover width +1m.','coverWidth',1],['Lasting cover','Cover lasts 5 more seconds.','coverSeconds',5]],[['Raised cover','Cover is 0.25m taller.','coverHeight',.25],['Fast fold','Ability cooldown -10%.','cooldown',.1]],[['Fortify','Cover lasts 8 more seconds.','coverSeconds',8],['Barricade','Cover width +1.2m.','coverWidth',1.2]]],
veil:[[['Wide smoke','Smoke radius +2m.','smokeRadius',2],['Lingering smoke','Smoke lasts 3 more seconds.','smokeSeconds',3]],[['Fast canister','Ability cooldown -10%.','cooldown',.1],['Smoke bank','Smoke radius +2m.','smokeRadius',2]],[['Dense bank','Smoke lasts 5 more seconds.','smokeSeconds',5],['Rapid canister','Ability cooldown -15%.','cooldown',.15]]],
patch:[[['Wide triage','Healing radius +3m.','healRadius',3],['Strong triage','Healing rate +1 health/sec.','healRate',1]],[['Sustained care','Healing field lasts 2 more seconds.','healSeconds',2],['Fast care','Ability cooldown -10%.','cooldown',.1]],[['Trauma field','Healing rate +2 health/sec.','healRate',2],['Squad clinic','Healing radius +4m.','healRadius',4]]],
porter:[[['Heavy parcel','Parcel ammunition +25%.','supplyAmmo',.25],['Medical parcel','Parcel includes 1 extra bandage.','supplyBandages',1]],[['Fast delivery','Ability cooldown -10%.','cooldown',.1],['Deep supply','Parcel ammunition +35%.','supplyAmmo',.35]],[['Relief parcel','Parcel includes 2 extra bandages.','supplyBandages',2],['Rapid delivery','Ability cooldown -15%.','cooldown',.15]]],
rift:[[['Long gap','Dash range +1.5m.','dashRange',1.5],['Fast gap','Ability cooldown -8%.','cooldown',.08]],[['Escape burst','Dash grants 2 seconds of haste.','dashHaste',2],['Wide gap','Dash range +1.5m.','dashRange',1.5]],[['Rapid gap','Ability cooldown -15%.','cooldown',.15],['Great gap','Dash range +2m.','dashRange',2]]],
kite:[[['High draft','Updraft launch velocity +1m/s.','updraft',1],['Fast draft','Ability cooldown -8%.','cooldown',.08]],[['Crosswind','Updraft grants 2 seconds of haste.','draftHaste',2],['Rising draft','Launch velocity +1m/s.','updraft',1]],[['Tower draft','Launch velocity +1.5m/s.','updraft',1.5],['Rapid draft','Ability cooldown -15%.','cooldown',.15]]]};
const UPGRADES={},UPGRADE_INDEX={};for(const [op,stages]of Object.entries(UPGRADE_SPECS))UPGRADES[op]=stages.map((pair,level)=>pair.map(([name,text,key,value],i)=>{const q={id:op+':'+level+':'+i,name,text,effects:{[key]:value}};UPGRADE_INDEX[q.id]=q;return q;}));
const SUPERS={
venn:{name:'Breach Wave',shape:'cone',range:22,width:.58,damage:160,delay:.85,color:[1,.48,.18],text:'A short, wide directional shockwave.'},
bastion:{name:'Siegebreaker',shape:'ring',range:10,width:0,damage:175,delay:1.1,color:[1,.75,.3],text:'An outward blast centered on the casting position.'},
tally:{name:'Rail Lance',shape:'beam',range:100,width:.95,damage:185,delay:1.15,color:[.3,.85,1],text:'A long, narrow rail beam stopped by solid cover.'},
parallax:{name:'Skyfall',shape:'circle',range:50,width:5.5,damage:155,delay:1.5,color:[.55,.65,1],text:'A marked precision blast at your aim point.'},
lattice:{name:'Fault Grid',shape:'cross',range:24,width:2,damage:150,delay:1.2,color:[.25,1,.8],text:'Four intersecting energy lanes from your casting position.'},
veil:{name:'Vapor Collapse',shape:'fan',range:30,width:5,damage:145,delay:1.35,color:[.7,.45,1],text:'Three separate detonation clouds spread ahead.'},
patch:{name:'Vital Shock',shape:'pulse',range:12,width:0,damage:135,delay:1,color:[.45,1,.65],text:'A close energy pulse that also restores 35 health to nearby allies.'},
porter:{name:'Express Delivery',shape:'circle',range:32,width:7,damage:165,delay:1.8,color:[1,.65,.25],text:'A descending impact capsule with a broad blast.'},
rift:{name:'Rift Cutter',shape:'beam',range:28,width:2,damage:170,delay:.7,color:[.8,.4,1],text:'A wide forward energy cut followed by a safe forward blink.'},
kite:{name:'Cyclone Array',shape:'trident',range:40,width:1.3,damage:150,delay:1.1,color:[.5,1,1],text:'Three diverging wind lances, each stopped by cover.'}
};
for(const o of OPERATORS)o.super=SUPERS[o.id];
const LOOKS={
venn:{accent:[.91,.57,.24],face:[.62,.43,.31],description:'Open combat helmet, single heavy shoulder and diagonal ammunition harness.'},
bastion:{accent:[.69,.72,.68],face:[.78,.58,.44],description:'Enclosed slit-visor helmet, broad armor collar and reinforced bracers.'},
tally:{accent:[.38,.76,.73],face:[.43,.29,.23],description:'Knitted watch cap, monocular scanner, tall antenna and wrapped scarf.'},
parallax:{accent:[.59,.69,.91],face:[.72,.5,.37],description:'Wide optical visor, twin sensor fins and long split survey coat.'},
lattice:{accent:[.94,.73,.26],face:[.53,.36,.27],description:'Brimmed engineer helmet, exposed backpack frame and tool apron.'},
veil:{accent:[.65,.51,.76],face:[.74,.54,.4],description:'Deep hood, twin-filter respirator and angular shoulder cape.'},
patch:{accent:[.6,.89,.77],face:[.39,.27,.23],description:'Medical headband, bright rescue vest and round treatment canisters.'},
porter:{accent:[.84,.63,.36],face:[.67,.46,.32],description:'Brimmed courier cap, oversized cargo pack and paired satchels.'},
rift:{accent:[.77,.49,.42],face:[.8,.62,.47],description:'Swept crest hairstyle, lower-face mask and asymmetric cropped jacket.'},
kite:{accent:[.43,.79,.91],face:[.5,.34,.27],description:'Flight helmet and goggles, trailing scarf and twin-thruster pack.'}
};
for(const o of OPERATORS)o.look=LOOKS[o.id];
const XP_THRESHOLDS=[0,90,240,460],operator=id=>OPERATORS.find(o=>o.id===id)||OPERATORS[0];
return {UPGRADES,UPGRADE_INDEX,LOOKS,SUPERS,CLASSES,OPERATORS,XP_THRESHOLDS,operator};});
