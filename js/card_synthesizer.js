/* 战前预览与正式组牌共同使用这一份资产快照。 */
(() => {
  'use strict';
  const defs=Object.fromEntries(RMData.cards.map(c=>[c.id,c]));
  const cfg=RMData.card_scenes;
  function encounter(run,id) {
    if(id!=='pr')return id;
    const mods=run.deck.nextBattleModifiers;
    if(mods.includes('audit_strict')) return 'finance';
    if(mods.includes('dean_angry')) return 'office';
    return Array.from(run.runId).reduce((n,c)=>n+c.charCodeAt(0),0)%2?'office':'finance';
  }
  function synthesize(run,encounterId){
    const boss=encounter(run,encounterId),col=cfg.bossOrder.indexOf(boss);
    const assets=[],skills=[],penalties=[];
    const name=k=>cfg.names[k][col];
    function make(id,key,changes={}){
      return {...defs[id],title:name(key),artNote:'本场材料',...changes};
    }
    const routes=run.routes.filter(r=>r.mode!=='abandoned');
    const pct=id=>routes.find(r=>r.id===id)?.pct || 0;
    for(const id of ['openSrc','quotes','pptCake','jlc','cashAdvance']){
      const face=make(id,id);
      if(id==='openSrc')face.desc='提交留档记录，推进 +4、护盾 +6。';
      if(id==='quotes')face.desc='提交完整清单，推进 +6、护盾 +5。';
      if(id==='jlc')face.desc='补齐记录，推进 +5、护盾 +4，抽 1 张。';
      if(id==='pptCake')face.desc='承诺限期补齐，推进 +10，下回合精力 −1。';
      if(id==='cashAdvance')face.desc='自由资金 −¥800，抽 2 张、护盾 +7，留下垫付欠账。';
      if(boss==='inspect' && ['quotes','jlc','cashAdvance'].includes(id))face.kind='tech';
      assets.push(face);
    }
    for(const r of routes){
      for(const tier of cfg.tiers.filter(t=>r.pct>=t.pct)){
        const gain=tier.pct===25&&r.pct>=75?11:tier.gain, shield=tier.pct===25&&r.pct>=75?4:tier.shield;
        const sanity=r.pct<40?2:0;
        skills.push(make('openSrc',r.id,{title:name(r.id)+' · '+tier.label,kind:boss==='finance'?'budget':'tech',art:({infantry:'chassis',hero:'hero',sentry:'sentry',engineer:'chassis'})[r.id]||'curve',
          cost:tier.cost,persuade:gain,shield,sanity,grade:tier.pct,artNote:Math.floor(r.pct)+'% 研发',
          desc:r.name+'完成 '+Math.floor(r.pct)+'%。推进 +'+gain+'、护盾 +'+shield+(sanity?'，首测资料不足，心态 −2。':'。')}));
      }
    }
    const evidence=[];
    if(run.inheritedCar||run.routes.some(r=>r.mode==='abandoned'))evidence.push(make('reuse','reuse',{desc:'旧件留档。推进 +4、护盾 +6，下一张技术牌推进 −3。'}));
    if(run.deck.djiDiscountUnlocked)evidence.push(make('djiDisc','djiDisc'));
    for(const id of run.lab.facilities){
      const facility=RMData.facilities.find(f=>f.id===id);
      evidence.push(make('openSrc','equipment',{title:name('equipment')+' · '+facility.name,kind:'tech',cost:1,persuade:6,shield:8,desc:'出示已购设备的使用记录，推进 +6、护盾 +8。'}));
    }
    if(run.dims.school>=3)evidence.push(make('advisor','advisor',{desc:'护盾 +5，减轻本轮压力。学校关系达到 7 时，护盾与减压效果翻倍。'}));
    if(run.squads.every(g=>g.temp<70 && g.heads>=3) && !run.ledger.quit)evidence.push(make('quotes','crew',{shield:9,desc:'五组状态良好，推进 +6、护盾 +9。'}));
    if(run.ledger.allNighters>0 || run.originId==='dynasty')evidence.push(boss==='inspect'?make('grinderFix','oath'):boss==='office'?make('performDeal','oath'):make('oath','oath'));
    skills.sort((a,b)=>b.grade-a.grade);
    const curseIds=run.deck.curses.filter(id=>defs[id]?.kind==='curse');
    if(run.squads.some(g=>g.temp>=85))penalties.push({id:'strain'});
    if(boss==='finance' && run.ledger.reimburseRejected>=2)penalties.push({id:'arrears'});
    if(boss==='inspect'){
      if(pct('supercap')<60)penalties.push({id:'overLimit',variant:'cap'},{id:'overLimit',variant:'cap'});
      if(pct('infantry')<65)penalties.push({id:'overLimit',variant:'size'});
    }
    let removed=null;
    if(run.lab.facilities.includes('scope')){
      removed=penalties.shift() || null;
      if(!removed){
        const i=curseIds.findIndex(id=>['glue','scorch6020','invoiceErr'].includes(id));
        if(i>=0) removed={id:curseIds.splice(i,1)[0]};
      }
    }
    const curses=curseIds.map(id=>({id})).concat(penalties);
    const cap=Math.max(assets.length,24-curses.length);
    const positives=assets.concat(skills,evidence).slice(0,cap);
    const repeat=positives.slice();
    while(positives.length+curses.length<18)positives.push(repeat[(positives.length-repeat.length)%repeat.length]);
    return {boss,shortCrew:run.squads.some(g=>g.heads<=1),removed,entries:positives.map(face=>({id:face.id,face})).concat(curses)};
  }
  window.RMSynth={encounter,synthesize};
})();
