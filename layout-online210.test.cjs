'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{once}=require('node:events'),{createServer}=require('../server.cjs'),D=require('../core'),WS=require('../vendor/ws');
const until=async fn=>{const end=Date.now()+15000;while(!fn()){if(Date.now()>end)throw Error('Timed out');await new Promise(r=>setTimeout(r,5));}};
test('real online clients share the server preset and inputs cannot change geometry',async t=>{
 const app=createServer({learningFile:null});app.server.listen(0,'127.0.0.1');await once(app.server,'listening');t.after(()=>app.close());
 const clients=[];for(let n=0;n<2;n++){const ws=new WS('ws://127.0.0.1:'+app.server.address().port+'/play'),messages=[];ws.on('message',v=>messages.push(JSON.parse(v)));await once(ws,'open');const c={ws,last:type=>messages.filter(m=>m.type===type).at(-1)};clients.push(c);ws.send(JSON.stringify({type:'join',version:D.VERSION,mode:'duo',layout:99}));}
 await until(()=>app.queue.length===2);const match=app.launch('duo');await until(()=>clients.every(c=>c.last('matched')));
 const [a,b]=clients.map(c=>c.last('matched').state),m=D.mapFor(match.state);
 assert.equal(a.layout,b.layout);assert.equal(a.layoutSlot,b.layoutSlot);assert.equal(a.layoutStarted,b.layoutStarted);assert.equal(D.mapFor(a),m);
 assert(a.layout>=0&&a.layout<6);assert.deepEqual(D.mapFor(a).solids,D.mapFor(b).solids);
 const original={map:a.map,layout:a.layout,slot:a.layoutSlot};clients[0].ws.send(JSON.stringify({type:'input',seq:1,input:{yaw:0,layout:99,layoutSlot:99,map:99}}));
 await until(()=>clients[0].last('state')?.ack===1);const v=clients[0].last('state').state;
 assert.deepEqual({map:v.map,layout:v.layout,slot:v.layoutSlot},original);
 const health=await(await fetch('http://127.0.0.1:'+app.server.address().port+'/health')).json();assert.equal(health.version,'21.0');
});
