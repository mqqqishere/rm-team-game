/* One encounter lives in the run save. Cards keep their identity across reshuffles. */
(() => {
  "use strict";
  const cards = Object.fromEntries(RMData.cards.map(card => [card.id, card]));
  const bosses = Object.fromEntries(RMData.bosses.map(boss => [boss.id, boss]));
  const limit = (value, low, high) => Math.min(high, Math.max(low, value));
  const progress = (run, id) => run.routes.find(route => route.id === id)?.pct || 0;
  const focus = run => run.routes.find(route => route.focus)?.pct || 0;
  const face = item => item.face || cards[item.id];
  const held = (battle, property) => battle.hand.some(token => face(token)[property]);
  const token = (battle, id, variant) => ({id, key: ++battle.serial, ...(variant ? {variant} : {})});

  function log(battle, text, who = "", style = "sys") {
    battle.log.push({text, who, style});
  }

  function shuffle(pile, random) {
    for (let i = pile.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [pile[i], pile[j]] = [pile[j], pile[i]];
    }
    return pile;
  }

  function draw(battle, count, random) {
    let received = 0;
    for (let i = 0; i < count; i++) {
      const occupied = battle.hand.reduce((n, item) => n + 1 + (face(item).handPenalty || 0), 0);
      if (occupied >= 7) break;
      if (!battle.draw.length) {
        if (!battle.discard.length) break;
        battle.draw = shuffle(battle.discard.splice(0), random);
        log(battle, "弃牌堆重新洗入抽牌堆。");
      }
      const item = battle.draw.pop();
      battle.hand.push(item);
      received++;
      i += face(item).handPenalty || 0;
    }
    return received;
  }

  function buildDeck(run, battle, random) {
    const plan=RMSynth.synthesize(run,battle.bossId);
    battle.draw=plan.entries.map(entry=>({...token(battle,entry.id,entry.variant),...(entry.face?{face:entry.face}:{})}));
    if(plan.shortCrew){battle.nextEnergyCost=1;log(battle,'组里人手不足，首轮整理材料少 1 点精力。');}
    if(plan.removed)log(battle,'示波器记录抵消一张临时隐患。');
    shuffle(battle.draw, random);
  }

  function title(item) {
    if (item.variant === "cap") return "超电超限 2200J";
    if (item.variant === "size") return "尺寸超标 3mm";
    return face(item).title;
  }

  function markSurcharge(battle, random) {
    const boss = bosses[battle.bossId];
    if (!battle.phaseTwo || !boss.surcharge || battle.taxedKey !== null) return;
    const choices = battle.hand.filter(item => face(item).cost !== null);
    if (!choices.length) return;
    const item = choices[Math.floor(random() * choices.length)];
    battle.taxedKey = item.key;
    log(battle, "王主任要求补附件，本轮「" + title(item) + "」费用 +1。");
  }

  function startTurn(battle, random) {
    const action = bosses[battle.bossId].actions[battle.turn - 1];
    battle.energy = Math.max(0, 3 - battle.nextEnergyCost);
    battle.nextEnergyCost = 0;
    battle.shield = 0;
    battle.weaken = 0;
    battle.techPlayed = 0;
    battle.shieldBlocked = false;
    battle.taxedKey = null;
    battle.budgetLocked = Boolean(action.freeze);
    log(battle, "第 " + battle.turn + " 回合 · " + action.label);
    draw(battle, 5, random);
    if (action.curse) {
      battle.hand.push(token(battle, action.curse));
      log(battle, "对方把「" + cards[action.curse].title + "」塞进了你的手牌。");
    }
    markSurcharge(battle, random);
  }

  function start(run, random = Math.random) {
    if (run.scene !== "card" || !run.activeCardEncounter) return null;
    if (run.battle?.encounterId === run.activeCardEncounter) return run.battle;
    const encounter = run.activeCardEncounter;
    const mods = run.deck.nextBattleModifiers;
    const id=RMSynth.encounter(run,encounter);
    const boss = bosses[id];
    if (!boss) return null;
    const battle = run.battle = {
      encounterId: encounter, bossId: id, turn: 1, sanity: boss.sanity, persuade: 0,
      hand: [], draw: [], discard: [], serial: 0, log: [], nextTechPenalty: 0,
      nextEnergyCost: 0, phaseTwo: false, performed: false, curseCount: run.deck.curses.length,
      lastPlay: null, result: null
    };
    if (encounter !== "pr" && run.lab.facilities.includes("scope")) {
      battle.persuade = 2;
      log(battle, "带来了示波器实测记录，初始进度 +2。");
    }
    if(id!=='inspect'){
      const boost=(run.dims.school-3)*2;
      if(boost<0)battle.sanity+=boost;else battle.persuade+=boost;
      if(RMEng.souls(run,'startup'))battle.sanity-=3;
    }else if(run.lab.facilities.includes('blanket')){battle.persuade+=3;log(battle,'安全备案齐全，检录起始进度 +3。');}
    if (encounter !== "pr" && (mods.includes("audit_strict") || mods.includes("dean_angry"))) {
      battle.sanity -= 2;
      log(battle, "学院先前的问责还在记录里，开场心态 −2。");
    }
    run.deck.nextBattleModifiers = mods.filter(id => !["audit_strict", "dean_angry"].includes(id));
    buildDeck(run, battle, random);
    startTurn(battle, random);
    return battle;
  }

  function callout(run) {
    const b=run.battle;
    if(![2,4].includes(b.turn))return '';
    if(b.turn===4){
      const g=run.squads.reduce((a,x)=>x.temp>a.temp?x:a);
      return g.name+'已经 '+Math.round(g.temp)+'°C，现场谁负责交接？';
    }
    const r=run.routes.reduce((a,x)=>(x.mode==='abandoned'?0:x.pct)<(a.mode==='abandoned'?0:a.pct)?x:a);
    return r.name+'当前'+(r.mode==='abandoned'?'已经停项':'进度只有 '+Math.floor(r.pts)+' 分')+'，这块风险由谁承担？';
  }
  function pressure(run) {
    const b = run.battle, boss = bosses[b.bossId], action = boss.actions[b.turn - 1];
    return {
      hit:Math.max(0,Math.round(action.pressure*(RMEng.souls(run,'dynasty')&&['dean','office'].includes(b.bossId)?1.45:1))+(b.phaseTwo?boss.phasePressure||0:0)-b.weaken-Math.floor(run.dims.school/3)),
      pierce: (boss.focusGate && focus(run) < boss.focusGate ? boss.pierce : 0)+(callout(run)?3:0)
    };
  }

  function inspectCard(run, index) {
    const b = run.battle, item = b.hand[index], card = face(item), boss = bosses[b.bossId];
    const tech = card.kind === "tech";
    const tax = tech && !b.techPlayed && held(b, "techTax") ? 1 : 0;
    const cost = card.cost === null ? null : card.cost + tax + (b.taxedKey === item.key ? boss.surcharge : 0);
    let gain = card.persuade || 0, sanity = card.sanity || 0;
    if (card.failure && focus(run) < card.failure.focusBelow) {
      gain = card.failure.persuade;
      sanity = card.failure.sanity;
    }
    if (card.lowProgress && progress(run, card.lowProgress.route) < card.lowProgress.below) gain = card.lowProgress.persuade;
    if (tech) {
      gain -= (held(b, "techPenalty") ? 3 : 0) + b.nextTechPenalty;
      if(held(b,'mechPenalty')&&['infantry','engineer'].includes(card.routeId))gain-=3;
      if(held(b,'visionPenalty')&&['vision','hero','dart','sentry'].includes(card.routeId))gain-=4;
      if (b.phaseTwo && !b.techPlayed) gain -= boss.firstTechLoss || 0;
    }
    if (card.kind === "budget" && b.phaseTwo) sanity += boss.budgetStress || 0;
    const multiplier=card.id==='advisor'?1+.15*run.dims.school:1;
    const insufficient=Boolean(card.cash && run.freeCash<card.cash);
    const shield = b.shieldBlocked || held(b, "noShield") ? 0 : Math.max(0,Math.round((card.shield||0)*multiplier)-(held(b,"shieldTax")?3:0));
    const locked = b.budgetLocked && card.kind === "budget";
    const disabled = insufficient || !!b.result || cost === null || cost > b.energy || locked;
    const weaken = card.weaken ? Math.round((run.dims.school >= 5 ? card.schoolWeaken||card.weaken : card.weaken)*multiplier) : 0;
    return {item, card, insufficient, cost, gain, shield, sanity, locked, disabled, weaken};
  }

  function phaseCheck(b, random) {
    const boss = bosses[b.bossId];
    if (b.phaseTwo || b.persuade < boss.phase) return;
    b.phaseTwo = true;
    log(b, "二阶段 · " + boss.phaseName + "。" + boss.phaseText, boss.name, "dean");
    markSurcharge(b, random);
  }

  function afterBattleDebuff(run) {
    const id = "perform_penalty";
    run.labDebuffs = run.labDebuffs.filter(debuff => debuff.id !== id);
    run.labDebuffs.push({id, label:"校庆表演赛占用工时", effDelta:-25, untilMonth:run.monthFloat + 1.5});
  }

  function settle(run, outcome) {
    const b = run.battle;
    if (b.result) return;
    const boss = bosses[b.bossId], full = outcome === "major", partial = outcome === "compromise";
    let grant = boss.grant[outcome] || 0, label = "", note = "", lostLab = false;
    if (b.encounterId === "pr") {
      if (full) {
        label = "专项报销获批";
        run.ledger.reimburseRejected = Math.max(0, run.ledger.reimburseRejected - 1);
        note = "经费入账，账本核销一次报销驳回。";
      } else if (partial) {
        label = "部分拨款获批";
        run.squads.forEach(squad => { squad.temp = Math.min(100, squad.temp + 12); });
        note = "补材料忙了三宿，全组温度 +12°C。";
      } else {
        label = "本期预算退回";
        run.squads.forEach(squad => { squad.eff = Math.max(10, squad.eff - 6); });
        const hazard = run.deck.curses.length > 0 || run.labWarning;
        if (hazard) run.labWarning = true;
        lostLab = run.lab.sealed;
        note = "全组效率 −6。" + (hazard ? "学院已登记实验室警告。" : "");
      }
    } else if (b.encounterId === "dean") {
      if (full) {
        label = "年度经费全额获批";
        note = run.lab.sealed ? "学院签字解封 B 区，失去的工位恢复。": "下一笔采购总算能下单了。";
        run.lab.sealed = false;
      } else if (partial) {
        label = "附条件拨款";
        note = "队里接下校庆表演赛，接下来 1.5 个月全组效率 −25%。";
      } else {
        label = "B 区实验室被收回";
        if(run.dims.school>=7&&!run.flags.sealWaiver){run.flags.sealWaiver=true;label='学院限期整改';}
        else{lostLab=run.lab.sealed;run.lab.sealed=true;run.wasSealed=true;}
        note = !run.lab.sealed?"学院接受整改承诺，工位保留。":lostLab ? "学院撤回了最后的实验室使用许可。" : "B 区贴上封条，工位减少 9 个，全队研发速度 −18%。";
      }
    } else {
      run.inspectMod = full ? 15 : partial ? -4 : -22;
      run.inspectionPenalty = !full && !partial;
      if (partial) run.ledger.grinderCount++;
      label = full ? "检录一次通过" : partial ? "抢修后通过检录" : "黄牌进场";
      note = full ? "裁判系统合规 +15。" : partial ? "账本记一次角磨机，合规 −4，机械评分 −4。" : "裁判系统合规 −22，赛场将记录本次判罚。";
    }
    if (b.performed || (b.encounterId === "dean" && partial)) {
      afterBattleDebuff(run);
      if (!(b.encounterId === "dean" && partial)) note += " 校庆表演赛占用人手，全组降效 25%，持续 1.5 个月。";
    }
    b.result = {outcome, label, note, grant};
    run.freeCash += grant;
    run.ledger.totalRaised += grant;
    const record = {encounterId:b.encounterId, bossId:b.bossId, outcome, curseCount:b.curseCount, score:b.persuade};
    (run.bossHistory ||= []).push(record);
    run.ledger.notableMoments.push({title:label, desc:note});
    if (b.encounterId === "dean" && full) {
      if (b.curseCount === 0) RMStore.unlock(run, "no_curse_clean");
      if (b.curseCount >= 4) RMStore.unlock(run, "tape_engineer");
    }
    if (lostLab) RMStore.finish(run, "lab_lost");
    RMStore.checkAchievements(run);
  }

  function play(run, index, random = Math.random) {
    const b = run.battle;
    if (run.scene !== "card" || !b || b.result || !b.hand[index]) return false;
    const p = inspectCard(run, index);
    if (p.disabled) return false;
    const {card, item} = p;
    b.hand.splice(index, 1);
    b.energy += (card.energy || 0) - p.cost;
    b.persuade = limit(b.persuade + p.gain, 0, bosses[b.bossId].goal);
    b.sanity = Math.max(0, b.sanity - p.sanity);
    b.shield = card.clearShield ? 0 : b.shield + p.shield;
    b.weaken += p.weaken;
    if (card.kind === "tech") {
      b.nextTechPenalty = 0;
      b.techPlayed++;
    }
    if (card.nextTechPenalty) b.nextTechPenalty += card.nextTechPenalty;
    if (card.nextEnergyCost) b.nextEnergyCost += card.nextEnergyCost;
    if (card.blockShield) b.shieldBlocked = true;
    if (card.unfreeze) b.budgetLocked = false;
    if (card.perform) b.performed = true;
    if (card.cash) run.freeCash -= card.cash;
    if (card.grind) {
      run.ledger.grinderCount++;
      const defect = b.hand.findIndex(t => t.id === "overLimit" && t.variant !== "cap");
      if (defect >= 0) b.hand.splice(defect, 1);
    }
    if (card.addCurse) b.discard.push(token(b, card.addCurse));
    const pulled = card.draw ? draw(b, card.draw, random) : 0;
    if (!card.exhaust) b.discard.push(item);
    const parts = [];
    if (p.gain) parts.push("进度 " + (p.gain > 0 ? "+" : "−") + Math.abs(p.gain));
    if (p.shield) parts.push("护盾 +" + p.shield);
    if (card.clearShield) parts.push("护盾清零");
    if (p.sanity) parts.push("心态 −" + p.sanity);
    if (card.cash) parts.push("自由资金 −¥" + card.cash);
    if (p.weaken) parts.push("压力 −" + p.weaken);
    if (pulled) parts.push("抽 " + pulled + " 张");
    if (card.kind === "curse") parts.push("本场移除");
    b.lastPlay = {item, parts};
    log(b, "打出「" + title(item) + "」，" + parts.join("，") + "。", "队长", "player");
    if (RMStore.checkEnd(run)) return true;
    phaseCheck(b, random);
    if (b.sanity <= 0) settle(run, "fail");
    else if (b.persuade >= bosses[b.bossId].goal) settle(run, "major");
    return true;
  }

  function endTurn(run, random = Math.random) {
    const b = run.battle;
    if (run.scene !== "card" || !b || b.result) return false;
    const boss = bosses[b.bossId], attack = pressure(run);
    let damage = 0, loss = 0;
    for (const item of b.hand) {
      const card = face(item);
      damage += card.endDmg || 0;b.nextEnergyCost+=card.endEnergy||0;
      loss += (card.endLoss || 0) + (b.phaseTwo && card.kind === "curse" ? boss.phaseCurseLoss || 0 : 0);
    }
    b.persuade = Math.max(0, b.persuade - loss);
    if (damage || loss) log(b, "手牌隐患爆发，心态 −" + damage + "，进度 −" + loss + "。");
    const blocked = Math.min(b.shield, attack.hit);
    b.sanity = Math.max(0, b.sanity - damage - attack.hit + blocked - attack.pierce);
    log(b, "压力 " + attack.hit + "，护盾挡下 " + blocked + "。" + (attack.pierce ? "追问穿透护盾，额外损失 "+attack.pierce+" 心态。" : ""), boss.name, "dean");
    b.discard.push(...b.hand.splice(0));
    if (b.sanity <= 0) settle(run, "fail");
    else if (b.turn >= boss.actions.length) settle(run, b.persuade >= boss.goal * 0.72 ? "compromise" : "fail");
    else {
      b.turn++;
      startTurn(b, random);
      if(callout(run))log(b,callout(run)+" 本轮穿透 +3。",boss.name,"dean");
    }
    return true;
  }

  function leave(run) {
    if (run.scene !== "card" || !run.battle?.result) return false;
    run.battle = null;
    run.activeCardEncounter = null;
    run.paused = false;
    run.scene = "lab";
    return true;
  }

  window.RMCard = {face,callout,cards, bosses, start, title, inspectCard, pressure, play, endTurn, leave};
})();
