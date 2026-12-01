(() => {
  "use strict";
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const eventById = id => RMData.events.find(event => event.id === id);
  const group = (s, id) => s.squads.filter(g => id === "all" || g.id === id);
  const routeFor = (s, id) => s.routes.find(r => id === "starved" ? r.starved && r.mode!=="abandoned" : r.id === id && r.mode!=="abandoned");
  const has = (s, id) => s.lab.facilities.includes(id);
  const people = s => s.squads.reduce((sum, g) => sum + g.heads, 0);
  const capacity = s => Math.max(1, s.lab.baseCapacity - (s.lab.sealed ? s.lab.sealPenaltySeats : 0));
  const cardNames = { glue:"热熔胶接线", debt:"垫付欠账", legacy:"祖传代码没注释", scorch6020:"6020 焦糊余味", invoiceErr:"发票类目驳回", overLimit:"超电超限 / 尺寸超标", kpiBurden:"KPI 反噬" };
  const ledgerNames = {allNighters:"通宵",grinderCount:"角磨机",spaghettiCount:"炒面",burned6020:"烧毁 6020",reimburseRejected:"报销驳回"};
  const signed = n => n > 0 ? "+" + n : String(n).replace("-","−");
  function rollcallLoss(s) {
    const risk=s.squads.reduce((sum,g)=>sum+g.gpaRisk,0)/s.squads.length;
    const total=people(s),crowded=total>capacity(s)*1.2;
    if(risk>=48 && crowded) return Math.max(0,total-3);
    return Math.min(total,Math.round(total*(.14+risk/200-s.dims.vibe*.012+(crowded?.12:0))));
  }
  function log(s, text, who = "system", pic = "") {
    s.chatLog.push({ month:s.monthFloat, who, text, pic });
    if (s.chatLog.length > 280) s.chatLog.shift();
  }
  const marketExpense=e=>e.op==='cash' && e.amount<0 && ['order','motor','part','board','print'].includes(e.kind);
  const netCost=(s,choice)=>choice.effects.reduce((n,e)=>n+(e.op==='cash'?amountFor(s,e):0),0);
  function amountFor(s,e) {
    let n=e.amount;
    if (marketExpense(e)) {
      n*=RMStore.priceMultiplier(s.monthFloat);
      if (["motor","part"].includes(e.kind) && s.deck.djiDiscountUnlocked) n *= .7;
      if (["motor","board"].includes(e.kind) && has(s,"blanket")) n *= .5;
      if (e.kind==="print" && has(s,"printer2")) n *= .5;
      return -Math.ceil(-n/10)*10;
    }
    if(e.op==='cash' && e.kind==='rejection') return -Math.ceil(-n*(1-.05*s.dims.school)/10)*10;
    if (e.kind==="night" && has(s,"cot")) n *= .5;
    return Math.round(n);
  }
  function quote(s,e) {
    const n=amountFor(s,e), target=e.target==="all"?"全组":(group(s,e.target)[0]?.name || routeFor(s,e.target)?.name || "");
    switch(e.op) {
      case "pushWork": return "本周强行留校开工";
      case "cash": return (n<0?"−":"+")+"¥"+Math.abs(n).toLocaleString("zh-CN");
      case "curse": return "诅咒 · "+cardNames[e.id];
      case "temp": return target+"温度 "+signed(n)+"°";
      case "eff": return target+"效率 "+signed(n);
      case "risk": return target+"挂科风险 "+signed(n);
      case "ledger": return ledgerNames[e.target]+" "+signed(n);
      case "school": return "学校关系 "+signed(n);
      case "progress": return routeFor(s,e.target) ? target+" "+signed(n)+"%" : "该路线已停项，进度不变";
      case "recruit": return "招收 "+n+" 人，按工位轮训";
      case "quit": return "退队 "+n+" 人";
      case "attrition": return "按挂科风险、拥挤程度结算退队";
      case "rollcall": return "按本周签到，只余 "+(people(s)-rollcallLoss(s))+" 人"+(people(s)-rollcallLoss(s)<=3?" · 赛季结束":"");
      case "exam": return e.guaranteed?"保证 96 分 · 官方物资七折":"按经验、效率和学校关系判分";
      case "slow": return e.label+" "+Number((e.months*4).toFixed(1))+" 周";
      case "salvage": return "老车备件本季用尽";
      case "seal": return has(s,"blanket")&&!s.lab.blanketUsed?"消耗一次安全整改豁免":s.lab.sealed?"再次违规 · 实验室收回":"B 区贴封条 · 工位 −9";
      case "modifier": return e.id==="audit_strict"?"财务将审查旧账":"校办将追问演示";
      case "coolCrisis": return "当事组退回 78°C";
    }
    return "";
  }
  function moveHeads(s, count) {
    // Distribution also works after a team runs out of members.
    for (let i=0; i<Math.abs(count); i++) {
      const sorted=s.squads.slice().sort((a,b)=>count>0?a.heads-b.heads:b.heads-a.heads);
      if (count < 0 && sorted[0].heads===0) break;
      sorted[0].heads += Math.sign(count);
    }
  }
  function apply(s,e) {
    const n=amountFor(s,e);
    switch(e.op) {
      case "pushWork": RMSim.setStop(s,'push');break;
      case "cash":
        if(marketExpense(e)&&RMStore.priceMultiplier(s.monthFloat)===1.9)s.rushPurchase=true;
        s.freeCash += n; if (n>0) s.ledger.totalRaised+=n; break;
      case "progress": {
        const r=routeFor(s,e.target);
        if (r) { if(n<0) r.notches.push(r.pct); r.pct=clamp(r.pct+n,0,100); }
        break;
      }
      case "temp": case "eff": case "risk": {
        const key=e.op==="risk"?"gpaRisk":e.op;
        group(s,e.target).forEach(g=>g[key]=clamp(g[key]+n,key==="eff"?10:key==="temp"?20:0,100));
        break;
      }
      case "curse": s.deck.curses.push(e.id); break;
      case "ledger":
        s.ledger[e.target]+=n;
        if(e.target==='allNighters' && s.dims.vibe<=3)s.squads.forEach(g=>g.eff=Math.max(10,g.eff-2*n));
        break;
      case "school": s.dims.school=clamp(s.dims.school+n,1,10); break;
      case "modifier": if(!s.deck.nextBattleModifiers.includes(e.id)) s.deck.nextBattleModifiers.push(e.id); break;
      case "slow": s.labDebuffs.push({id:e.label,label:e.label,effDelta:e.amount,breach:e.breach,untilMonth:s.monthFloat+e.months}); break;
      case "salvage": s.lab.legacySalvaged=true; break;
      case "recruit": {
        // Each bench supports two trainees in shifts. Log admissions and departures independently.
        const available=Math.max(0,capacity(s)*2-people(s)), left=Math.max(0,n-available);
        moveHeads(s,n-left); s.ledger.recruited+=n; s.ledger.quit+=left;
        if (left) log(s,"工位轮班已满，"+left+" 名新生转入其他社团。");
        break;
      }
      case "attrition": case "rollcall": case "quit": {
        const risk=s.squads.reduce((sum,g)=>sum+g.gpaRisk,0)/s.squads.length;
        const exits=Math.min(people(s),e.op==="quit"?n:e.op==="rollcall"?rollcallLoss(s):Math.max(1,Math.round(people(s)*risk/(230+8*s.dims.vibe)+Math.max(0,people(s)-capacity(s))*.55)));
        moveHeads(s,-exits); s.ledger.quit+=exits;
        log(s,""+exits+" 名队员交还了门禁卡。"); break;
      }
      case "exam": {
        if(e.guaranteed){
          const study=s.labDebuffs.find(d=>d.breach==="exam" && d.untilMonth>s.monthFloat);
          if(study){s.studyUntil=study.untilMonth;log(s,"全组开始刷题，完成这一周后兑现 96 分与教育折扣。");break;}
        }
        const score=e.guaranteed?96:Math.min(100,Math.round(73+s.dims.oldeng*.8+s.dims.school*.7+s.squads.find(g=>g.id==="ops").eff*.08+Math.random()*15));
        s.examScore=score;
        if (score>=96) {
          s.deck.djiDiscountUnlocked=true;
          if (!s.deck.unlockedCards.includes("djiDisc")) s.deck.unlockedCards.push("djiDisc");
          log(s,"测评 "+score+" 分，解锁官方物资七折和【大疆教育折扣证明】。");
        } else log(s,"测评 "+score+" 分，照常价采购本季物资。");
        break;
      }
      case "seal":
        if(has(s,"blanket")&&!s.lab.blanketUsed) {s.lab.blanketUsed=true; log(s,"灭火毯和处置记录通过复核，保住了工位。");}
        else if(s.lab.sealed) {s.lab.oldeng.blocked=true;RMStore.finish(s,"lab_lost",0);}
        else {s.wasSealed=true;s.lab.sealed=true; s.lab.oldeng.present=false; log(s,"学院收回 B 区，少了 9 个工位。");}
        break;
      case "coolCrisis": {const g=s.squads.find(g=>g.id===s.lab.crisisSquad);if(g) g.temp=78;break;}
    }
  }
  function allowed(s, condition) {
    switch(condition) {
      case "legacyMotor": return !!s.inheritedCar&&!s.lab.legacySalvaged;
      case "starved": return s.routes.some(r=>r.starved);
      case "hot": return s.squads.some(g=>g.temp>80);
      default: return true;
    }
  }
  function open(s,id) {
    const e=eventById(id);
    if (!e||s.pendingEventId||s.scene!=="lab") return false;
    s.pendingEventId=id;
    if(!s.usedEventIds.includes(id)) s.usedEventIds.push(id);
    (e.onOpen||[]).forEach(effect=>apply(s,effect));
    log(s,e.body,id==="overheat"?s.lab.crisisSquad:e.squad,e.kind==="print"?"noodles":"");
    return true;
  }
  function resolve(s,index) {
    const e=eventById(s.pendingEventId), c=e?.choices[index];
    if (!c||!allowed(s,c.requires)) return false;
    log(s,c.label,"me");
    c.effects.forEach(effect=>apply(s,effect));
    if(c.unlocksEvent){
      const next=c.unlocksEvent,id=next.id || next.ids[Math.floor(Math.random()*next.ids.length)];
      if(!s.usedEventIds.includes(id) && !s.eventQueue.some(q=>q.id===id)){
        (s.eventFlags ||= {})[id]=true;
        s.eventQueue.push({id,at:Math.max(next.earliest||0,s.monthFloat+(next.delay||.35))});
      }
    }
    s.pendingEventId=null;
    if (e.id==="overheat") delete s.lab.crisisSquad;
    RMStore.checkEnd(s);
    return true;
  }
  function completeStudy(s){
    if(s.studyUntil==null || s.monthFloat+1e-9<s.studyUntil)return;
    s.studyUntil=null;s.examScore=96;s.deck.djiDiscountUnlocked=true;
    if(!s.deck.unlockedCards.includes('djiDisc'))s.deck.unlockedCards.push('djiDisc');
    log(s,'刷题周完成，测评 96 分。官方物资七折已生效。');
  }
  const phaseAt = m => m<3.6?"early":m<4.45?"mid":m<=5.65?"winter":m<7?"mid":"sprint";
  function schedule(s) {
    if (s.pendingEventId || s.monthFloat<s.nextEventMonth) return;
    const due=s.eventQueue.find(q=>q.at<=s.monthFloat && s.eventFlags?.[eventById(q.id)?.requiresFlag]);
    if(due){s.eventQueue.splice(s.eventQueue.indexOf(due),1);open(s,due.id);s.nextEventMonth=s.monthFloat+.35;return;}
    const phase=phaseAt(s.monthFloat);
    const pool=RMData.events.filter(e=>(e.phase===phase||e.phase==="any")&&!s.usedEventIds.includes(e.id)&&allowed(s,e.requires));
    const weighted=pool.map(e=>({e,w:(e.phase===phase?2:1)*(e.kind==="print"&&has(s,"printer2")?.25:1)*(e.id==="invoice"?(1.5-.1*s.dims.school):1)}));
    let roll=Math.random()*weighted.reduce((sum,c)=>sum+c.w,0);
    const selected=weighted.find(c=>(roll-=c.w)<0);
    s.nextEventMonth=s.monthFloat+.32+Math.random()*.23;
    if (selected) open(s,selected.e.id);
  }
  window.RMEvents={completeStudy,amountFor,netCost, eventById, log, quote, allowed, open, resolve, schedule, phaseAt, cardNames, capacity, people };
})();
