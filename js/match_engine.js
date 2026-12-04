(() => {
  "use strict";
  const dimensionNames = {
    mech: "机械可靠性", chassis: "底盘机动", ctrl: "电控与超电稳定",
    cv: "视觉命中率", fire: "火力协同", rule: "裁判系统合规"
  };

  function shuffled(items, random) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function selectMoments(facts, random) {
    const pool = RMData.match_pool.moments.filter(({condition}) => {
      if (!condition) return true;
      const value = facts[condition.key];
      return (condition.min == null || value >= condition.min) &&
             (condition.below == null || value < condition.below);
    });
    const high = shuffled(pool.filter(m => m.kind === "highlight" && m.condition), random);
    const fallback = shuffled(pool.filter(m => m.kind === "highlight" && !m.condition), random);
    const incidents = shuffled(pool.filter(m => m.kind === "blunder"), random);
    if (facts.inspectionPenalty) {
      const forced = incidents.findIndex(m => m.id === "yellow_card");
      if (forced >= 0) incidents.unshift(incidents.splice(forced, 1)[0]);
    }
    const count = Math.min(incidents.length, random() < 0.5 ? 1 : 2);
    return high.concat(fallback).slice(0, 3 - count).concat(incidents.slice(0, count))
      .map(({id, kind, tag, title, desc}) => ({id, kind, tag, title, desc}));
  }

  function evaluate(run, stage, random = Math.random) {
    const pool = RMData.match_pool;
    const config = pool.stages[stage];
    if (!config) throw new Error("赛事阶段无效");
    const matrix=RMData.eval_matrix, e=run.engineering;
    const active=run.routes.filter(r=>r.mode!=='abandoned'), core=active.slice().sort((a,b)=>b.pts-a.pts);
    const bodies=core.filter(r=>RMEng.bodies.includes(r.id)),usable=bodies.filter(r=>r.pts>=30).length;
    const x={},points=Object.fromEntries(run.routes.map(r=>[r.id,r.mode==='abandoned'?0:r.pts]));
    const phi=(p,k)=>100*(1-Math.exp(-p/k));
    for(const [id,k] of Object.entries(matrix.routeScale))x[id]=phi(points[id],k);
    RMEng.pools.forEach((id,i)=>x[id]=phi(run.teamStats[id],matrix.poolScale[i]));
    const gen2=active.filter(r=>r.gen===2).length, debt=run.deck.curses, inspect=run.inspectMod||0;
    Object.assign(x,{pilot:e.pilotSync,doc:e.docScore,reliability:48+2.4*e.reliabilityBonus,
      generation:Math.min(100,32+gen2*23),quality:RMEng.clamp(76+RMEng.genes.filter(k=>run.flags[k]).length*4-debt.length*4,5,100)});
    const weights=matrix.stages[stage].slice();
    for(const rule of run.rules)for(const [k,v] of Object.entries(matrix.ruleDelta[rule.id]||{}))weights[matrix.featureNames.indexOf(k)]+=v;
    const base=weights.reduce((n,w,i)=>n+w*x[matrix.featureNames[i]],0)/weights.reduce((a,b)=>a+b,0);
    let synergy=0;for(const [key,row] of Object.entries(matrix.synergy)){
      synergy+=row.slice(0,-1).reduce((v,k)=>v*x[k]/100,x[key]/100)*row.at(-1);
    }
    const lead=x[bodies[0]?.id]||0, partner=x[bodies[1]?.id]||0;
    const front=lead*.62+partner*.38, flow=run.preflight?.[stage]||{};
    const noise=.95+.10*seed(run.runId+'|'+stage);
    const field=(flow.tactic==='attack'?(flow.trip?-6:5):flow.tactic==='service'?3:flow.tactic==='defend'?2:0)+(flow.lights?.every(Boolean)?2:0)-(flow.penalty?3:0);
    const regionalForm=stage==='revival'?.28:stage==='qualification'?.19:.13;
    const rawScore=RMEng.clamp(Math.round((24+base*(.73-regionalForm)+front*regionalForm+synergy+inspect*.14+field-(e.lastDayCurseTriggered?4:0))*noise),0,100);
    const score=stage==='qualification'&&usable<2?Math.min(47,rawScore):rawScore;
    const outcome=config.results.find(o=>score>=o.min);
    const values={mech:25+.40*front+.30*x.mechPts+.15*x.reliability,
      chassis:24+.52*lead+.22*x.supercap+field,ctrl:22+.34*x.ctrlPts+.25*x.supercap+.20*x.quality,
      cv:20+.48*x.vision+.25*x.cvPts+field,fire:22+.38*front+.22*x.vision+synergy+field,
      rule:40+.28*x.doc+.22*x.quality+inspect+(flow.penalty?-6:0)};
    const dims=Object.entries(values).map(([id,v])=>({id,name:dimensionNames[id],score:values[id]=Math.round(RMEng.clamp(v*noise,15,100)),rule:'',hi:false}));
    const facts={...points,...run.flags,curses:debt.length,grinder:run.ledger.grinderCount,inspect,
      cvTemp:run.squads.find(g=>g.id==='cv').temp,discount:+run.deck.djiDiscountUnlocked,scope:+run.lab.facilities.includes('scope'),
      inspectionPenalty:+(stage==='regional'&&!!run.inspectionPenalty),gen2,trained:+(e.pilotSync>=80&&e.frozen),pair:+(stage==='revival'&&usable>=2),
      jam:+(!run.flags.double_brush_ok&&x.pilot<45),handEyeErr:+debt.includes('handEyeErr'),torn:+!!flow.torn,trip:+!!flow.trip,lastDay:+e.lastDayCurseTriggered};
    let moments=selectMoments(facts,random);
    const signal=facts.lastDay?'last_day':facts.trip?'power_card':facts.torn?'pass_torn':facts.trained?'pilot_show':facts.pair?'revival_pair':null;
    if(signal){const m=pool.moments.find(m=>m.id===signal);moments=[m,...moments.filter(v=>v.id!==signal)].slice(0,3);}
    const idsSeen = new Set(moments.map(m => m.id));
    const judges = pool.judges.map(j => {
      const value = Object.entries(j.weights).reduce((sum, [key, weight]) => sum + values[key] * weight, 0);
      const judgeScore = Math.max(1, Math.min(10, Math.round(value / 10)));
      const band = judgeScore >= 8 ? "high" : judgeScore >= 6 ? "mid" : "low";
      const specific = j.specific.find(q => q.band === band && idsSeen.has(q.moment));
      const quotes = j.quotes[band];
      return {name:j.name, role:j.role, score:judgeScore, quote:specific?.text || quotes[Math.floor(random() * quotes.length)]};
    });
    const warnings=['服务器握手记录还没对齐，裁判台等了你们一轮。','急停和灯条复核亮了黄灯，整备组得留签字记录。','供电自检亮了黄灯，场上驾驶留一点余量。','场馆照明复测亮了黄灯，下一次要提前借场。'];
    (flow.lights||[]).forEach((ok,i)=>{if(!ok)judges[i].quote=warnings[i];});
    const related = pool.danmaku.filter(m => idsSeen.has(m.moment));
    const danmaku = related.concat(shuffled(pool.danmaku.filter(m => !m.moment), random)).slice(0, 6);
    return {stage, score, totalScore:score, outcome:outcome.id, passed:!!outcome.passed,
      end:!!outcome.end,title:outcome.title,sub:outcome.sub+(stage==='qualification'?' 达到一代能动的车体共 '+usable+' 台。':''),core:core.slice(0,stage==='revival'?2:4).map(r=>r.name),usable,rawScore,dims,moments,judges,danmaku};
  }
  function seed(key){let n=2166136261;for(const ch of key)n=Math.imul(n^ch.charCodeAt(0),16777619);return (n>>>0)/4294967296;}
  function preparation(run){
    const stage=run.activeMatchStage;if(!stage||stage==='qualification')return null;
    const all=run.preflight||=( {} );if(all[stage])return all[stage];
    const pts=id=>run.routes.find(r=>r.id===id&&r.mode!=='abandoned')?.pts||0;
    const debt=run.deck.curses,flags=run.flags,torn=pts('supercap')<45||debt.some(k=>['slipringRisk','overLimit','gndNoise'].includes(k));
    const lights=[!!(flags.ft232_fixed||flags.uart_dma_ok),debt.length<2||run.lab.facilities.includes('blanket'),
      !debt.includes('gndNoise')&&(pts('supercap')>=45||!!flags.gnd_isolated),pts('vision')>=45||!!(flags.low_exposure_ok||flags.ekf_calibrated)];
    return all[stage]={step:torn?'pass':'lights',torn,lights,lit:0};
  }
  function prepare(run,action){
    if(run.scene!=='match'||run.matchPending)return false;
    const p=preparation(run);if(!p)return false;
    if(p.step==='pass'&&['repair','retain'].includes(action)){
      if(action==='repair'){
        const k=RMEng.voucher(run,['cnc','pcb','filament']);
        if(k)RMEng.useVoucher(run,k);else if(run.freeCash>=350)run.freeCash-=350;else return false;
        run.flags.repaired=true;
      }else p.penalty=true;
      p.step='lights';
    }else if(p.step==='lights'&&action==='light'){
      if(++p.lit===4)p.step='tactics';
    }else if(p.step==='tactics'&&['service','attack','defend'].includes(action)){
      p.tactic=action;p.step='done';run.flags.pitStop=true;
      if(action==='service')run.flags.repaired=true;
      if(action==='attack'){const protectedCap=run.flags.gnd_isolated||run.routes.some(r=>r.id==='supercap'&&r.gen===2&&r.mode!=='abandoned');
        p.trip=seed(run.runId+run.activeMatchStage+'power')<(protectedCap?.05:.25)*(run.deck.curses.includes('gndNoise')?2:1);}
    }else return false;
    RMStore.saveRun(run);return true;
  }

  function enter(run) {
    if (run.scene !== "match" || !run.activeMatchStage) return null;
    if (run.matchPending?.stage !== run.activeMatchStage) {
      const pre=preparation(run);if(pre&&pre.step!=='done')return null;
      run.matchPending = evaluate(run, run.activeMatchStage);
      RMStore.saveRun(run);
    }
    return run.matchPending;
  }

  function accept(run) {
    const result = run.matchPending;
    if (run.scene !== "match" || !result || result.stage !== run.activeMatchStage) return false;
    if (!run.matchHistory.some(m => m.stage === result.stage)) {
      run.matchHistory.push(result);
      const moment = result.moments.find(m => !run.ledger.notableMoments.some(n => n.title === m.title));
      if (moment) run.ledger.notableMoments.push({title:moment.title, desc:moment.desc});
    }
    if (result.stage === "regional") run.needsRevival = result.outcome === "revival_slot";
    if (result.stage === "revival") run.needsRevival = false;
    run.activeMatchStage = null;
    run.matchPending = null;
    if (result.end) {
      RMStore.finish(run, result.outcome, result.score);
    } else {
      run.scene = "lab";
      run.paused = false;
      RMStore.checkAchievements(run);
      RMStore.saveRun(run);
    }
    return true;
  }
  window.RMMatch = {evaluate,enter,accept,preparation,prepare};
})();
