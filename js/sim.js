(() => {
  "use strict";
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const milestones=[
    [.25,"recruit","event","百团大战","招新"],[1.25,"v3_season_plan_submit","event","赛季规划书","规划"],[2.00,"exam","event","规则测评","测评"],
    [3.60,"pr","card","危机公关","公关"],[4.45,"final_exam","event","期末周","期末"],
    [4.92,"departures","event","退队潮","退队"],[5.34,"holiday","event","寒假留校","寒假"],
    [5.50,"midterm_review","event","中期评审","中期"],[6.10,"dean","card","院长答辩","答辩"],[6.70,"v3_full_form_video_crunch","event","完整形态视频","视频"],[6.90,"qualification","match","完整形态","考核"],
    [8.20,"inspect","card","区域检录","检录"],[8.40,"regional","match","区域赛","区域"],
    [9.60,"revival","match","复活赛","复活"],[11.20,"national","match","深圳春茧","春茧"]
  ];
  const tiers=[
    {label:"断粮慢爬",speed:.28,burn:0},{label:"抠门省料",speed:.62,burn:.65},
    {label:"标准立项",speed:1,burn:1},{label:"加急外发",speed:1.35,burn:1.45},
    {label:"钞能力梭哈",speed:1.65,burn:1.85}
  ];
  function tier(r) {
    if(r.poolRemaining<=0) return tiers[0];
    const ratio=r.allocatedTotal/r.baseCost;
    return tiers[ratio<.55?1:ratio<1.15?2:ratio<1.65?3:4];
  }
  const has=(s,id)=>s.lab.facilities.includes(id);
  const inWinter=s=>s.monthFloat>=4.45 && s.monthFloat<5.65;
  const stops=s=>s.labDebuffs.filter(d=>d.untilMonth>s.monthFloat && d.effDelta<=-100);
  const stopWindow=s=>inWinter(s)||stops(s).length>0;
  const limitHeat=s=>84+Math.round(s.dims.vibe*1.5)+(s.originId==="chill"?5:0);
  const refactorTime=s=>Math.max(.20,.55-s.dims.oldeng*.04)*(s.kbLevel>=2?.85:1);
  const facilityPrice=(s,f)=>Math.ceil(f.price*RMEng.budgetDiscount(s)*(s.dims.scale>=6?.9:1)*(s.originId==="startup"?.85:1)*Math.min(1.4,1+(RMStore.priceMultiplier(s.monthFloat)-1)*.45)/10)*10;
  function syncRoutes(s) {
    for(const r of s.routes){
      r.starved=r.mode!=='abandoned' && s.monthFloat>=r.startMonth && r.poolRemaining<=0;
      if(r.mode==='abandoned')continue;
      for(const threshold of [35,85,145]){
        if(r.pts<threshold || r.unlockedMilestones.includes(threshold))continue;
        r.unlockedMilestones.push(threshold);
        RMEvents.log(s,r.name+'通过 '+threshold+' 分节点，下场可以带上这轮测试材料。');
      }
    }
  }
  function effectiveEff(s,g) {
    if(!g.heads || (stopWindow(s) && s.stopMode!=='push')) return 0;
    const deltas=s.labDebuffs.filter(d=>d.untilMonth>s.monthFloat && d.effDelta>-100 && (!d.target||d.target===g.id));
    const base=g.eff+deltas.reduce((n,d)=>n+d.effDelta,0);
    const heat=g.temp>=85?.68:g.temp>=70?.88:1;
    const crowd=RMEvents.people(s)>RMEvents.capacity(s)?.85:1;
    return Math.min(g.heads<=2?45:100,clamp(base,0,100)*heat*crowd*(g.refactorUntilMonth>s.monthFloat?.65:1)*(g.loanUntil>s.monthFloat?.88:1));
  }
  function breakPromises(s){
    for(const d of stops(s)){
      if(d.broken)continue;
      d.broken=true;
      if(d.breach==='exam' || (!d.breach && /刷题/.test(d.label))){
        s.studyUntil=null;
        s.deck.djiDiscountUnlocked=false;s.deck.unlockedCards=s.deck.unlockedCards.filter(id=>id!=='djiDisc');s.examScore=89;
        RMEvents.log(s,'刷题排期中断，规则成绩改为 89 分，教育折扣取消。');
      }else if(d.breach==='invoice' || (!d.breach && /比价|报销/.test(d.label))){
        s.deck.curses.push('invoiceErr');RMEvents.log(s,'补单没赶上财务窗口，留下了一张发票驳回。');
      }else{
        s.dims.school=Math.max(1,s.dims.school-1);RMEvents.log(s,d.label+'期间复工，学院关系 −1。');
      }
    }
  }
  function setStop(s,mode){
    if(!stopWindow(s)||!['rest','push'].includes(mode))return false;
    s.stopMode=mode;if(mode==='push')breakPromises(s);return true;
  }
  function advanceRoute(s,r,dm){
    if(r.mode==='abandoned'||s.engineering.frozen||r.pts>=999)return;
    const time=Math.max(0,s.monthFloat+dm-Math.max(s.monthFloat,r.startMonth,r.holdUntil||0));
    if(!time)return;
    const groups=s.squads.filter(g=>r.squadIds.includes(g.id));
    if(groups.some(g=>!g.heads))return;
    const avg=groups.reduce((n,g)=>n+effectiveEff(s,g),0)/groups.length;
    if(avg<=0)return;
    const span=Math.max(3.5,r.planEndMonth-r.startMonth),fund=tier(r);
    let slot=r.mode==='focus'?1.35:r.mode==='parallel'?.9:.25;
    if(RMEng.souls(s,'chill'))slot=Math.min(slot,1.2)*(stopWindow(s)&&s.stopMode==='push'?.65:1);
    if(r.focus&&s.originId==='grind')slot*=1.22;
    if(s.originId==='startup'&&s.freeCash<1500)slot*=1.18;
    if(s.originId==='geek'){
      if(['vision','supercap','sentry','dart'].includes(r.id))slot*=1.25;
      if(Math.random()<.2)slot*=2.5;
    }
    if(s.captainMode==='hero_carry')slot*=r.focus?1.25:r.mode==='parallel'?.85:1;
    if(s.needsRevival&&r.focus)slot*=1.2;
    slot*=(1+.06*s.dims.oldeng)*[1,1.05,1.10,1.16,1.22][s.kbLevel];
    const bonus=(has(s,'scope')&&['vision','supercap','dart'].includes(r.id))?1.2:
      (has(s,'printer2')&&['infantry','hero','engineer'].includes(r.id))?1.22:1;
    const rate=165/span*slot*avg/65*bonus*(s.lab.sealed?.82:1)*(s.rules.some(rule=>rule.difficultyRoute===r.id)?.87:1);
    const burn=r.baseCost/span*fund.burn*(r.mode==='idle'?.25:1);
    const funded=burn>0?Math.min(time,r.poolRemaining/burn,(999-r.pts)/(rate*fund.speed)):0;
    r.poolRemaining=Math.max(0,r.poolRemaining-burn*funded);
    if(r.poolRemaining<1e-8)r.poolRemaining=0;
    RMEng.add(s,r,rate*(fund.speed*funded+.28*(time-funded)));
    if(r.poolRemaining===0 && !r.starved && funded>0)RMEvents.log(s,r.name+'专项见底，转入断粮慢爬。');
  }
  function simulate(s,dm){
    const window=stopWindow(s),rest=window&&s.stopMode!=='push',push=window&&!rest;
    if(push)breakPromises(s);
    for(const r of s.routes)advanceRoute(s,r,dm);
    const primary=s.routes.find(r=>r.focus);
    const crowd=RMEvents.people(s)>RMEvents.capacity(s)?1.30:1;
    for(const g of s.squads){
      const trait=k=>g.traits.some(t=>t.effectKey===k);
      const normal=primary.squadIds.includes(g.id)?1.6*(has(s,'coffee')?.75:1)*(trait('hot')?1.2:1)*(trait('nightowl')?.8:1):-.8;
      let heat=s.engineering.frozen?-6:rest?-5:push?4.5:normal;
      if(heat>0)heat*=(1-.04*s.dims.vibe)*(RMEng.souls(s,'grind')?1.3:1);
      if(!rest&&g.heads>0&&g.heads<=2)heat+=1.8;
      g.temp=clamp(g.temp+dm*((heat>0?heat*crowd:heat)-(has(s,'coffee')?1:0)),20,100);
      const risk=rest?-24:push?(trait('gpa')?36:28):.55;
      g.gpaRisk=clamp(g.gpaRisk+dm*((risk>0?risk*(1-Math.max(0,s.dims.vibe-2)*.025):risk)-(has(s,'cot')?2:0)),0,100);
      g.eff=clamp(g.eff+dm*((rest?4:push&&s.originId!=='grind'?-7:0)+(has(s,'cot')?.7:0)),10,100);
      if(push && g.gpaRisk>=75 && g.heads && Math.random()<1-Math.exp(-dm*.95*(1-.07*s.dims.vibe))){
        const lost=Math.min(g.heads,Math.random()<.4?2:1);g.heads-=lost;s.ledger.quit+=lost;
        g.gpaRisk=Math.max(0,g.gpaRisk-10);RMEvents.log(s,g.name+'有 '+lost+' 人被辅导员叫回去补考，交还了门禁卡。');
      }
    }
    s.monthFloat=Math.min(12,s.monthFloat+dm);s.dayTotal=Math.floor(s.monthFloat*30+.00001);
    const e=s.engineering;
    if(e.frozen){e.pilotSync=clamp(e.pilotSync+dm*48*(s.needsRevival?1.2:1),0,100);e.reliabilityBonus=Math.min(20,e.reliabilityBonus+dm*20);}
    if(!e.frozen&&s.monthFloat>=8.6&&!e.lastDayCurseTriggered){
      e.lastDayCurseTriggered=true;s.deck.curses.push('lastDayCode');RMEvents.log(s,'截止日前仍在改车，未测版本混进了赛场构建。');
    }
    e.docScore=clamp(e.docScore+dm*(s.captainMode==='pm'?2:-1),0,100);
    if(s.captainMode==='hero_carry')s.heroCarryStreakMonths+=dm;
    for(const month of [3,6])if(s.monthFloat+1e-8>=month&&!s.flags['subsidy'+month]){
      s.flags['subsidy'+month]=true;
      if(s.dims.school>=5&&!(RMEng.souls(s,'startup')&&month<4)){
        const amount=350*(s.dims.school-4);RMEng.grant(s,amount);RMEvents.log(s,'学院双创补贴到账 ¥'+amount+'。');
      }
    }
    RMEvents.completeStudy(s);
    s.labDebuffs=s.labDebuffs.filter(d=>d.untilMonth>s.monthFloat+1e-9);
    if(!stopWindow(s))s.stopMode='rest';
    syncRoutes(s);
  }
  function oldengArrival(s) {
    const o=s.lab.oldeng;
    if(s.lab.sealed||o.blocked) {o.present=false; return;}
    if (!o.present && s.monthFloat>=o.nextVisitMonth) {
      o.visitor=s.alumni[o.visitCount%s.alumni.length];o.present=true; o.visitCount++; o.visitClicks=0;
      RMEvents.log(s,o.visitor.name+' · '+o.visitor.careerTag+'，下班来实验室看车了。');
    }
  }
  function oldengClick(s) {
    const o=s.lab.oldeng;
    if(!o.present||o.blocked||s.lab.sealed||s.scene!=="lab") return null;
    o.visitClicks++; s.ledger.oldengClicks++;
    const pay=[0,0,0,250,150,100+s.dims.oldeng*80][o.visitClicks]||0;
    if(pay){s.freeCash+=pay; s.ledger.totalRaised+=pay; o.totalExtracted+=pay;}
    const line=["","哟，还在熬？我当年也是这个点。","那段祖传代码我写的，注释真的在补了。","晚饭钱我出，别饿着。","行行行，再请你们一轮夜宵。","这回真走了，给我留张检录证。"][o.visitClicks];
    if(o.visitClicks>=5) {o.present=false; o.nextVisitMonth=s.monthFloat+(1.8+Math.random()*.6)*(s.originId==='dynasty'?.7:1);
      const who=o.visitor||s.alumni[0],r=s.routes.find(x=>x.focus);
      if(who.squadId==='mech'){if(Math.random()<.5)s.vouchers.cnc++;else RMEng.add(s,r,12);}
      else if(who.squadId==='hw'){const i=s.deck.curses.findIndex(k=>['gndNoise','scorch6020','slipringRisk'].includes(k));if(i>=0)s.deck.curses.splice(i,1);else s.vouchers.pcb++;}
      else if(['ctrl','cv'].includes(who.squadId)){if(Math.random()<.5)RMEng.add(s,s.routes.find(x=>x.id===(who.squadId==='cv'?'vision':'supercap')),15);else s.engineering.pilotSync=Math.min(100,s.engineering.pilotSync+8);}
      else if(Math.random()<.5)RMEng.grant(s,pay);else{s.vouchers.filament++;s.dims.school=Math.min(10,s.dims.school+1);}
      if(s.dims.oldeng>=5&&Math.random()<.3)s.vouchers.pcb++;
      RMEvents.log(s,who.name+'离开前留了校友礼包。');}
    if(s.ledger.oldengClicks>=15) {o.blocked=true;o.present=false; RMStore.unlock(s,"squeezing_oldeng");RMEvents.log(s,(o.visitor?.name||'阿飞')+'：今年最后一趟，赛场见。');}
    return {pay,line:o.blocked?"房贷真还不上了，今年最后一趟。":line};
  }
  function dispatch(s) {
    for(const [month,id,kind] of milestones) {
      if(s.monthFloat+1e-8<month||s.triggeredMilestones.includes(id)) continue;
      s.triggeredMilestones.push(id);
      if(id==="revival"&&!s.needsRevival) continue;
      if(kind==="event") RMEvents.open(s,id);
      else {
        s.scene=kind; s.paused=true;
        if(kind==="card") s.activeCardEncounter=id;
        else s.activeMatchStage=id;
      }
      return true;
    }
    return false;
  }
  function tick(s,dt=.25) {
    if(s.scene!=="lab"||s.paused||s.pendingEventId||s.ending) return false;
    if(RMStore.checkEnd(s)||dispatch(s)) return true;
    if(s.heroCarryStreakMonths>=2-1e-8){s.heroCarryStreakMonths=0;s.captainMode='pm';RMEvents.open(s,'captain_burnout');return true;}
    const gate=!s.engineering.frozen&&RMEng.decision(s);
    if(gate){RMEvents.open(s,gate.id+'_'+gate.r.id);return true;}
    oldengArrival(s);
    const crisis=s.squads.find(g=>g.heads && g.temp>=limitHeat(s));
    if(crisis) {s.lab.crisisSquad=crisis.id; RMEvents.open(s,"overheat"); return true;}
    const upcoming=milestones.find(([month,id])=>!s.triggeredMilestones.includes(id)&&month>s.monthFloat);
    const breaks=[5.65,...s.labDebuffs.map(d=>d.untilMonth),upcoming?.[0]??12].filter(m=>m>s.monthFloat+1e-9);
    const dm=Math.min(dt*s.speed/135,Math.min(...breaks)-s.monthFloat);
    if(dm>0) simulate(s,dm);
    if(RMStore.checkEnd(s))return true;
    const hot=s.squads.find(g=>g.heads && (g.temp>=limitHeat(s) || (g.temp>=85 && Math.random()<1-Math.exp(-dm*.28))));
    if(hot){s.lab.crisisSquad=hot.id;RMEvents.open(s,'overheat');}
    else if(!dispatch(s)) RMEvents.schedule(s);
    return true;
  }
  function spend(s,cost) {if(s.scene!=="lab"||s.freeCash<cost) return false;s.freeCash-=cost;return true;}
  function topup(s,id) {
    const r=s.routes.find(r=>r.id===id);
    if(!r||r.mode==='abandoned'||!spend(s,500)) return false;
    r.allocatedTotal+=500;r.poolRemaining+=500;r.starved=false;
    RMEvents.log(s,r.name+"追加专项 ¥500。");return true;
  }
  function scheduleRoute(s,id,mode){
    const r=s.routes.find(r=>r.id===id);
    if(s.scene!=='lab'||!r||r.mode==='abandoned'||!['focus','parallel','idle'].includes(mode))return false;
    if(r.mode===mode)return true;
    if(r.focus && mode!=='focus')return false;
    if(mode==='parallel' && s.routes.filter(x=>x.mode==='parallel').length>=2)return false;
    if(mode==='focus'){
      const old=s.routes.find(x=>x.focus);old.mode=r.mode;old.focus=false;
    }
    r.mode=mode;r.focus=mode==='focus';return true;
  }
  const focus=(s,id)=>scheduleRoute(s,id,'focus');
  const salvageValue=r=>Math.round(r.poolRemaining*.6)+300+Math.round(r.pts*3.5);
  function abandon(s,id){
    const r=s.routes.find(r=>r.id===id);
    if(s.scene!=='lab'||!r||r.focus||r.mode==='abandoned'||RMEvents.eventById(s.pendingEventId)?.route===id)return false;
    const refund=salvageValue(r);s.freeCash+=refund;r.mode='abandoned';r.poolRemaining=0;r.starved=false;
    RMEvents.log(s,r.name+'停项拆解，回收 ¥'+refund+'。');return true;
  }
  function lend(s,from,to){
    const source=s.squads.find(g=>g.id===from),dest=s.squads.find(g=>g.id===to);
    if(s.scene!=='lab'||!source||!dest||source===dest||source.heads<4||dest.heads>2)return false;
    source.heads--;dest.heads++;source.loanUntil=dest.loanUntil=s.monthFloat+.3;s.loans=(s.loans||0)+1;
    RMEvents.log(s,source.name+'借调 1 人到'+dest.name+'，两个组磨合 0.3 个月。');return true;
  }
  function buy(s,id) {
    const f=RMData.facilities.find(f=>f.id===id);
    if(!f||has(s,id)||s.lab.sealed||s.lab.facilities.length-s.heirlooms.length>=RMStore.maxFacilities(s.dims.scale)||!spend(s,facilityPrice(s,f)))return false;
    s.lab.facilities.push(id); RMEvents.log(s,f.name+"已到位。"+f.desc+"。");return true;
  }
  function meal(s,id) {
    const g=s.squads.find(g=>g.id===id);
    if(!g||g.temp<=20||!spend(s,RMEng.mealCost(s))) return false;
    g.temp=Math.max(20,g.temp-(s.originId==='chill'?44:22));return true;
  }
  function refactor(s,id,curse) {
    const g=s.squads.find(g=>g.id===id),idx=s.deck.curses.indexOf(curse);
    if(!g||g.refactorUntilMonth>s.monthFloat||idx<0||!spend(s,s.originId==='geek'?0:200)) return false;
    g.refactorUntilMonth=s.monthFloat+refactorTime(s); s.deck.curses.splice(idx,1);s.ledger.cursesClearedInLab++;
    RMEvents.log(s,g.name+"整理走线，清除【"+RMEvents.cardNames[curse]+"】，排期结束后恢复全速。");return true;
  }
  window.RMSim={facilityPrice,setStop,stopWindow,limitHeat,refactorTime,scheduleRoute,salvageValue,abandon,lend,tick,tier,topup,focus,buy,meal,refactor,oldengClick,effectiveEff,syncRoutes,milestones};
})();
