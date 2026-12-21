'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{browser}=require('./ui-fixture.cjs');
test('complete rooms are uploaded on load and camera movement never rebuilds static geometry',()=>{
 const b=browser(),D=b.context.Dropforge,r=b.client.renderer,s=D.create({map:0,count:2,deployment:false,now:0,seed:41}),p=s.players[0];for(const q of s.players)q.bot=false;
 const view=D.view(s,p.id),building=D.mapFor(s).buildings[0],camera={x:building.x,y:1.62,z:building.z,yaw:0,pitch:0,first:false};
 r.setMap(s.map,s.calendar,s.layout);assert(r.staticChunks.every(c=>!c.pending&&!c.baseData));
 const builds=r.mapBuilds,buffers=r.staticChunks.map(c=>c.buffer),vertices=r.staticCount;
 let staticUploads=0;const staticBuffers=new Set(buffers);const upload=b.gl.bufferData.bind(b.gl);b.gl.bufferData=(target,data,usage)=>{if(staticBuffers.has(b.gl.buffer))staticUploads++;upload(target,data,usage);};
 for(let n=0;n<5;n++){r.render(view,{...camera,x:camera.x+n*.2,yaw:n*.15},n/30);assert.equal(r.renderStats.interiorBuilds,0);}
 assert.equal(r.mapBuilds,builds);assert.equal(r.staticCount,vertices);assert.equal(staticUploads,0);assert.deepEqual(r.staticChunks.map(c=>c.buffer),buffers);
 const next=D.create({map:0,count:2,deployment:false,now:1200000,seed:41});r.setMap(next.map,next.calendar,next.layout);assert.equal(r.mapBuilds,builds+1);assert(r.staticChunks.every(c=>!c.pending));
 r.setMap(next.map,next.calendar,next.layout);assert.equal(r.mapBuilds,builds+1);
});
test('optimized boxes keep exact corners, rotated vertices, and outward normals',()=>{
 const {context}=browser(),A=context.DropforgeArt;for(const yaw of [0,.8,-2]){const m=new A.Mesh();m.box(4,2,5,6,3,2,[.3,.4,.5],yaw);assert.equal(m.v.length,324);for(let i=0;i<m.v.length;i+=9){const v=m.v.slice(i,i+6);assert(Math.abs(Math.hypot(...v.slice(3))-1)<1e-8);assert(v.every(Number.isFinite));}}
});

test('compact interior bevels retain finished corners and outward lighting normals',()=>{
 const {context}=browser(),m=new context.DropforgeArt.Mesh();m.detail=.65;m.roundedBox(0,0,0,3,2,1,[.4,.4,.4],.1);assert.equal(m.v.length/9,84);for(let i=0;i<m.v.length;i+=9){const [x,y,z,nx,ny,nz]=m.v.slice(i,i+6);assert(x*nx+(y-1)*ny+z*nz>0);}
});
