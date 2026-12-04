/* Run V3 acceptance cases against the production game engines, with isolated storage. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),storage=new Map();
const game={console,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{getElementById:()=>({addEventListener(){}}),querySelectorAll:()=>[]}};
game.window=game;
vm.createContext(game);
for(const file of ['data','engineering','store','event_engine','sim','card_synthesizer','card_engine','match_engine','pages/archive']){
  vm.runInContext(fs.readFileSync(path.join(root,'js',file+'.js'),'utf8'),game,{filename:file});
}
const {RMData:D,RMEng:G,RMStore:S,RMEvents:E,RMSim:T,RMCard:C,RMMatch:M,RMArchive:A}=game;
function fresh(id='grind',opts={},metaChange){
  storage.clear();
  const m=S.loadMeta();if(metaChange){metaChange(m);S.saveMeta(m);}
  const origin=D.origins.find(o=>o.id===id),dims=Object.fromEntries(S.dimIds.map((k,i)=>[k,origin.stats[i]]));
  return S.createRun({teamName:'研发组',teamColor:'#20C9A6',originId:id,dims,rules:D.rules.slice(0,2),allocations:S.recommended(dims,m.garage[0]),...opts});
}
function quiet(s){
  s.triggeredMilestones=T.milestones.map(m=>m[1]);s.nextEventMonth=100;
  for(const r of s.routes){r.milestoneV1Asked=true;r.milestoneV2Asked=true;}
}
function runEvent(s,id,index){assert.ok(E.open(s,id),id);assert.ok(E.resolve(s,index),id);}
const route=(s,id)=>s.routes.find(r=>r.id===id);
const clone=o=>JSON.parse(JSON.stringify(o));
{
  const s=fresh(),m=S.loadMeta();
  for(const ver of [1,2]){
    const old=clone(s);old.version=ver;old.routes[0].pct=63;
    if(ver===1)old.routes=old.routes.filter(r=>['infantry','hero','vision','supercap'].includes(r.id));
    const backup={version:ver,format:'rm-team-season',meta:{...clone(m),version:1},run:clone(old)};
    assert.equal(A.validate(backup),true);assert.equal(backup.run.version,3);assert.equal(backup.meta.version,2);
    storage.set('rm_game_run_v1',JSON.stringify(old));
    const migrated=S.loadRun();assert.equal(migrated.routes.length,7);assert.equal(migrated.routes[0].pts,88);
    assert.deepEqual(clone(S.loadRun().teamStats),clone(migrated.teamStats));
  }
  const bad={format:'rm-team-season',version:3,meta:m,run:clone(s)};bad.run.vouchers.cnc=-2;assert.equal(A.validate(bad),false);
}
console.log('✓ V1/V2 local saves and backups migrate once; invalid balances are rejected');
{
  const totals=[];
  for(let scale=1;scale<=8;scale++){
    const dims={budget:4,scale,oldeng:4,vibe:4,school:6};
    const s=fresh('grind',{dims},m=>{m.activeDynasty={teamName:'研发组',originId:'grind',dims:{...dims},rebuildsGranted:1,reallocationsGranted:1};});
    totals.push(E.people(s));assert.equal(S.maxFacilities(scale),[2,2,3,3,4,4,5,5][scale-1]);
    quiet(s);s.monthFloat=2.999;const before=s.freeCash;T.tick(s,1);assert.equal(s.freeCash,before+700);
    s.monthFloat=5.999;T.tick(s,1);assert.equal(s.freeCash,before+1400);
  }
  assert.deepEqual(totals,[9,10,11,12,13,14,15,16]);
  const s=fresh('startup');S.finish(s,'bankrupt');const meta=S.loadMeta(),d=meta.activeDynasty;
  assert.equal(d.rebuildsGranted,2);assert.ok(Object.values(d.dims).reduce((a,b)=>a+b,0)>=15);
  const dims={...d.dims};dims.vibe--;dims.oldeng+=2;dims.scale++;
  const next=S.createRun({originId:d.originId,dims,rules:D.rules.slice(0,2),allocations:Object.fromEntries(D.routes.map(r=>[r.id,0])),relief:'pcb'});
  assert.equal(next.vouchers.pcb,1);assert.equal(next.flags.rebuilt,true);
}
console.log('✓ Every scale point adds one member; subsidy windows, dynasty relief and reallocation');
{
  function car(m){Object.assign(m.garage[0],{techGenes:['gnd_isolated','uart_dma_ok'],inheritPts:80,generation:2,docScore:35});m.knowledgeBase.level=2;m.labHeirlooms=['scope'];m.alumni.push({name:'老焊',squadId:'hw',careerTag:'电源硬件'});}
  const keep=fresh('geek',{carId:'iron-pot'},car);
  assert.equal(route(keep,'hero').pts,40);assert.equal(keep.engineering.pilotSync,47);assert.ok(keep.deck.curses.includes('noDocLegacy'));
  assert.ok(G.choose(keep,route(keep,'hero'),'cad',true));assert.ok(keep.flags.freeReview);
  const parts=fresh('startup',{carId:'iron-pot',carMode:'parts',gene:'uart_dma_ok',voucher:'pcb'},car);
  assert.ok(parts.flags.uart_dma_ok);assert.ok(!parts.flags.gnd_isolated);assert.equal(parts.vouchers.pcb,1);assert.equal(parts.inheritedCar,null);assert.equal(S.loadMeta().garage.length,0);
  parts.freeCash=30000;assert.ok(T.buy(parts,'coffee'));assert.ok(T.buy(parts,'cot'));assert.equal(parts.lab.facilities.length,3);
  quiet(parts);parts.monthFloat=2;parts.lab.oldeng.visitCount=1;T.tick(parts);
  assert.equal(parts.lab.oldeng.visitor.name,'老焊');for(let i=0;i<5;i++)T.oldengClick(parts);assert.equal(parts.vouchers.pcb,2);
  const s=fresh('dynasty');s.monthFloat=9;const r=route(s,'infantry');G.add(s,r,115);const before=s.freeCash;
  assert.ok(G.choose(s,r,'cad',false));assert.equal(r.pts,131);assert.ok(s.eventQueue.some(q=>q.route==='infantry'));
  assert.ok(G.choose(s,r,'generation',true));assert.equal(r.gen,2);assert.equal(s.vouchers.cnc,0);assert.equal(s.freeCash,before);
  s.monthFloat+=2;E.schedule(s);assert.equal(s.pendingEventId,'v3_balance_rigidity');E.resolve(s,0);assert.equal(r.unverifiedCnc,false);
  s.vouchers.pcb=1;const c=E.eventById('v3_supercap_gnd_explode').choices[0];assert.equal(E.netCost(s,c),-81);const cash=s.freeCash;
  runEvent(s,'v3_supercap_gnd_explode',0);assert.equal(s.freeCash,cash-81);assert.ok(s.flags.gnd_isolated);
  s.deck.curses.push('gndNoise');const f=fresh('geek');f.deck.curses.push('gndNoise');f.freeCash=0;assert.ok(T.refactor(f,'hw','gndNoise'));
}
console.log('✓ Car genes or disassembly, knowledge base, heirloom slots, alumni gifts, scheduled repairs and inflation vouchers');
{
  const s=fresh();quiet(s);assert.ok(G.toggleCaptain(s));
  s.heroCarryStreakMonths=2;T.tick(s);assert.equal(s.pendingEventId,'captain_burnout');E.resolve(s,0);
  s.monthFloat=8;assert.ok(G.toggleFreeze(s));const snapshot=clone(s.routes.map(r=>[r.pts,r.poolRemaining]));
  for(let i=0;i<150;i++)T.tick(s,1);assert.deepEqual(clone(s.routes.map(r=>[r.pts,r.poolRemaining])),snapshot);assert.ok(s.engineering.pilotSync>=80);assert.equal(s.engineering.reliabilityBonus,20);
  assert.ok(M.evaluate(s,'regional').moments.some(m=>m.id==='pilot_show'));
  G.toggleFreeze(s);T.tick(s);assert.ok(s.deck.curses.includes('lastDayCode'));assert.ok(M.evaluate(s,'national').moments.some(m=>m.id==='last_day'));
  const s1=fresh();s1.runId='balance';G.add(s1,route(s1,'infantry'),190);G.add(s1,route(s1,'vision'),10);G.add(s1,route(s1,'supercap'),10);
  assert.ok(M.evaluate(s1,'qualification').score<=47);
  const s2=fresh();s2.runId='balance';for(const [id,pts] of [['infantry',135],['vision',110],['supercap',100]])G.add(s2,route(s2,id),pts);
  const lone=M.evaluate(s1,'national').score,balanced=M.evaluate(s2,'national').score;
  assert.ok(balanced>=lone+5,[lone,balanced]);assert.equal(M.evaluate(s2,'national').score,balanced);
  G.add(s2,route(s2,'infantry'),95);assert.equal(route(s2,'infantry').pts,230);assert.equal(G.grade(230),4);
  console.log('✓ Freeze, pilot training, last-day incident and captain burnout; synergy comparison '+lone+' / '+balanced);
}
{
  const s=fresh('dynasty');s.scene='match';s.activeMatchStage='revival';s.needsRevival=true;
  for(const r of s.routes)G.add(s,r,r.id==='supercap'?38:240);
  s.engineering.docScore=90;s.engineering.pilotSync=94;assert.equal(M.enter(s),null);
  assert.ok(M.prepare(s,'repair'));const after=s.vouchers.cnc;assert.equal(M.prepare(s,'repair'),false);assert.equal(s.vouchers.cnc,after);
  for(let i=0;i<4;i++)assert.ok(M.prepare(s,'light'));assert.ok(M.prepare(s,'service'));
  const copy=S.loadRun(),result=M.enter(copy);assert.equal(result.stage,'revival');assert.ok(result.passed);assert.ok(M.accept(copy));
  assert.equal(copy.needsRevival,false);assert.ok(copy.matchHistory.some(h=>h.stage==='revival'));copy.lab.facilities.push('scope','blanket');S.finish(copy,'top4');assert.ok(copy.awards.includes('最佳开源贡献奖'));
  assert.ok(G.keep(copy,['scope','blanket']));assert.equal(S.loadMeta().labHeirlooms.length,2);
}
{
  const s=fresh();s.scene='card';s.activeCardEncounter='dean';const b=C.start(s);
  b.energy=5;b.hand=[{id:'openSrc',key:1,face:{...C.cards.openSrc,routeId:'vision'}},{id:'handEyeErr',key:2},{id:'lastDayCode',key:3},{id:'noDocLegacy',key:4}];
  const p=C.inspectCard(s,0);assert.equal(p.cost,2);assert.equal(p.gain,-3);assert.equal(p.shield,3);assert.equal(C.play(s,2),false);
  assert.ok(C.play(s,3));assert.equal(C.inspectCard(s,0).shield,6);
  const ids=D.events.filter(x=>x.id.startsWith('v3_')).map(x=>x.id);assert.equal(ids.length,24);assert.equal(new Set(ids).size,24);
}
console.log('✓ Four preflight lights and unrepeated payments, BO3, revival, awards, asset filing and card debt');
