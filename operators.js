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
{id:'rift',name:'Rift',classId:'skirmisher',ability:'Gap Dash',effect:'Dash forward six metres without crossing solid obstacles.',passive:'Spring heel',passiveInfo:'Wall-kick cooldown is three seconds instead of five.',cooldown:18,kind:'dash'},
{id:'kite',name:'Kite',classId:'skirmisher',ability:'Updraft',effect:'Launch upward from the ground for a better route or firing angle.',passive:'Air control',passiveInfo:'Steer your glide 20% faster.',cooldown:22,kind:'updraft'}];
const XP_THRESHOLDS=[0,90,240,460],operator=id=>OPERATORS.find(o=>o.id===id)||OPERATORS[0];
return {CLASSES,OPERATORS,XP_THRESHOLDS,operator};});
