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
    const pct = Object.fromEntries(run.routes.map(r => [r.id, r.mode==="abandoned"?0:r.pct]));
    const squads = Object.fromEntries(run.squads.map(s => [s.id, s]));
    const facilities = run.lab.facilities;
    const ids = run.rules.map(r => r.id);
    const curses = run.deck.curses.length;
    const grinder = run.ledger.grinderCount;
    const discount = run.deck.djiDiscountUnlocked;
    const inspect = run.inspectMod || 0;
    const core=run.routes.filter(r=>r.mode!=='abandoned').sort((a,b)=>b.pct-a.pct).slice(0,4);
    const bodies=core.filter(r=>['infantry','hero','engineer','sentry'].includes(r.id));
    const usable=bodies.filter(r=>r.pct>=45).length;
    const lead=bodies[0]?.pct || 0, partner=bodies[1]?.pct || 0;
    const top=core.slice(0,3).reduce((n,r)=>n+r.pct,0)/3;
    const readiness=top*.80+(core[3]?.pct||0)*.20;
    const tech=Math.max(pct.vision,pct.supercap);
    const frontline=lead*.55+partner*.45;
    const values={
      mech:.52*frontline+.30*readiness+.18*squads.mech.eff-grinder*4-curses*3,
      chassis:.60*lead+.22*partner+.18*pct.supercap+(facilities.includes('printer2')?5:0),
      ctrl:.45*readiness+.25*pct.supercap+.30*squads.ctrl.eff-curses*5-(ids.includes('strict_cap')?6:0),
      cv:.40*top+.38*pct.vision+.22*squads.cv.eff+(facilities.includes('scope')?4:0)-(squads.cv.temp>=85?8:0),
      fire:.55*frontline+.23*readiness+.22*Math.max(pct.hero,pct.dart,pct.sentry,tech*.65)+(ids.includes('hero_up')&&pct.hero>=45?8:0),
      rule:70+inspect-curses*5+(discount?8:0)+(facilities.includes('blanket')?3:0)
    };
    const dims = Object.entries(values).map(([id, value]) => {
      const applicable = run.rules.filter(r => (!r.route || core.some(x=>x.id===r.route && x.pct>=45)) && (r.matchDimension === id || (r.id === "strict_cap" && id === "ctrl")));
      const weight = applicable.reduce((v, r) => v * (r.matchWeight || 1), 1);
      const rule = applicable.map(r => (r.name || r.title) + (r.id === "strict_cap" ? " −6" : r.matchWeight > 1 ? " ×" + r.matchWeight : "")).join(" · ");
      values[id] = Math.max(15, Math.min(100, value));
      return {id, name: dimensionNames[id], score: +values[id].toFixed(1), weight, rule, hi: weight > 1};
    });
    const weighted = dims.reduce((sum, d) => sum + values[d.id] * d.weight, 0);
    const rawScore = Math.round(weighted / dims.reduce((sum, d) => sum + d.weight, 0));
    const score=stage==="qualification" && usable<2 ? Math.min(47,rawScore) : rawScore;
    const outcome = config.results.find(o => score >= o.min);
    const moments = selectMoments({
      ...pct, curses, grinder, inspect, cvTemp: squads.cv.temp, discount: +discount,
      scope: +facilities.includes("scope"), inspectionPenalty: +(stage === "regional" && !!run.inspectionPenalty)
    }, random);
    const idsSeen = new Set(moments.map(m => m.id));
    const judges = pool.judges.map(j => {
      const value = Object.entries(j.weights).reduce((sum, [key, weight]) => sum + values[key] * weight, 0);
      const judgeScore = Math.max(1, Math.min(10, Math.round(value / 10)));
      const band = judgeScore >= 8 ? "high" : judgeScore >= 6 ? "mid" : "low";
      const specific = j.specific.find(q => q.band === band && idsSeen.has(q.moment));
      const quotes = j.quotes[band];
      return {name:j.name, role:j.role, score:judgeScore, quote:specific?.text || quotes[Math.floor(random() * quotes.length)]};
    });
    const related = pool.danmaku.filter(m => idsSeen.has(m.moment));
    const danmaku = related.concat(shuffled(pool.danmaku.filter(m => !m.moment), random)).slice(0, 6);
    return {stage, score, totalScore:score, outcome:outcome.id, passed:!!outcome.passed,
      end:!!outcome.end, title:outcome.title, sub:outcome.sub+ (stage==="qualification" ? " 车体达到 45% 的有 "+usable+" 台，考核需两台。":""), core:core.map(r=>r.name),usable,rawScore,dims, moments, judges, danmaku};
  }

  function enter(run) {
    if (run.scene !== "match" || !run.activeMatchStage) return null;
    if (run.matchPending?.stage !== run.activeMatchStage) {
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
  window.RMMatch = {evaluate, enter, accept};
})();
