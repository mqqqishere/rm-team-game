/* Shared V3 season rules. Scores are kept as fractions internally so simulation speed cannot change the totals. */
(() => {
  'use strict';
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const bodies=['infantry','hero','engineer','sentry'];
  const pools=['mechPts','ctrlPts','hwPts','cvPts'];
  const names=['机械力','电控力','硬件力','算法力'];
  const split={infantry:[.5,.35,.15,0],hero:[.5,.3,.2,0],engineer:[.55,.3,.15,0],sentry:[.15,.25,.15,.45],vision:[0,.1,.1,.8],supercap:[0,.25,.75,0],dart:[.4,.15,.15,.3]};
  const levels=[0,30,70,130,200],labels=['方案草图','一代能动','二代赛用','强队精调','春茧怪兽'];
  const curses={unverifiedCnc:'未验证的加工件',gndNoise:'电源干扰',slipringRisk:'滑环隐患',handEyeErr:'标定漂移',lastDayCode:'最后一天改代码',noDocLegacy:'祖传代码无文档'};
  const genes=['double_brush_ok','gnd_isolated','uart_dma_ok','ekf_calibrated','fps120_ok','can_terminated_ok','low_exposure_ok'];
  const elder={id:'afei',name:'阿飞',squadId:'ops',careerTag:'往届运营',gradSeason:'2026'};
  const fixed=['scope','printer2','blanket'];
  const souls=(s,id)=>s.originId===id&&!s.originDebuffCleared;
  const grade=p=>levels.filter(x=>p>=x).length-1;
  const progress=p=>{const i=grade(p);return i===4?1:(p-levels[i])/(levels[i+1]-levels[i]);};
  function add(s,r,n){
    if(!r||r.mode==='abandoned'||!Number.isFinite(n)||s.engineering.frozen)return;
    const old=r.pts;r.pts=clamp(old+n,0,999);r.pct=Math.min(100,r.pts/1.4);
    const delta=r.pts-old;r.recentDelta=Math.floor(r.pts)-Math.floor(old);
    pools.forEach((key,i)=>s.teamStats[key]=Math.max(0,s.teamStats[key]+delta*split[r.id][i]));
  }
  function meta(m){
    if(m.version===2)return m;
    m.version=2;m.knowledgeBase={level:0,xp:0};m.alumni=[{...elder}];m.labHeirlooms=[];
    for(const c of m.garage)Object.assign(c,{inheritPts:Math.round((c.bonusPct||20)*1.6),generation:1,techGenes:[],docScore:55});
    if(m.activeDynasty)Object.assign(m.activeDynasty,{rebuildsGranted:1,reallocationsGranted:1});
    return m;
  }
  function upgrade(s,m){
    if(s.version===3)return s;
    s.version=3;s.kbLevel=Math.min(4,(m?.knowledgeBase?.level||0)+(s.originId==='dynasty'?1:0));
    s.teamStats=Object.fromEntries(pools.map(k=>[k,0]));
    s.engineering={docScore:Math.min(75,10+s.dims.oldeng*7+(s.kbLevel>=1?10:0)),pilotSync:35,frozen:false,reliabilityBonus:0,lastDayCurseTriggered:false};
    s.vouchers={cnc:0,pcb:0,filament:0};s.captainMode='pm';s.captainModeCooldownUntil=0;s.heroCarryStreakMonths=0;
    s.originDebuffCleared=false;s.flags={};s.alumni=m?.alumni?.slice()||[{...elder}];s.heirlooms=[];
    for(const r of s.routes){
      const pts=Math.round((r.pct||0)*1.4);Object.assign(r,{pts:0,gen:1,verifiedCad:false,unverifiedCnc:false,milestoneV1Asked:false,milestoneV2Asked:false,recentDelta:0});
      if(r.mode==='abandoned'){r.pts=pts;}else add(s,r,pts);
      r.unlockedMilestones=[35,85,145].filter(t=>r.pts>=t);
    }
    if(s.inheritedCar&&!s.inheritedCar.generation)s.inheritedCar={...(m?.garage.find(c=>c.id===s.inheritedCar.id)||s.inheritedCar),generation:m?.garage.find(c=>c.id===s.inheritedCar.id)?.generation||1};
    s.rules=(s.rules||[]).map(r=>RMData.rules.find(rule=>rule.id===r.id)||r);
    return s;
  }
  function grant(s,n){s.freeCash+=n;s.ledger.totalRaised+=n;}
  function launch(s,m,car,choices){
    upgrade(s,m);s.originDebuffCleared=!!(m.activeDynasty?.champClearedDebuff||(m.activeDynasty?.canCleanse&&choices.cleanse));
    s.flags.rebuilt=!!m.activeDynasty?.pendingReliefPack;
    if(s.flags.rebuilt){if(['cnc','pcb'].includes(choices.relief))s.vouchers[choices.relief]++;}
    if(s.originId==='dynasty'){
      s.vouchers.cnc++;s.vouchers.pcb++;s.deck.curses=s.originDebuffCleared?[]:['kpiBurden','noDocLegacy'];
    }
    if(s.kbLevel>=3){s.flags.can_terminated_ok=true;s.flags.uart_dma_ok=true;}
    if(s.kbLevel===4)s.dims.school=Math.min(10,s.dims.school+1);
    if(car){
      const r=s.routes.find(r=>r.id===car.routeId);
      if(choices.carMode==='sell'||choices.carMode==='parts'){
        m.garage=m.garage.filter(c=>c.id!==car.id);s.inheritedCar=null;
        if(choices.carMode==='parts'){
          const gene=car.techGenes?.includes(choices.gene)?choices.gene:car.techGenes?.[0];
          if(gene)s.flags[gene]=true;s.vouchers[choices.voucher==='pcb'?'pcb':'cnc']++;
        }
      }else{
        const points=(car.inheritPts??32)*(car.docScore<45?.5:1);
        add(s,r,points-r.pts);s.engineering.pilotSync+=Math.min(65,6*car.generation);
        for(const gene of car.techGenes||[])s.flags[gene]=true;
        if((car.docScore<45||car.carriesLegacyDebt)&&!s.deck.curses.includes('noDocLegacy'))s.deck.curses.push('noDocLegacy');
      }
    }
    s.heirlooms=[...m.labHeirlooms];s.lab.facilities.push(...s.heirlooms);
  }
  const poor=code=>['fail_qual','bankrupt','all_quit','lab_lost','fail_regional'].includes(code);
  function awards(s){
    const e=s.engineering;
    return [s.routes.some(r=>r.gen===2)&&Object.keys(s.flags).some(k=>genes.includes(k))?'技术创新奖':'',e.docScore>=75?'组织管理奖':'',e.docScore>=85?'最佳开源贡献奖':''].filter(Boolean);
  }
  function settle(s,m){
    const kb=m.knowledgeBase,doc=s.engineering.docScore;
    if(doc<30||s.ending.reasonCode==='all_quit'){kb.level=Math.max(0,kb.level-1);kb.xp=0;}
    else {kb.xp+=doc>=85?75:doc>=60?40:0;if(kb.xp>=100){kb.level=Math.min(4,kb.level+1);kb.xp%=100;}}
    if(s.monthFloat>=8){const best=s.squads.slice().sort((a,b)=>b.eff-a.eff).find(g=>!m.alumni.some(a=>a.name===g.leader));
      if(best)m.alumni=[...m.alumni,{id:best.id,name:best.leader,squadId:best.id,careerTag:({mech:'底盘结构',ctrl:'工业控制',hw:'电源硬件',cv:'智驾感知',ops:'项目运营'})[best.id],gradSeason:s.seasonLabel}].slice(-6);}
    if(s.ending.reasonCode==='lab_lost')m.labHeirlooms=[];
    s.awards=awards(s);
  }
  function keep(s,ids){
    const max=['champ','top4'].includes(s.ending?.reasonCode)?2:1;
    if(!s.ending||s.ending.reasonCode==='lab_lost'||s.assetsFiled||s.runId!==RMStore.loadRun()?.runId)return false;
    const items=[...new Set(ids)].filter(k=>fixed.includes(k)&&s.lab.facilities.includes(k));
    if(items.length>max)return false;
    const m=RMStore.loadMeta();m.labHeirlooms=items;s.assetsFiled=true;RMStore.saveMeta(m);RMStore.saveRun(s);return true;
  }
  const budgetDiscount=s=>1-Math.min(.18,.02*s.dims.budget);
  const mealCost=s=>Math.max(150,400-s.dims.vibe*25);
  function voucher(s,kinds){return kinds.find(k=>s.vouchers[k]>0);}
  function useVoucher(s,k){s.vouchers[k]--;if(RMStore.priceMultiplier(s.monthFloat)>1)s.ledger.discountUses=(s.ledger.discountUses||0)+1;}
  function decision(s){
    for(const r of s.routes.filter(r=>r.mode!=='abandoned')){
      if(bodies.includes(r.id)&&r.pts>=40&&!r.milestoneV1Asked)return {id:'cad',r};
      if(r.pts>=110&&!r.milestoneV2Asked)return {id:'generation',r};
    }
  }
  function choose(s,r,kind,first){
    if(r.mode==='abandoned'||s.engineering.frozen)return false;
    if(kind==='cad'&&!r.milestoneV1Asked&&r.pts>=40){
      r.milestoneV1Asked=true;
      if(first){r.verifiedCad=true;s.engineering.docScore=clamp(s.engineering.docScore+6,0,100);
        r.holdUntil=s.monthFloat+(s.kbLevel>=2&&!s.flags.freeReview?0:.25);s.flags.freeReview=true;}
      else{add(s,r,16);r.unverifiedCnc=true;s.deck.curses.push('unverifiedCnc');s.eventQueue.push({id:'v3_balance_rigidity',at:s.monthFloat+.8+Math.random()*.7,route:r.id});}
    }else if(kind==='generation'&&!r.milestoneV2Asked&&r.pts>=110){
      if(first){const k=voucher(s,['cnc','pcb']),fee=k?0:Math.round(900*RMStore.priceMultiplier(s.monthFloat)*budgetDiscount(s));
        if(s.freeCash<fee)return false;s.freeCash-=fee;if(k)useVoucher(s,k);r.gen=2;}
      r.milestoneV2Asked=true;
    }else return false;
    if(souls(s,'geek')&&Math.random()<.25)r.holdUntil=Math.max(r.holdUntil||0,s.monthFloat)+.25;
    return true;
  }
  function toggleFreeze(s){if(s.monthFloat<8||s.pendingEventId)return false;const e=s.engineering;e.frozen=!e.frozen;if(e.frozen)e.frozenAt=s.monthFloat;return true;}
  function toggleCaptain(s){if(s.monthFloat<s.captainModeCooldownUntil)return false;s.captainMode=s.captainMode==='pm'?'hero_carry':'pm';s.heroCarryStreakMonths=0;s.captainModeCooldownUntil=s.monthFloat+.5;return true;}
  window.RMEng={clamp,bodies,pools,names,grade,labels,progress,add,meta,upgrade,launch,poor,settle,awards,keep,fixed,genes,curses,budgetDiscount,mealCost,voucher,useVoucher,decision,choose,toggleFreeze,toggleCaptain,souls,grant};
})();
