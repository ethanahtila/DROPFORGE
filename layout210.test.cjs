'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),D=require('../core');

test('20 minute slots align at :00, :20, :40 including DST and daily midnight',()=>{
 for(const iso of ['2026-12-21T04:59:59.999Z','2027-03-14T06:59:59.999Z','2027-11-07T05:59:59.999Z']){
  const t=Date.parse(iso),before=D.layoutRotation(t),after=D.layoutRotation(before.next);
  assert.equal(after.slot,before.slot+1);assert.equal(after.index,(before.index+1)%6);
  assert.equal(D.layoutRotation(before.next-1).slot,before.slot);
  assert.equal(before.next%1200000,0);
 }
 for(let n=0;n<6;n++)assert.equal(D.layoutRotation(n*1200000).index,n);
 const now=Date.parse('2026-12-21T17:00:00Z'),r=D.rotation(now);
 for(let n=1;n<12;n++)assert.equal(D.rotation(now+n*1200000).map,r.map);
 assert.notEqual(D.rotation(r.next).map,r.map);
});

test('new matches use the same preset in a slot; active matches survive later slots and midnight',()=>{
 const now=Date.parse('2026-12-21T04:59:59Z'),a=D.create({now,seed:3,count:2}),b=D.create({now:now+500,seed:900,count:2}),m=D.mapFor(a),fingerprint=JSON.stringify(m.solids);
 assert.equal(a.map,b.map);assert.equal(a.layout,b.layout);assert.equal(m,D.mapFor(b));
 const c=D.create({now:now+2000,seed:3,count:2});assert.notEqual(c.map,a.map);assert.notEqual(c.layoutSlot,a.layoutSlot);
 a.time=1500;D.step(a);const v=D.view(a,a.players[0].id);
 assert.equal(v.layoutSlot,a.layoutSlot);assert.equal(v.layout,a.layout);assert.equal(D.mapFor(a),m);assert.equal(JSON.stringify(m.solids),fingerprint);
 assert.equal(D.mapFor(v),m);assert.equal(D.mapAppearance(v).layout,a.layout);
 assert.equal(D.createWaiting().layout,null);assert.equal(D.createRange().layout,null);
});

test('all six authored presets furnish every daily-map room and preserve structural stairs and loot',()=>{
 for(let map=0;map<4;map++){
  const signatures=new Set();
  for(let layout=0;layout<6;layout++){
   const world={map,layout},m=D.mapFor(world);assert(m.coverChanges>0,'cover changes '+map+':'+layout);
   signatures.add(JSON.stringify(m.solids.filter(a=>a.furniture).slice(0,20)));
   assert.equal(m.crates.length,D.maps[map].crates.length);assert.deepEqual(m.crates,D.maps[map].crates);
   assert.equal(m.solids.filter(a=>a.stair).length,D.maps[map].solids.filter(a=>a.stair).length);
   const fixtures=new Map();for(const a of [...m.solids,...m.decor])if(a.room){if(!fixtures.has(a.room))fixtures.set(a.room,new Set());fixtures.get(a.room).add(a.fixture);for(const k of ['x','y','z','w','h','d'])assert(Number.isFinite(a[k]));assert(a.w>0&&a.h>0&&a.d>0);}
   for(const b of m.buildings)for(const f of b.levels)for(const room of f.rooms){assert(room.complete);const q=fixtures.get(room.id);for(const kind of ['ceiling','floor finish','light','wall panel','skirting'])assert(q.has(kind),room.id+' '+kind);assert([...q].some(k=>['workbench','bed','sofa'].includes(k)),room.id+' furnishing');}
  }
  assert.equal(signatures.size,6);
 }
});

test('collision and bot navigation use pinned furniture, with clear doors, corridors and city stairs',()=>{
 for(let map=0;map<4;map++)for(const layout of [0,3]){
  const s=D.create({map,count:2,deployment:false,seed:8,now:layout*1200000}),m=D.mapFor(s);
  const chair=m.solids.find(a=>a.furniture&&a.h>.6);assert(chair);assert([...D.near(s,chair.x,chair.z,2,chair.y)].includes(chair));assert(D.blocked(s,chair.x,chair.z,chair.y));
  for(const b of m.buildings){
   const y=D.groundAt(s,b.x,b.z);
   for(const dz of [-b.hd-1,-b.hd+.8,0])assert(!D.blocked(s,b.x,b.z+dz,y),'clear main corridor '+map+':'+b.id);
   if(map===2)for(const f of b.levels)assert(!D.blocked(s,b.x,b.z,y+f.y),'upper corridor '+b.id);
  }
 }
});

test('idle cache eviction never replaces the geometry retained by a live match',()=>{
 const a={map:0,layout:0},b={map:1,layout:1},am=D.mapFor(a),bm=D.mapFor(b);
 for(let layout=2;layout<6;layout++)D.mapFor({map:0,layout});
 assert.equal(D.mapFor(a),am);assert.equal(D.mapFor(b),bm);
 const furniture=am.solids.find(q=>q.furniture);assert([...D.near(a,furniture.x,furniture.z,2,furniture.y)].includes(furniture));
});

test('every preset leaves every floor and roof chest position clear for interaction',()=>{
 for(let map=0;map<4;map++)for(let layout=0;layout<6;layout++){
  const world={map,layout,time:0,train:false,props:[],structures:[]};
  for(const c of D.mapFor(world).crates)assert(!D.blocked(world,c.x,c.z,c.y),'chest '+map+':'+layout+':'+c.id);
 }
});
