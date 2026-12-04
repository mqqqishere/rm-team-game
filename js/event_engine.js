(() => {
  "use strict";
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const eventById = id => RMData.events.find(event => event.id === id);
  const group = (s, id) => s.squads.filter(g => id === "all" || g.id === id);
  const routeFor = (s, id) => s.routes.find(r => id === "starved" ? r.starved && r.mode!=="abandoned" : r.id === id && r.mode!=="abandoned");
  const has = (s, id) => s.lab.facilities.includes(id);
  const people = s => s.squads.reduce((sum, g) => sum + g.heads, 0);
  const capacity = s => Math.max(1, s.lab.baseCapacity - (s.lab.sealed ? s.lab.sealPenaltySeats : 0));
  const cardNames = { ...RMEng.curses, glue:"热熔胶接线", debt:"垫付欠账", legacy:"祖传代码没注释", scorch6020:"6020 焦糊余味", invoiceErr:"发票类目驳回", overLimit:"超电超限 / 尺寸超标", kpiBurden:"KPI 反噬" };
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
  function discount(s,c){return c?.voucherDiscount&&RMEng.voucher(s,c.voucherDiscount.kind.split(','));}
  function charge(s,c,e){
    return discount(s,c)&&marketExpense(e)?-Math.round(Math.abs(e.amount)*(1-c.voucherDiscount.waivePct)):amountFor(s,e);
  }
  const netCost=(s,c)=>c.effects.reduce((n,e)=>n+(e.op==='cash'?charge(s,c,e):0),0);
  const gateFee=s=>RMEng.voucher(s,['cnc','pcb'])?0:Math.round(900*RMStore.priceMultiplier(s.monthFloat)*RMEng.budgetDiscount(s));
  function target(s,id){
    if(id==='closest')return s.routes.filter(r=>RMEng.bodies.includes(r.id)&&r.mode!=='abandoned').sort((a,b)=>Math.abs(a.pts-30)-Math.abs(b.pts-30))[0];
    if(id==='incident')return routeFor(s,s.incidentRoute);
    return id==='focus'?s.routes.find(r=>r.focus):routeFor(s,id);
  }
  function amountFor(s,e) {
    let n=e.amount;
    if (marketExpense(e)) {
      n*=RMStore.priceMultiplier(s.monthFloat)*RMEng.budgetDiscount(s)*(s.originId==='startup'?.85:1);
      if (["motor","part"].includes(e.kind) && s.deck.djiDiscountUnlocked) n *= .7;
      if (["motor","board"].includes(e.kind) && has(s,"blanket")) n *= .5;
      if (e.kind==="print" && has(s,"printer2")) n *= .5;
      return -Math.ceil(-n/10)*10;
    }
    if(e.op==='cash' && e.kind==='rejection') return -Math.ceil(-n*(1-.06*s.dims.school)/10)*10;
    if(e.op==='cash'&&n>0&&RMEng.souls(s,'geek')&&['sponsor','alumni','donation'].includes(e.kind))n*=.75;
    if (e.kind==="night" && has(s,"cot")) n *= .5;
    return Math.round(n);
  }
  function quote(s,e,c) {
    const n=e.op==='cash'?charge(s,c,e):amountFor(s,e), target=e.target==="all"?"全组":(group(s,e.target)[0]?.name || routeFor(s,e.target)?.name || "");
    switch(e.op) {
      case "pushWork": return "本周强行留校开工";
      case "cash": return (n<0?"−":"+")+"¥"+Math.abs(n).toLocaleString("zh-CN");
      case "curse": return "诅咒 · "+cardNames[e.id];
      case "temp": return target+"温度 "+signed(n)+"°";
      case "eff": return target+"效率 "+signed(n);
      case "risk": return target+"挂科风险 "+signed(n);
      case "ledger": return ledgerNames[e.target]+" "+signed(n);
      case "school": return "学校关系 "+signed(n);
      case 'pts': return (target||'指定路线')+' '+signed(n)+' 分';
      case 'voucher': return e.target.toUpperCase()+'券 '+signed(n);
      case 'docScore': return '文档 '+signed(n);
      case 'pilotSync': return '操作手 '+signed(n);
      case 'flag': return '留下验收记录';
      case 'clear': return '清除加工隐患';
      case 'bonus': return '按现场条件验收';
      case 'resolveRisk': case 'gamble': return '有翻车风险';
      case 'inspectMod': return '检录 '+signed(n);
      case 'heads': return target+'人数 '+signed(n);
      case "progress": return routeFor(s,e.target) ? target+" "+signed(Math.round(n*1.4))+" 分" : "该路线已停项，进度不变";
      case "recruit": return "招收 "+n+" 人，按工位轮训";
      case "quit": return "退队 "+n+" 人";
      case "attrition": return "按挂科风险、拥挤程度结算退队";
      case "rollcall": {const count=people(s)-(s.originId==='chill'&&s.stopMode!=='push'?0:Math.round(rollcallLoss(s)*(1-.07*s.dims.vibe)));return '签到后剩 '+count+' 人'+(count<=3?' · 赛季结束':'');}
      case "exam": return e.guaranteed?"保证 96 分 · 官方物资七折":"按经验、效率和学校关系判分";
      case "slow": return e.label+" "+Number((e.months*4).toFixed(1))+" 周";
      case "salvage": return "老车备件本季用尽";
      case "seal": return s.dims.school>=7&&!s.flags.sealWaiver?'学院接受首次整改承诺':has(s,"blanket")&&!s.lab.blanketUsed?"消耗一次安全整改豁免":s.lab.sealed?"再次违规 · 实验室收回":"B 区贴封条 · 工位 −9";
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
  function apply(s,e,c) {
    const n=e.op==='cash'?charge(s,c,e):amountFor(s,e);
    switch(e.op) {
      case "pushWork": RMSim.setStop(s,'push');break;
      case "cash":
        if(marketExpense(e)&&RMStore.priceMultiplier(s.monthFloat)===1.9)s.rushPurchase=true;
        s.freeCash += n; if (n>0) s.ledger.totalRaised+=n; break;
      case 'pts': case 'progress': {
        const r=target(s,e.target);if(r){if(n<0)r.notches.push(Math.min(100,r.pts/2));RMEng.add(s,r,e.op==='pts'?n:Math.round(n*1.4));}break;
      }
      case 'voucher': s.vouchers[e.target]=Math.max(0,s.vouchers[e.target]+n);break;
      case 'docScore': case 'pilotSync': s.engineering[e.op]=clamp(s.engineering[e.op]+n,0,100);break;
      case 'flag': s.flags[e.id]=true;break;
      case 'resolveRisk': if(Math.random()<.45*(1-.03*s.dims.oldeng))s.deck.curses.push(e.id);break;
      case 'gamble':
        if(Math.random()<.65){s.engineering.lastDayCurseTriggered=true;if(!s.deck.curses.includes('lastDayCode'))s.deck.curses.push('lastDayCode');apply(s,{op:'pilotSync',amount:-10});}
        else{RMEng.add(s,target(s,'vision'),11);apply(s,{op:'eff',target:'ctrl',amount:6});}break;
      case 'clear': {
        const r=target(s,'incident');if(r)r.unverifiedCnc=false;
        const idx=s.deck.curses.indexOf(e.id);if(idx>=0)s.deck.curses.splice(idx,1);break;
      }
      case 'bonus':
        if(e.id==='plan'&&s.engineering.docScore>=25&&s.routes.some(r=>r.focus)){s.vouchers.pcb++;s.dims.school=clamp(s.dims.school+1,1,10);log(s,'规划书获批，PCB 券 +1，学校关系 +1。');}
        if(e.id==='review'){const ok=s.routes.filter(r=>RMEng.bodies.includes(r.id)&&r.pts>=30&&r.mode!=='abandoned').length>=2;
          if(!ok){s.inspectMod-=4;s.deck.nextBattleModifiers.push('dean_angry');}log(s,ok?'中期样车验收通过。':'两台样车尚未齐备，组委会登记中期黄牌。');}break;
      case 'inspectMod':s.inspectMod+=n;break;
      case 'heads':{const g=group(s,e.target)[0];if(g){const was=g.heads;g.heads=Math.max(0,g.heads+n);s.ledger.quit+=Math.max(0,was-g.heads);}break;}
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
      case "slow": s.labDebuffs.push({id:e.label,label:e.label,effDelta:e.amount,target:e.target,breach:e.breach,untilMonth:s.monthFloat+e.months}); break;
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
        const actual=e.op==='quit'?exits:s.originId==='chill'&&s.stopMode!=='push'?0:Math.round(exits*(1-.07*s.dims.vibe));
        moveHeads(s,-actual); s.ledger.quit+=actual;
        log(s,""+actual+" 名队员交还了门禁卡。"); break;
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
        if(s.dims.school>=7&&!s.flags.sealWaiver){s.flags.sealWaiver=true;log(s,'学院接受整改计划，保住了实验室。');}
        else if(has(s,"blanket")&&!s.lab.blanketUsed) {s.lab.blanketUsed=true; log(s,"灭火毯和处置记录通过复核，保住了工位。");}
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
    if(e.gate&&!RMEng.choose(s,target(s,e.route),e.gate,index===0))return false;
    const coupon=discount(s,c);
    log(s,c.label,"me");
    c.effects.forEach(effect=>apply(s,effect,c));if(coupon)RMEng.useVoucher(s,coupon);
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
    if(s.pendingEventId)return;
    const due=s.eventQueue.find(q=>q.at<=s.monthFloat && (q.route?!s.engineering.frozen&&routeFor(s,q.route)?.unverifiedCnc:s.eventFlags?.[eventById(q.id)?.requiresFlag]));
    if(due){s.incidentRoute=due.route||null;s.eventQueue.splice(s.eventQueue.indexOf(due),1);open(s,due.id);s.nextEventMonth=s.monthFloat+.35;return;}
    if(s.monthFloat<s.nextEventMonth)return;
    const phase=phaseAt(s.monthFloat);
    const pool=RMData.events.filter(e=>(e.phase===phase||e.extraPhase===phase||e.phase==="any")&&(!e.immune||!s.flags[e.immune])&&(!e.requiresRoute||routeFor(s,e.requiresRoute))&&(!s.engineering.frozen||e.squad==='ops')&&!s.usedEventIds.includes(e.id)&&allowed(s,e.requires));
    const weighted=pool.map(e=>({e,w:(e.phase===phase?2:1)*(e.kind==="print"&&has(s,"printer2")?.25:1)*(e.id==="invoice"?(1.5-.1*s.dims.school)*(RMEng.souls(s,'startup')?1.35:1):1)*(e.squad!=='ops'&&e.id.startsWith('v3_')?(1-.03*s.dims.oldeng):1)*(s.captainMode==='pm'&&['blame','v3_feishu_weekly_review'].includes(e.id)?.6:1)}));
    let roll=Math.random()*weighted.reduce((sum,c)=>sum+c.w,0);
    const selected=weighted.find(c=>(roll-=c.w)<0);
    s.nextEventMonth=s.monthFloat+.32+Math.random()*.23;
    if (selected) open(s,selected.e.id);
  }
  window.RMEvents={gateFee,discount,completeStudy,amountFor,netCost, eventById, log, quote, allowed, open, resolve, schedule, phaseAt, cardNames, capacity, people };
})();
