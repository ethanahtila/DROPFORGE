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
const XP_THRESHOLDS=[0,90,240,460],operator=id=>OPERATORS.find(o=>o.id===id)||OPERATORS[0];
return {SUPERS,CLASSES,OPERATORS,XP_THRESHOLDS,operator};});
