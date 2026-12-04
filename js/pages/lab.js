(() => {
  "use strict";
  const state=RMStore.loadRun();
  if(!state){location.replace("index.html");return;}
  if(state.scene!=="lab"){RMStore.goto(state);return;}
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const money=n=>Math.round(n).toLocaleString("zh-CN");
  const pct=m=>m/12*100+"%";
  const months=["9月","10月","11月","12月","1月","2月","3月","4月","5月","6月","7月","8月"];
  const sprite=g=>RMPixel.person("front",{team:state.teamColor,hair:RMPixel.HAIR[g.hair],skin:RMPixel.SKIN[g.hair%3]});
  const toast=t=>{document.querySelector(".toast")?.remove();const el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.textContent=t;document.body.append(el);setTimeout(()=>el.remove(),2800);};
  let leaving=false;
  function save(){
    RMStore.saveRun(state);
  }
  function changed(){
    RMSim.syncRoutes(state);RMStore.checkEnd(state);RMStore.checkAchievements(state);
    save();if(state.scene!=="lab"){if(!leaving){leaving=true;RMStore.goto(state);}return;}render();
  }
  function action(fn,yes,no){
    if(leaving) return;
    if(!fn()){toast(no);return;}if(yes)toast(yes);changed();
  }
  function openChat(open){
    $("chat").classList.toggle("open",open);$("chatHead").setAttribute("aria-expanded",String(open));
  }
  RMPixel.setTeamColor(state.teamColor);
  RMPixel.blit($("badge"),RMPixel.badge(state.teamColor),2);
  $("teamName").textContent=state.teamName;document.querySelector(".team .px").textContent=state.seasonLabel;
  $("chatTitle").textContent=state.teamName+" "+state.seasonLabel+"群";
  document.querySelector(".rules").innerHTML=state.rules.map(r=>'<span class="rule" title="'+esc(r.desc)+'"><span class="lightbars"></span>'+esc(r.title)+'</span>').join("");
  let openSquad=null,groupSignature="";
  const panelPlan=$('planningPanel'),planBody=$('planningBody');
  const modes={focus:'主攻',parallel:'并行',idle:'挂机',abandoned:'已弃'};
  function plan(title){$('planningTitle').textContent=title;planBody.replaceChildren();if(!panelPlan.open)panelPlan.showModal();}
  function note(line){const p=document.createElement('p');p.textContent=line;planBody.append(p);}
  function option(label,fn,disabled=false){const b=document.createElement('button');b.className='btn-machine';b.textContent=label;b.disabled=disabled;b.onclick=fn;planBody.append(b);}
  $('closePlan').onclick=()=>panelPlan.close();
  function routePlan(r){
    plan(r.name);note(modes[r.mode]+' · '+Math.floor(r.pts)+' 分 · '+RMEng.labels[RMEng.grade(r.pts)]+' · 第 '+r.gen+' 代。专项剩余 ¥'+money(r.poolRemaining)+'。车体在 40 分做方案评审，110 分可以迭代二代。');
    const done=fn=>()=>{if(fn()){panelPlan.close();changed();}};
    option('设为主攻',done(()=>RMSim.focus(state,r.id)),r.focus || r.mode==='abandoned');
    const others=state.routes.filter(x=>x.mode==='parallel');
    if(r.mode==='idle' && others.length===2){
      for(const old of others)option('替换并行 · '+old.name,done(()=>{RMSim.scheduleRoute(state,old.id,'idle');return RMSim.scheduleRoute(state,r.id,'parallel');}));
    }else option('设为并行',done(()=>RMSim.scheduleRoute(state,r.id,'parallel')),r.mode!=='idle');
    option('降为挂机',done(()=>RMSim.scheduleRoute(state,r.id,'idle')),r.mode!=='parallel');
    const refund=RMSim.salvageValue(r);
    option('停项拆解 · 回收 ¥'+money(refund),done(()=>confirm('永久停掉'+r.name+'？退回剩余专项的 60% 加残值，共 ¥'+money(refund)+'。此后不再计分。') && RMSim.abandon(state,r.id)),r.focus||r.mode==='abandoned');
  }
  function loanPanel(g){
    plan('给'+g.name+'借调一人');note('供人组需至少 4 人。两个组磨合 0.3 个月，期间效率降低 12%。');
    state.squads.filter(o=>o.id!==g.id).forEach(o=>option(o.name+' · '+o.heads+' 人',()=>{if(RMSim.lend(state,o.id,g.id)){panelPlan.close();changed();}},o.heads<4 || g.heads>2));
  }
  const nextBoss=()=>RMSim.milestones.find(m=>m[2]==='card'&&!state.triggeredMilestones.includes(m[1]));
  $('deckPreview').onclick=()=>{
    const next=nextBoss();plan('下一场卡组预览');if(!next){note('本季三场答辩和检录均已结束。');return;}
    const built=RMSynth.synthesize(state,next[1]),boss=RMData.bosses.find(b=>b.id===built.boss);
    note(boss.name+' · '+built.entries.length+' 张。'+(built.shortCrew?'缺编：首轮精力 −1。':'')+(built.removed?'示波器已抵消一张本场隐患。':''));
    const counts=new Map();
    for(const t of built.entries){
      const card=t.face||RMData.cards.find(c=>c.id===t.id);const name=t.variant==='cap'?'超电超限 2200J':t.variant==='size'?'尺寸超标 3mm':card.title;
      const row=counts.get(name)||{card,n:0};row.n++;counts.set(name,row);
    }
    for(const [name,{card,n}] of counts){const p=document.createElement('div'),small=document.createElement('small');p.className='deck-line';p.textContent=name+' ×'+n;small.textContent=card.desc;p.append(small);planBody.append(p);}
  };
  $('workMode').onclick=()=>{
    const mode=state.stopMode==='push'?'rest':'push';
    if(mode==='push' && !confirm('强行复工会升温、增加挂科风险并降低效率，打断已承诺的停工还会违约。继续吗？'))return;
    RMSim.setStop(state,mode);changed();
  };
  const groupNodes=state.squads.map(g=>{
    const el=document.createElement("div");el.className="squad";
    el.innerHTML='<canvas class="pixel" aria-hidden="true"></canvas><h3><button class="group-toggle" aria-expanded="false">'+esc(g.name)+'<small>组长 '+esc(g.leader)+'</small></button></h3><span class="heads"></span><div class="traits">'+g.traits.map(t=>'<span class="trait '+(t.good?"":"bad")+'">'+esc(t.label)+'</span>').join("")+'</div><div class="meters"><div class="seg" title="研发效率">'+('<i></i>'.repeat(10))+'<span class="pct"></span></div><div class="temp"><span class="bulb"></span><span class="label"></span></div></div><div class="group-tools" hidden><button class="btn-machine meal">夜宵 ¥400</button><select aria-label="要清除的诅咒"></select><button class="btn-machine refactor">重构 ¥200</button><button class="btn-machine lend">借调人手</button><small></small></div>';
    $("squadList").append(el);RMPixel.blit(el.querySelector("canvas"),sprite(g),3);
    el.addEventListener("click",e=>{
      if(e.target.closest(".group-tools"))return;
      openSquad=openSquad===g.id?null:g.id;renderGroups();
    });
    el.querySelector(".meal").onclick=()=>action(()=>RMSim.meal(state,g.id),"夜宵送到了。","自由资金不足，或大家已经休息好了。");
    el.querySelector(".refactor").onclick=()=>action(()=>RMSim.refactor(state,g.id,el.querySelector("select").value),"组长已开始重构。","请先选一张诅咒，检查自由资金和重构排期。");
    el.querySelector(".lend").onclick=()=>loanPanel(g);
    return el;
  });
  function renderGroups(){
    const curses=JSON.stringify(state.deck.curses);
    state.squads.forEach((g,i)=>{
      const el=groupNodes[i],eff=Math.round(RMSim.effectiveEff(state,g)),temp=Math.round(g.temp);
      el.classList.toggle("hot",g.temp>=85);el.querySelector(".heads").textContent=g.heads+" 人 · 风险 "+Math.round(g.gpaRisk);
      el.querySelector(".temp .label").textContent=temp+"°C"+(g.temp>=85?" 过热":"");
      el.querySelector(".bulb").style.setProperty("--h",temp+"%");
      el.querySelector(".pct").textContent="效率 "+eff+"%";
      el.querySelectorAll(".seg i").forEach((bar,j)=>bar.classList.toggle("on",j<Math.round(eff/10)));
      const tools=el.querySelector(".group-tools");tools.hidden=g.id!==openSquad;
      el.querySelector(".group-toggle").setAttribute("aria-expanded",String(!tools.hidden));
      const select=el.querySelector("select");
      if(groupSignature!==curses){
        const selected=select.value;
        select.replaceChildren();
        for(const id of [...new Set(state.deck.curses)]){
          const opt=document.createElement("option");opt.value=id;
          opt.textContent=(RMEvents.cardNames[id]||id)+" ×"+state.deck.curses.filter(c=>c===id).length;select.add(opt);
        }
        if(state.deck.curses.includes(selected))select.value=selected;
      }
      el.querySelector(".lend").disabled=g.heads>2;
      const busy=g.refactorUntilMonth>state.monthFloat;
      select.hidden=!state.deck.curses.length;
      el.querySelector(".refactor").disabled=busy||!state.deck.curses.length||state.freeCash<(state.originId==="geek"?0:200);
      el.querySelector(".meal").disabled=state.freeCash<RMEng.mealCost(state)||g.temp<=20;
      el.querySelector(".meal").textContent="夜宵 ¥"+RMEng.mealCost(state);el.querySelector(".refactor").textContent="重构 ¥"+(state.originId==="geek"?0:200);
      tools.querySelector("small").textContent=busy?"重构中，剩 "+((g.refactorUntilMonth-state.monthFloat)*4).toFixed(1)+" 周":!state.deck.curses.length?"牌库清爽，暂无诅咒":"重构需 "+RMSim.refactorTime(state).toFixed(2)+" 个月，期间效率降低 35%";
    });groupSignature=curses;
  }
  const area=$("trackArea");
  $("months").innerHTML=months.map(m=>"<span>"+m+"</span>").join("");
  area.insertAdjacentHTML("beforeend",'<div class="gridlines">'+"<i></i>".repeat(12)+'</div><div class="band" style="left:'+pct(4.45)+';width:'+pct(1.2)+'"><span>期末周 + 寒假</span></div>');
  const labels=new Set(["recruit","exam","pr","dean","qualification","regional","revival","national"]);
  for(const [at,id,kind,name,short] of RMSim.milestones.filter(m=>labels.has(m[1]))){
    const marker=document.createElement("div");marker.className="milestone"+(id==="national"?" final":"")+(["recruit","qualification","regional","national"].includes(id)?" keep":"");
    marker.style.left=pct(at);marker.title=name;
    marker.innerHTML='<span class="full">'+esc(name)+'</span><span class="short">'+esc(short)+'</span>';
    area.append(marker);
  }
  function bindRoute(container,r){
    container.querySelector(".route-choice").onclick=()=>routePlan(r);
    container.querySelector(".top-up").onclick=()=>action(()=>RMSim.topup(state,r.id),"已追加 ¥500 专项拨款。","自由资金不足，或路线已经完工。");
  }
  const routeNodes=state.routes.map(r=>{
    const row=document.createElement("div"),lane=document.createElement("div");
    row.innerHTML='<span class="focus-led"></span><button class="route-choice route-name" title="调整排期或拆解">'+esc(r.name)+'</button><button class="top-up" title="从自由资金拨入专项">+¥500</button><small class="route-brief"></small>';
    lane.className="lane";lane.innerHTML='<div class="mobile-controls"><button class="route-choice mobile-name"></button><span class="mobile-budget"></span><button class="top-up">+¥500</button></div><div class="plan-bar"></div><div class="late-bar"></div><div class="real-bar"></div><div class="notches"></div><span class="pct"></span>';
    $("rowLabels").append(row);area.append(lane);bindRoute(row,r);bindRoute(lane,r);
    return {row,lane,notches:-1};
  });
  area.insertAdjacentHTML("beforeend",'<div class="today"><span>今天</span></div>');
  function renderGantt(){
    state.routes.forEach((r,i)=>{
      const o=routeNodes[i],{row,lane}=o,span=r.planEndMonth-r.startMonth;
      const level=RMEng.grade(r.pts),end=r.startMonth+span*RMEng.progress(r.pts);
      const info=modes[r.mode]+' · '+(r.mode==='abandoned'?'封存':state.engineering.frozen?'封车':(r.holdUntil||0)>state.monthFloat?'评审中':state.monthFloat<r.startMonth?'未开工':RMSim.tier(r).label)+' · ¥'+money(r.poolRemaining);
      row.classList.toggle("focus",r.focus);lane.classList.toggle("focus",r.focus);
      row.querySelector(".focus-led").className="focus-led "+(r.focus?"lightbars":"nofocus");
      row.querySelector(".route-brief").textContent=info;row.querySelector(".route-choice").setAttribute("aria-pressed",String(r.focus));
      lane.querySelector(".mobile-name").innerHTML=(r.focus?'<span class="lightbars"></span>':"")+esc(r.name);
      lane.querySelector(".mobile-name").setAttribute("aria-pressed",String(r.focus));lane.querySelector(".mobile-budget").textContent=info;
      [row,lane].forEach(v=>v.querySelector(".top-up").disabled=r.mode==="abandoned"||state.freeCash<500);
      lane.querySelector(".plan-bar").style.cssText="left:"+pct(r.startMonth)+";width:"+pct(span);
      lane.querySelector(".real-bar").style.cssText="left:"+pct(r.startMonth)+";width:"+pct(end-r.startMonth);
      lane.querySelector('.late-bar').hidden=true;
      const at=Math.min(11.5,end),label=lane.querySelector('.pct');
      label.style.left=pct(at);label.classList.toggle('on-right',at>7.7);
      if(r.recentDelta>0){o.delta=r.recentDelta;o.deltaUntil=Date.now()+650;r.recentDelta=0;}
      label.innerHTML=RMEng.labels[level]+' '+Math.floor(r.pts)+' 分'+(Date.now()<o.deltaUntil?'<em>+'+o.delta+'</em>':'');
      lane.querySelectorAll('.stage-gate').forEach(n=>n.remove());
      const limits=[0,30,70,130,200,999];
      for(const mark of [40,110].filter(n=>n>=limits[level]&&n<limits[level+1])){
        const tick=document.createElement('span');tick.className='stage-gate';tick.style.left=pct(r.startMonth+span*RMEng.progress(mark));tick.dataset.mark=mark===40?'V1':'V2';tick.title=(mark===40?'V1':'V2')+' · '+mark+' 分';lane.append(tick);
      }
      if(o.notches!==r.notches.length){
        lane.querySelector(".notches").innerHTML=r.notches.map(n=>'<div class="notch" style="left:'+pct(r.startMonth+span*n/100)+'" title="事故回退点"></div>').join("");
        o.notches=r.notches.length;
      }
    });
    area.querySelector(".today").style.left=pct(state.monthFloat);
  }
  function chatRow(entry){
    const el=document.createElement("div"),g=state.squads.find(g=>g.id===entry.who),me=entry.who==="me";
    if(!g&&!me){el.className="sys";el.textContent=entry.text;return el;}
    el.className="msg"+(me?" me":"");
    const av=document.createElement("canvas");av.className="pixel";av.width=9;av.height=9;
    av.getContext("2d").drawImage(sprite(g||state.squads[0]),0,0,9,9,0,1,9,9);el.append(av);
    el.insertAdjacentHTML("beforeend",'<div class="body"><div class="name">'+(me?"我（队长）":esc(g.leader)+"<em>"+esc(g.name)+"长</em>")+'</div><div class="text">'+esc(entry.text)+'</div></div>');
    if(entry.pic==="noodles") el.querySelector(".body").append(noodlePhoto());
    return el;
  }
  function noodlePhoto(){
    const c=document.createElement("canvas");c.className="pic";c.width=56;c.height=32;
    const g=c.getContext("2d");g.fillStyle="#2A303B";g.fillRect(0,0,56,32);g.fillStyle="#929ba6";g.fillRect(7,4,42,2);g.fillRect(7,6,2,22);g.fillRect(47,6,2,22);g.fillRect(9,26,38,2);g.fillRect(26,6,4,4);
    for(let i=0;i<145;i++){g.fillStyle=i%3?"#E58A3A":"#F2B26A";g.fillRect(14+Math.floor((Math.sin(i*.43)+1)*12),16+Math.floor((Math.cos(i*.93)+1)*4),2,1);}return c;
  }
  let lastChatKey="",lastPending=null;
  function renderChat(){
    const key=JSON.stringify([state.pendingEventId,state.chatLog.length,state.chatLog.at(-1),state.freeCash,state.deck.djiDiscountUnlocked,state.lab.facilities.length]);
    if(key===lastChatKey)return;lastChatKey=key;
    const log=$("log");log.replaceChildren();
    let lastMonth=-1;
    for(const entry of state.chatLog.slice(-36)){
      const m=Math.floor(entry.month||0);
      if(m!==lastMonth){const div=document.createElement("div");div.className="divider";div.textContent=months[m]||"赛季";log.append(div);lastMonth=m;}
      log.append(chatRow(entry));
    }
    const ev=RMEvents.eventById(state.pendingEventId);
    if(ev){
      const box=document.createElement("div");box.className="event";
      box.innerHTML='<div class="smoke"><i></i><i></i><i></i></div><div class="from">'+esc(state.squads.find(g=>g.id===(ev.id==="overheat"?state.lab.crisisSquad:ev.squad))?.name)+' · 队长拍板</div><h4>'+esc(ev.title)+'</h4><div class="choices"></div>';
      ev.choices.forEach((c,i)=>{
        const btn=document.createElement("button");btn.className="choice";btn.disabled=!RMEvents.allowed(state,c.requires)||(ev.gate==="generation"&&i===0&&state.freeCash<RMEvents.gateFee(state));
        btn.innerHTML="<b>"+esc(c.label)+"</b>"+'<span class="cost">'+c.effects.map(e=>'<span class="tag '+(e.op==="curse"?"cursed":e.op==="cash"?"cash-tag":"")+'">'+esc(RMEvents.quote(state,e,c))+'</span>').join("")+(state.freeCash+RMEvents.netCost(state,c)<0?'<span class="tag insolvent">余额不足将破产</span>':'')+(RMEvents.discount(state,c)?'<span class="tag">自动抵扣 '+RMEvents.discount(state,c).toUpperCase()+' 券</span>':'')+(ev.gate==='generation'&&i===0?'<span class="tag">本次 ¥'+RMEvents.gateFee(state)+'</span>':'')+(!btn.disabled?"":'<span class="tag">当前条件不足</span>')+"</span>";
        btn.onclick=()=>{
          if(state.pendingEventId!==ev.id||!RMEvents.resolve(state,i))return;
          if(matchMedia("(max-width:900px)").matches) openChat(false);
          changed();
        };box.querySelector(".choices").append(btn);
      });log.append(box);
      if(lastPending!==ev.id){
        openChat(true);RMAudio.play(ev.sound||"chatPing");
      }
    }
    lastPending=state.pendingEventId;
    requestAnimationFrame(()=>{log.scrollTop=log.scrollHeight;});
  }
  const panel=$("facilitiesPanel");
  const facilities=RMData.facilities.map(f=>{
    const row=document.createElement("div");row.className="facility-row";
    row.innerHTML="<div><b>"+esc(f.name)+"</b><small>"+esc(f.desc)+'</small></div><button class="btn-machine"></button>';
    $("facilitiesList").append(row);
    row.querySelector("button").onclick=()=>action(()=>RMSim.buy(state,f.id),f.name+"已到位。","自由资金不足，或设施已购入。");
    return row.querySelector("button");
  });
  const shortNames={coffee:'咖啡机',cot:'行军床',blanket:'灭火毯',scope:'示波器',printer2:'打印机'};
  const slots=RMData.facilities.map(f=>{
    const b=document.createElement('button');b.id='slot-'+f.id;b.className='slot';b.textContent=shortNames[f.id];
    b.onclick=()=>{const price=RMSim.facilityPrice(state,f);if(confirm('花 ¥'+price+' 安装'+f.name+'？'+f.desc))action(()=>RMSim.buy(state,f.id),f.name+'已安装。','自由资金或设施槽位不足。');};
    $('facilitySlots').append(b);return b;
  });
  function renderFacilities(){
    const count=state.lab.facilities.length-state.heirlooms.length,max=RMStore.maxFacilities(state.dims.scale);
    $('capacityLine').textContent='已用设备槽 '+count+' / '+max+(state.lab.sealed?' · B 区封存，暂停安装':'');
    RMData.facilities.forEach((f,i)=>{
      const bought=state.lab.facilities.includes(f.id),price=RMSim.facilityPrice(state,f);
      facilities[i].textContent=bought?'已安装':'¥'+money(price);facilities[i].disabled=bought || state.lab.sealed || count>=max || state.freeCash<price;
      slots[i].hidden=bought||count>=max||state.lab.sealed;slots[i].disabled=state.freeCash<price;slots[i].title=f.name+' · ¥'+price+' · '+f.desc;
    });
    const visitor=state.lab.oldeng.visitor||state.alumni[0];$('callOldeng').textContent='和'+visitor.name+'聊聊';document.querySelector('#oldengBubble .who').textContent=visitor.name+' · '+visitor.careerTag;
    $('callOldeng').hidden=!state.lab.oldeng.present||state.lab.sealed;
  }

  $("btnFacilities").onclick=()=>{renderFacilities();panel.showModal();};
  $("closeFacilities").onclick=()=>panel.close();
  panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();}};
  const poolCells=RMEng.pools.map((id,i)=>{
    const cell=document.createElement('span'),score=document.createElement('b'),delta=document.createElement('em');
    cell.className='pool-chip';cell.append(RMEng.names[i]+' ',score,delta);$('teamStats').append(cell);
    return {id,score,delta,last:Math.floor(state.teamStats[id]),until:0};
  });
  const origin=RMData.origins.find(o=>o.id===state.originId);
  const tag=document.createElement('button');tag.className='origin-tag';tag.title=origin.buff+' '+(state.originDebuffCleared?'':origin.debuff);tag.textContent=origin.name;tag.onclick=()=>$('soul').click();$('teamName').after(tag);
  $('soul').textContent=origin.name+' · 队魂';$('soul').onclick=()=>{plan(origin.name);note('增益 · '+origin.buff);note(state.originDebuffCleared?'冠军洗礼已解除减益。':'减益 · '+origin.debuff);};
  $('captain').onclick=()=>action(()=>RMEng.toggleCaptain(state),'队长排期已切换。','离下一次切换还有半个月冷却。');
  $('freeze').onclick=()=>action(()=>RMEng.toggleFreeze(state),'封车状态已更新。','五月解锁封车训练。');
  function render(){
    const e=state.engineering;
    $('captain').textContent='队长 · '+(state.captainMode==='pm'?'项管统筹':'亲自下场');$('captain').disabled=state.monthFloat<state.captainModeCooldownUntil;
    $('freeze').textContent=e.frozen?'解除封车':'封车训练';$('freeze').disabled=state.monthFloat<8||!!state.pendingEventId;
    $('coupons').textContent='CNC×'+state.vouchers.cnc+' PCB×'+state.vouchers.pcb+' 耗材×'+state.vouchers.filament;
    for(const cell of poolCells){
      const score=Math.floor(state.teamStats[cell.id]);if(score>cell.last){cell.delta.textContent='+'+(score-cell.last);cell.until=Date.now()+700;}
      cell.last=score;cell.score.textContent=score;cell.delta.hidden=Date.now()>cell.until;
    }
    $('engStatus').textContent='文档 '+Math.floor(e.docScore)+' · 操作手 '+Math.floor(e.pilotSync)+(state.needsRevival?' ｜ 复活赛主力：'+state.routes.filter(r=>r.mode!=='abandoned'&&RMEng.bodies.includes(r.id)).sort((a,b)=>b.pts-a.pts).slice(0,2).map(r=>r.name).join('、'):'');
    const m=Math.min(11,Math.floor(state.monthFloat)),people=RMEvents.people(state);
    $("date").textContent=months[m]+" 第"+Math.min(4,Math.floor((state.monthFloat-m)*4)+1)+"周";
    $("time").textContent="第 "+(state.dayTotal+1)+" 天";document.querySelector(".phase").textContent=({early:"秋季立项",mid:"冬季联调",winter:"期末寒假",sprint:"赛场冲刺"})[RMEvents.phaseAt(state.monthFloat)];
    $('money').textContent=money(state.freeCash);$('market').textContent='备件加急 ×'+RMStore.priceMultiplier(state.monthFloat).toFixed(2);
    const stop=RMSim.stopWindow(state),mode=state.stopMode==='push';$('workMode').hidden=!stop;$('workMode').textContent=mode?'硬肝中 · 切回停工保人':'停工保人中 · 强行复工';
    const next=nextBoss(),built=next?RMSynth.synthesize(state,next[1]):null,near=next && next[0]-state.monthFloat<=.5;
    $('bossWarning').textContent=near?next[3]+' '+Math.ceil((next[0]-state.monthFloat)*30)+'天':'下场牌库';
    $('bossWarning').classList.toggle('near',!!near);$('deck').textContent=built?.entries.length||0;$('curses').textContent=built?.entries.filter(t=>!t.face).length||0;
    document.querySelector(".people dd").textContent=people+" / "+RMEvents.capacity(state);document.querySelector(".pane-title .num").textContent=people+" 人";
    document.querySelector("#chatTitle + span").textContent=(people+1)+" 人";
    $("btnPause").textContent=state.paused?"继续":"暂停";$("btnPause").setAttribute("aria-pressed",String(state.paused));
    $("pausedFlag").hidden=!state.paused&&!state.pendingEventId;
    $("pausedFlag").querySelector(".label").textContent=state.pendingEventId?"等你拍板":"已暂停";
    $("unread").textContent=state.pendingEventId?"1 件事等你拍板":"战队群";
    $("composer").textContent=state.pendingEventId?"选一个回复，时间才会继续走":state.paused?"时间已暂停":"群聊在线 · 有事会叫你";
    document.querySelectorAll(".speed").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.speed)===state.speed)));
    renderGroups();renderGantt();renderFacilities();renderChat();
  }
  $("btnPause").onclick=()=>{if(state.pendingEventId){openChat(true);toast("先回复群里的待办。");return;}state.paused=!state.paused;changed();};
  document.querySelectorAll(".speed").forEach(b=>b.onclick=()=>{state.speed=Number(b.dataset.speed);changed();});
  $("btnSave").onclick=()=>{save();toast("已存档，下次从这里继续。");};
  $("chatHead").onclick=()=>openChat(!$("chat").classList.contains("open"));
  $("chatHead").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("chatHead").click();}};
  document.querySelectorAll(".tabs button").forEach(btn=>btn.onclick=()=>{
    document.body.dataset.tab=btn.dataset.tab;document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",String(b===btn)));
  });
  if(!state.chatLog.length)RMEvents.log(state,"各组已到位。点路线名称安排主攻、并行或停项，专项见底时可向该路线追加 ¥500。");
  RMSim.syncRoutes(state);render();
  RMLabCanvas(state,()=>{const result=RMSim.oldengClick(state);if(result){if(result.pay)RMAudio.play("coin");changed();}return result;});
  let ticks=0;
  setInterval(()=>{
    if(leaving||document.hidden||panel.open||panelPlan.open||!RMSim.tick(state))return;
    if(state.scene!=="lab"||state.pendingEventId){changed();return;}
    const recent=state.chatLog.at(-1);
    if(recent?.text.includes("牌库解锁")&&Math.abs(state.monthFloat-recent.month)<.000001)toast(recent.text);
    if(++ticks%4===0){RMStore.checkAchievements(state);save();}
    render();
  },250);
  addEventListener("pagehide",()=>{if(!leaving)save();});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&!leaving)save();});
  addEventListener("pageshow",e=>{if(e.persisted)location.reload();});
})();
