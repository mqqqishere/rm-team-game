/* 一份赛季存档贯穿五幕。所有金额以元计，研发专项池保留小数。 */
(() => {
  'use strict';
  const RUN = 'rm_game_run_v1';
  const META = 'rm_game_meta_v1';
  const routeSpecs = RMData.routes;
  const limitDim = (origin,id) => 10;
  const maxFacilities = scale => scale>=7 ? 5 : scale>=5 ? 4 : scale>=3 ? 3 : 2;
  const priceMultiplier = month => month<3 ? 1 : month<6 ? 1.25 : month<8.5 ? 1.55 : 1.90;
  const slotFor = id => id==='infantry' ? 'focus' : ['hero','vision'].includes(id) ? 'parallel' : 'idle';
  const dimIds = ['budget','scale','oldeng','vibe','school'];
  const starterCards = ['openSrc','benchDemo','pptCake','jlc','quotes','cashAdvance','oath','advisor','performDeal'];
  const squads = [
    ['mech','机械组','大锤',2,'熬夜圣体','nightowl'],
    ['ctrl','电控组','小周',0,'开源大牛','steady'],
    ['hw','硬件组','老焊',3,'焊板必冒烟','hot'],
    ['cv','视觉组','阿坤',1,'绩点红线','gpa'],
    ['ops','运营组','圆圆',4,'化缘之神','fundraiser']
  ];
  const endings = {
    champ:['全国总冠军','深圳春茧的最后一场，你们捧起了奖杯。'],
    top4:['全国四强','你们的队名留在了春茧半决赛的对阵表上。'],
    top8:['全国八强','从实验室里第一张草图，一路打到了全国八强。'],
    top16:['全国十六强','最后一台车开上了深圳春茧的场地。'],
    fail_qual:['完整形态考核落选','完整形态综合评审未通过，战车封存，留给下一届接手。'],
    fail_regional:['止步区域赛','区域赛评分未进复活区，这赛季的出征到此收工。'],
    fail_revival:['止步复活赛','最后的抢修窗口用尽，复活赛未能出线。'],
    bankrupt:['经费破产封车','自由资金见底，队长结清最后一笔账，给战车盖上了防尘布。'],
    all_quit:['全员提桶跑路','实验室只剩三人或更少，这个赛季提前散场。'],
    lab_lost:['实验室被彻底收回','封条后的第二次违约，让战队失去了最后的工位。']
  };
  const starterCar = {id:'iron-pot',name:'铁锅',season:'2026 赛季',routeId:'hero',rankTag:'2026 英雄，区域赛八强',bonusPct:20,costDiscount:1300};
  const freshMeta = () => ({version:1,seasonNumber:2027,soundMuted:false,activeDynasty:null,garage:[{...starterCar}],achievements:{},hallOfFame:[]});
  function read(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }
  function loadMeta() {
    const m = read(META);
    if(m?.version===2)return m;
    const upgraded=RMEng.meta(m?.version===1 && Array.isArray(m.garage) && Array.isArray(m.hallOfFame)?m:freshMeta());
    saveMeta(upgraded);return upgraded;
  }
  function saveMeta(m) { localStorage.setItem(META, JSON.stringify(m)); }
  function loadRun() {
    const s = read(RUN);
    if([1,2].includes(s?.version) && Array.isArray(s.routes)){
      migrateRun(s);
      localStorage.setItem(RUN, JSON.stringify(s));
      const m=loadMeta();
      if(s.ending && !Object.hasOwn(m,'activeDynasty')){
        m.activeDynasty=evolve(s,null);saveMeta(m);
      }
    }
    return s && s.version === 3 && typeof s.runId === 'string' && Array.isArray(s.routes) && ['lab','card','match','report'].includes(s.scene) ? s : null;
  }
  function migrateRun(s,m=loadMeta()){
    if(s.version!==1) return s.version===2?RMEng.upgrade(s,m):s;
    const focusId=s.routes.find(r=>r.focus)?.id || 'infantry';
    for(const spec of routeSpecs){
      let r=s.routes.find(x=>x.id===spec.id);
      if(!r){r={id:spec.id,name:spec.name,squadIds:spec.squads,startMonth:spec.start,planEndMonth:spec.end,pct:0,baseCost:spec.cost,allocatedTotal:0,poolRemaining:0,notches:[],unlockedMilestones:[],starved:true};s.routes.push(r);}
      r.focus=r.id===focusId;r.mode=r.focus?'focus':'idle';
    }
    s.routes.filter(r=>!r.focus).sort((a,b)=>b.pct-a.pct).slice(0,2).forEach(r=>r.mode='parallel');
    s.foundingDims={...s.dims};s.stopMode='rest';s.eventQueue=[];s.wasSealed=s.lab.sealed;
    s.version=2;return RMEng.upgrade(s,m);
  }
  function evolve(s,prior){
    const base={...(s.foundingDims || s.dims)}, next={...base}, code=s.ending.reasonCode;
    const change=(key,n)=>next[key]+=n;
    if(['champ','top4'].includes(code)){change('budget',1);change('school',1);change('oldeng',1);}
    else if(['top8','top16'].includes(code)){change('oldeng',1);if(base.school<6)change('school',1);}
    else if(['fail_regional','fail_revival'].includes(code)){if(code==='fail_revival'||RMEng.souls(s,'dynasty'))change('budget',-1);change('oldeng',1);change('vibe',-1);}
    else {change('budget',-1);change('school',-1);change('scale',-1);}
    const safety=s.ledger.burned6020>=2 || s.wasSealed || s.lab.sealed;
    if(safety)change('school',-1);
    if(RMEng.awards(s).length)change('school',1);
    for(const k of dimIds) next[k]=Math.min(10,Math.max(1,base[k]-1,next[k]));
    while(Object.values(next).reduce((a,b)=>a+b,0)<15){const lowest=dimIds.slice().sort((a,b)=>next[a]-next[b])[0];next[lowest]++;}
    return {teamName:s.teamName,teamColor:s.teamColor,originId:s.originId,dims:next,previousDims:base,
      rebuildsGranted:RMEng.poor(code)?2:1,reallocationsGranted:RMEng.poor(code)?2:1,pendingReliefPack:RMEng.poor(code),canCleanse:code==='champ'||prior?.canCleanse,champClearedDebuff:s.originDebuffCleared,lastOutcomeSummary:s.seasonLabel+' · '+s.ending.rankTitle+(safety?'；安全记录影响下届学校关系。':'。'),seasonsPlayed:(prior?.seasonsPlayed || 0)+1};
  }
  function saveRun(s, replace = false) {
    const prev = loadRun();
    // 返回旧页面或打开第二个窗口时，旧快照无法覆写新进度。
    if (!replace && prev && (prev.runId !== s.runId || prev.revision > (s.revision || 0))) {
      if (typeof window.dispatchEvent === 'function') window.dispatchEvent(new Event('rm-stale-run'));
      return false;
    }
    s.revision = (s.revision || 0) + 1;
    localStorage.setItem(RUN, JSON.stringify(s));
    return true;
  }
  function goto(s) {
    const scene = s && ['setup','lab','card','match','report'].includes(s.scene) ? s.scene : 'index';
    location.replace(scene+'.html');
  }
  function cost(id, car) {
    return Math.max(500,routeSpecs.find(r => r.id === id).cost - (car?.routeId === id ? car.costDiscount : 0));
  }
  function budget(dims, car) { return 4000 + dims.budget * 1400 + (car ? 0 : 1000); }
  function recommended(dims, car) {
    const total = budget(dims, car);
    const spendable=total-Math.max(1300,Math.round(total*.18));
    const weights={infantry:.42,hero:.32,vision:.26};
    return Object.fromEntries(routeSpecs.map(r=>[r.id,Math.floor(spendable*(weights[r.id]||0)/500)*500]));
  }
  function createRun({teamName,teamColor,originId,dims,carId,rules,allocations,...choices}) {
    const meta = loadMeta();
    const origin = RMData.origins.find(o => o.id === originId);
    if(meta.activeDynasty){
      teamName=meta.activeDynasty.teamName;
      const d=meta.activeDynasty,shift=dimIds.map(k=>dims[k]-d.dims[k]);
      if(d.originId!==originId || dimIds.some(k=>!Number.isInteger(dims[k])||dims[k]<1||dims[k]>10)||shift.reduce((a,b)=>a+b,0)>d.rebuildsGranted||shift.reduce((a,b)=>a+Math.max(0,-b),0)>d.reallocationsGranted)throw Error('延续战队须使用上届留下的属性');
    } else if (!origin || dimIds.some((k,i) => !Number.isInteger(dims[k]) || dims[k]<origin.stats[i] || dims[k]>limitDim(originId,k))
        || dimIds.reduce((sum,k,i) => sum + dims[k]-origin.stats[i],0)>2) throw new Error('五维加点超出可用范围');
    choices.cleanse=Boolean(choices.cleanse&&meta.activeDynasty?.canCleanse);
    const car = meta.garage.find(c => c.id === carId) || null;
    const retained=car&&!['sell','parts'].includes(choices.carMode)?car:null;
    const initial = budget(dims,car)+(car&&choices.carMode==='sell'?1400:car&&choices.carMode==='parts'?600:0);
    if (routeSpecs.some(r => !Number.isInteger(allocations[r.id]) || allocations[r.id]<0)) throw new Error('请检查七条路线的专项预算');
    const reliefCash=meta.activeDynasty?.pendingReliefPack&&!['cnc','pcb'].includes(choices.relief)?800:0;
    const cash = initial+reliefCash - routeSpecs.reduce((n,r) => n+allocations[r.id],0);
    if (cash < 0) throw new Error('专项拨款超过了本季总预算');
    const seasonRules = [...new Set(rules.map(r=>r.id))].map(id=>RMData.rules.find(r=>r.id===id));
    if (seasonRules.length!==2 || seasonRules.some(r=>!r)) throw new Error('本季需要两条不同的官方规则');
    const routes = routeSpecs.map((r,i) => ({
      id:r.id,name:r.name,squadIds:r.squads,focus:slotFor(r.id)==='focus',mode:slotFor(r.id),startMonth:r.start,planEndMonth:r.end,
      pct:0,notches:[],baseCost:cost(r.id,retained),
      allocatedTotal:allocations[r.id],poolRemaining:allocations[r.id],starved:r.start===0 && allocations[r.id]===0,unlockedMilestones:[]
    }));
    const s = {
      version:2,foundingDims:{...dims},stopMode:'rest',eventQueue:[],wasSealed:false,runId:globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),
      scene:'lab',teamName:(teamName || '炼钢厂').trim().slice(0,10) || '炼钢厂',teamColor:/^#[0-9a-f]{6}$/i.test(teamColor)?teamColor:'#20C9A6',
      seasonLabel:meta.seasonNumber+' 赛季',originId,dims:{...dims},inheritedCar:car,rules:seasonRules,freeCash:cash,routes,
      monthFloat:0,dayTotal:0,paused:false,speed:1,triggeredMilestones:[],activeCardEncounter:null,activeMatchStage:null,
      squads:squads.map(([id,name,leader,hair,label,effectKey],i) => ({
        id,name,leader,hair,heads:Math.floor((8+dims.scale)/5)+(i<(8+dims.scale)%5?1:0),eff:Math.min(95,56+dims.oldeng+2*dims.vibe+[4,7,-2,3,6][i]+(originId==='grind'?5:0)),
        temp:52+[4,1,10,2,0][i]+(originId==='grind'&&!choices.cleanse&&!meta.activeDynasty?.champClearedDebuff?15:0)-(car?.defectNote && id==='hw'?6:0),
        gpaRisk:Math.max(5,29-dims.vibe*2+(originId==='grind'&&!choices.cleanse&&!meta.activeDynasty?.champClearedDebuff?16:0)+(i===3?10:0)),refactorUntilMonth:0,traits:[{label,good:!['hot','gpa'].includes(effectKey),effectKey}]
      })),
      lab:{baseCapacity:10+dims.scale*2-(originId==='geek'&&!choices.cleanse&&!meta.activeDynasty?.champClearedDebuff?2:0),sealed:false,sealPenaltySeats:9,facilities:[],oldeng:{visitCount:0,nextVisitMonth:.75,totalExtracted:0,blocked:false}},
      deck:{unlockedCards:starterCards.concat(retained?['reuse']:[]),curses:originId==='dynasty'?['kpiBurden','legacy']:[],djiDiscountUnlocked:false,nextBattleModifiers:[]},
      chatLog:[],pendingEventId:null,usedEventIds:[],nextEventMonth:.52,labDebuffs:[],matchHistory:[],bossHistory:[],needsRevival:false,inspectMod:0,
      ending:null,newAchievements:[],earnedAchievements:[],initialSplurge:routes.some(r=>r.allocatedTotal/r.baseCost>=1.65),
      ledger:{burned6020:0,recruited:0,quit:0,totalRaised:initial+reliefCash,spaghettiCount:0,allNighters:0,grinderCount:0,reimburseRejected:0,oldengClicks:0,cursesClearedInLab:0,notableMoments:[]}
    };
    RMEng.launch(s,meta,car,choices);
    const maintenance=s.heirlooms.length*150;if(s.freeCash<maintenance)throw Error('请为继承设备预留校准费用');s.freeCash-=maintenance;
    saveRun(s,true);saveMeta(meta);
    return s;
  }
  function unlock(s,id) {
    if (!RMData.achievements.some(a=>a.id===id) || s.earnedAchievements.includes(id)) return;
    const m=loadMeta(), prior=m.achievements[id];
    if (!prior) s.newAchievements.push(id);
    s.earnedAchievements.push(id);
    if (prior?.lastRunId!==s.runId) {
      m.achievements[id]={unlockedAt:prior?.unlockedAt || new Date().toISOString(),count:(prior?.count || 0)+1,lastRunId:s.runId};
      saveMeta(m);
    }
  }
  function checkAchievements(s) {
    const l=s.ledger, national=s.activeMatchStage==='national' || s.matchHistory.some(m=>m.stage==='national');
    const advanced=s.matchHistory.some(m=>(m.stage==='regional' && m.score>=78) || (m.stage==='revival' && m.passed));
    const dean=s.bossHistory?.find(b=>b.encounterId==='dean' && b.outcome==='major');
    const code=s.ending?.reasonCode;
    const hits = {
      freeze_philosopher:national&&s.engineering.frozen&&s.monthFloat-s.engineering.frozenAt>=.3,
      last_day_victim:s.engineering.lastDayCurseTriggered&&s.matchHistory.some(h=>h.moments.some(m=>m.id==='last_day')),
      rm_award_open_source:!!s.ending&&s.engineering.docScore>=85,hotplug_legend:s.matchHistory.length>0&&!!s.ending&&s.flags.hotplug&&s.flags.repaired,
      voucher_master:l.discountUses>=2,repechage_cinderella:(s.flags.repaired||s.flags.pitStop)&&s.matchHistory.some(m=>m.stage==='revival'&&m.passed)&&['top4','champ'].includes(code),
      kairo_monster:s.routes.some(r=>r.pts>=200),phoenix_dynasty:s.flags.rebuilt&&national,
      relief:(s.loans||0)>0,rush_order:!!s.rushPurchase,salvager:s.routes.some(r=>r.mode==='abandoned') && s.matchHistory.some(m=>m.stage==='qualification'&&m.passed),core_three:s.routes.filter(r=>r.mode==='abandoned').length>=3 && national,
      first_cocoon:national || advanced,national_champ:code==='champ',revival_miracle:s.matchHistory.some(m=>m.stage==='revival' && m.passed),
      seal_survivor:s.lab.sealed && (advanced || national),'6020_grave':l.burned6020>=2,noodle_chef:l.spaghettiCount>=7,
      tape_engineer:dean?.curseCount>=4,squeezing_oldeng:l.oldengClicks>=15,rule_96:s.deck.djiDiscountUnlocked,
      grinder_hero:l.grinderCount>=2,no_curse_clean:dean?.curseCount===0,bankrupt_end:code==='bankrupt',
      all_quit_end:code==='all_quit',fail_qual_end:code==='fail_qual',one_round_tour:code==='fail_regional',penny_pincher:s.initialSplurge && s.ending?.mode==='good'
    };
    for(const [id,yes] of Object.entries(hits)) if(yes) unlock(s,id);
  }
  function finish(s, reasonCode, score) {
    const result=endings[reasonCode];
    if (!result) throw new Error('未知赛季结局');
    if (!s.ending) {
      s.ending={mode:['champ','top4','top8','top16'].includes(reasonCode)?'good':'bad',reasonCode,rankTitle:result[0],rankSub:result[1],finalScore:score ?? s.matchHistory.at(-1)?.score ?? 0};
    }
    s.scene='report'; s.paused=true; s.pendingEventId=null; s.activeCardEncounter=null; s.activeMatchStage=null;
    if (!saveRun(s)) return;
    checkAchievements(s);
    const m=loadMeta();
    if (!m.hallOfFame.some(h=>h.runId===s.runId)) {
      RMEng.settle(s,m);m.activeDynasty=evolve(s,m.activeDynasty);
      m.hallOfFame.unshift({runId:s.runId,season:s.seasonLabel,teamName:s.teamName,teamColor:s.teamColor,originName:RMData.origins.find(o=>o.id===s.originId)?.name||'',...s.ending});
      m.seasonNumber=Math.max(m.seasonNumber,parseInt(s.seasonLabel,10)+1);
      saveMeta(m);
    }
    saveRun(s);
  }
  function checkEnd(s) {
    if (s.ending) return true;
    const code = s.freeCash < 0 ? 'bankrupt' : s.squads.reduce((n,g)=>n+g.heads,0)<=3 ? 'all_quit' : null;
    if(code) finish(s,code);
    return Boolean(code);
  }
  function previewCar(s) {
    if (!s.ending) return null;
    const best=s.routes.filter(r=>r.mode!=='abandoned').reduce((a,b)=>a.pts>=b.pts?a:b);
    const complete=s.matchHistory.some(m=>m.stage==='qualification' && m.passed) || s.ending.mode==='good';
    const name=({infantry:'舵轮先锋',hero:'铁锅',vision:'巡夜',supercap:'雷鸣',engineer:'拾光',sentry:'守夜',dart:'逐星'})[best.id];
    return {id:'retired-'+s.runId,name:name+' Mk.'+((s.inheritedCar?.routeId===best.id?s.inheritedCar.generation:0)+1),generation:(s.inheritedCar?.routeId===best.id?s.inheritedCar.generation:0)+1,inheritPts:Math.round(RMEng.clamp(best.pts*.4,35,95)),carriesLegacyDebt:s.deck.curses.includes("noDocLegacy"),techGenes:RMEng.genes.filter(k=>s.flags[k]).slice(0,2),docScore:s.engineering.docScore,season:s.seasonLabel,routeId:best.id,rankTag:best.name+'，'+s.ending.rankTitle,
      bonusPct:complete?20+Math.round(best.pct/10):5,costDiscount:complete?1200+Math.round(best.pct/10)*60:300,
      ...(complete?{}:{defectNote:'留下烧板笔记，下届硬件组初始温度降低 6°C。'})};
  }
  function retire(s) {
    const m=loadMeta(),car=previewCar(s);
    if(!car) return null;
    if (!s.retiredCarId && !m.garage.some(c=>c.id===car.id)) {
      m.garage=[car,...m.garage].slice(0,6); saveMeta(m);
    }
    s.retiredCarId=car.id; saveRun(s); return car;
  }
  window.RMStore={migrateRun,limitDim,priceMultiplier,maxFacilities,evolve,loadRun,saveRun,loadMeta,saveMeta,createRun,finish,checkEnd,checkAchievements,unlock,retire,previewCar,goto,budget,recommended,cost,routeSpecs,dimIds};
  if(typeof window.addEventListener==='function') {
    window.addEventListener('rm-stale-run',()=>location.reload(),{once:true});
    window.addEventListener('pageshow',event=>{ if(event.persisted) location.reload(); });
  }
})();
