(() => {
  'use strict';
  const dialog=document.getElementById('archiveDialog'), body=document.getElementById('archiveBody');
  const titles={garage:'队史车库',achieve:'RM 血泪成就图鉴',history:'历届战绩',backup:'存档管理'};
  const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node;};
  function entry(label,description,earned=false) {
    const article=document.createElement('article');article.className='archive-entry'+(earned?' earned':'');
    article.append(el('strong',label),el('p',description));body.append(article);
  }
  function download() {
    const run=RMStore.loadRun(),backup={format:'rm-team-season',version:3,meta:RMStore.loadMeta(),run};
    const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='RM战队-'+(run?.seasonLabel || '队史')+'-存档.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function validate(file) {
    const m=file?.meta,s=file?.run;
    const num=(n,lo=0,hi=1e12)=>Number.isFinite(n)&&n>=lo&&n<=hi;
    const str=t=>typeof t==='string', color=t=>/^#[\da-f]{6}$/i.test(t);
    const car=c=>c && str(c.id) && str(c.name) && RMStore.routeSpecs.some(r=>r.id===c.routeId) && num(c.bonusPct,0,100) && num(c.costDiscount);
    if(file?.format!=='rm-team-season' || ![1,2,3].includes(file.version) || ![1,2].includes(m?.version) || !num(m.seasonNumber,2027,99999)
       || !Array.isArray(m.garage) || !m.garage.every(car) || !Array.isArray(m.hallOfFame) || !m.achievements || typeof m.achievements!=='object'
       || (m.teamColor && !color(m.teamColor))) return false;
    const dynasty=m.activeDynasty;
    if(dynasty && (!str(dynasty.teamName)||!color(dynasty.teamColor)||!RMData.origins.some(o=>o.id===dynasty.originId)||!RMStore.dimIds.every(k=>Number.isInteger(dynasty.dims?.[k])&&num(dynasty.dims[k],1,10))))return false;
    if(m.version===1)RMEng.meta(m);
    if(!m.knowledgeBase||!num(m.knowledgeBase.level,0,4)||!num(m.knowledgeBase.xp,0,100)||!Array.isArray(m.alumni)||!m.alumni.length||!m.alumni.every(a=>str(a.name)&&str(a.squadId))||!Array.isArray(m.labHeirlooms)||!m.labHeirlooms.every(k=>RMEng.fixed.includes(k))||!m.garage.every(c=>num(c.inheritPts,0,999)&&num(c.generation,1)&&num(c.docScore,0,100)&&Array.isArray(c.techGenes)&&c.techGenes.every(k=>RMEng.genes.includes(k))))return false;
    if(s===null) return true;
    if([1,2].includes(s?.version)) RMStore.migrateRun(s,m);
    if(!s || s.version!==3 || !s.engineering || !num(s.engineering.docScore,0,100)||!num(s.engineering.pilotSync,0,100)||!RMEng.pools.every(k=>num(s.teamStats?.[k]))||!['cnc','pcb','filament'].every(k=>num(s.vouchers?.[k]))||!s.flags||!Array.isArray(s.heirlooms)||!Array.isArray(s.alumni)||!Array.isArray(s.eventQueue) || !['lab','card','match','report'].includes(s.scene) || !str(s.runId) || !str(s.teamName) || !color(s.teamColor)
       || !s.dims || !RMStore.dimIds.every(k=>num(s.dims[k],1,10)) || !RMData.origins.some(o=>o.id===s.originId)
       || !num(s.monthFloat,0,12.001) || !Number.isFinite(s.freeCash) || ![1,2,4].includes(s.speed)
       || !Array.isArray(s.routes) || s.routes.length!==7 || !RMStore.routeSpecs.every(r=>s.routes.some(x=>x.id===r.id && num(x.pts,0,999) && num(x.baseCost,1) && num(x.poolRemaining) && num(x.allocatedTotal) && Array.isArray(x.squadIds) && Array.isArray(x.notches) && Array.isArray(x.unlockedMilestones)))
       || !Array.isArray(s.squads) || !['mech','ctrl','hw','cv','ops'].every(id=>s.squads.some(g=>g.id===id && num(g.heads) && num(g.eff,0,100) && num(g.temp,0,100) && Array.isArray(g.traits)))
       || !s.ledger || !Array.isArray(s.ledger.notableMoments) || !s.lab?.oldeng || !Array.isArray(s.lab.facilities) || !s.deck || !Array.isArray(s.deck.curses) || !Array.isArray(s.deck.unlockedCards) || !Array.isArray(s.deck.nextBattleModifiers)
       || !['chatLog','matchHistory','rules','triggeredMilestones','usedEventIds','labDebuffs','newAchievements','earnedAchievements'].every(k=>Array.isArray(s[k]))
       || !s.rules.every(r=>RMData.rules.some(x=>x.id===r.id))) return false;
    if(s.routes.some(r=>!['focus','parallel','idle','abandoned'].includes(r.mode)) || s.routes.filter(r=>r.mode==='focus').length!==1 || s.routes.filter(r=>r.mode==='parallel').length>2)return false;
    if(s.scene==='card' && !['pr','dean','inspect'].includes(s.activeCardEncounter)) return false;
    if(s.scene==='match' && !['qualification','regional','revival','national'].includes(s.activeMatchStage)) return false;
    if(s.scene==='report' && !s.ending?.reasonCode) return false;
    const cardIds=new Set(RMData.cards.map(c=>c.id)), stages=RMData.match_pool.stages;
    if(!s.deck.curses.concat(s.deck.unlockedCards).every(id=>cardIds.has(id))) return false;
    if(!s.matchHistory.every(m=>Object.hasOwn(stages,m.stage) && num(m.score,0,100)))return false;
    if(s.battle){
      const b=s.battle, boss=RMData.bosses.find(x=>x.id===b.bossId);
      if(!boss || !Number.isInteger(b.turn) || !num(b.turn,1,boss.actions.length) || !Array.isArray(b.log) ||
         ![b.hand,b.draw,b.discard].every(p=>Array.isArray(p) && p.every(t=>t && cardIds.has(t.id)))) return false;
    }
    if(s.preflight){
      for(const [stage,p] of Object.entries(s.preflight)){
        if(!Object.hasOwn(stages,stage)||!p||!['pass','lights','tactics','done'].includes(p.step)||!Number.isInteger(p.lit)||!num(p.lit,0,4)||!Array.isArray(p.lights)||p.lights.length!==4||!p.lights.every(v=>typeof v==='boolean'))return false;
      }
    }
    if(s.matchPending && (!Object.hasOwn(stages,s.matchPending.stage) ||
       !['moments','judges','dims','danmaku'].every(k=>Array.isArray(s.matchPending[k])))) return false;
    if(s.pendingEventId && !RMData.events.some(e=>e.id===s.pendingEventId)) return false;
    return true;
  }
  function backups() {
    entry('赛季和队史一起备份','导出包含当前赛季、退役车和成就。换浏览器或搬动游戏目录时，可以用这份文件继续。');
    const buttons=document.createElement('div');buttons.className='archive-buttons';
    const exp=el('button','导出存档'),imp=el('button','导入存档'),input=document.createElement('input'),status=el('p','');
    status.setAttribute('role','status');exp.className=imp.className='btn-machine';input.type='file';input.accept='.json,application/json';input.hidden=true;
    exp.onclick=download;imp.onclick=()=>input.click();
    input.onchange=async()=>{
      const f=input.files[0];if(!f)return;
      try {
        if(f.size>4*1024*1024) throw Error();
        const data=JSON.parse(await f.text());
        const legacy=data.run?.version===1;
        if(!validate(data)) throw Error();
        if(legacy && data.run.ending && !Object.hasOwn(data.meta,'activeDynasty'))data.meta.activeDynasty=RMStore.evolve(data.run,null);
        if(!confirm('导入这份备份会替换当前赛季和队史。继续导入吗？'))return;
        const keys=['rm_game_meta_v1','rm_game_run_v1'], before=keys.map(k=>localStorage.getItem(k));
        try {
          RMStore.saveMeta(data.meta);
          if(data.run)RMStore.saveRun(data.run,true);else localStorage.removeItem(keys[1]);
        } catch(err) {
          keys.forEach((k,i)=>{if(before[i]===null)localStorage.removeItem(k);else localStorage.setItem(k,before[i]);});throw err;
        }
        location.reload();
      } catch {status.textContent='导入失败。请选择本游戏导出的完整 JSON 存档。';}
      finally{input.value='';}
    };
    buttons.append(exp,imp,input);body.append(buttons,status);
  }
  function open(kind) {
    const meta=RMStore.loadMeta();document.getElementById('archiveTitle').textContent=titles[kind];body.replaceChildren();
    if(kind==='garage') for(const c of meta.garage) entry(c.name,c.rankTag+'。传承 +'+c.inheritPts+' 分，专项造价减 ¥'+c.costDiscount+'。'+(c.defectNote||''));
    if(kind==='achieve') {
      body.append(el('p',Object.keys(meta.achievements).length+' / '+RMData.achievements.length+' 项已解锁'));
      for(const a of RMData.achievements) entry((meta.achievements[a.id]?'已解锁 · ':'待解锁 · ')+a.name,a.desc,!!meta.achievements[a.id]);
    }
    if(kind==='history') {
      if(!meta.hallOfFame.length)body.append(el('p','第一份成绩单会在本季收官时归档。'));
      meta.hallOfFame.forEach(h=>entry(h.season+' · '+h.teamName,h.originName+'，'+h.rankTitle+' ｜ 赛场评分 '+h.finalScore,h.mode==='good'));
    }
    if(kind==='backup')backups();
    if(!dialog.open)dialog.showModal();
  }
  document.querySelectorAll('[data-archive]').forEach(b=>b.onclick=()=>open(b.dataset.archive));
  document.getElementById('closeArchive').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  window.RMArchive={open,validate};
})();
