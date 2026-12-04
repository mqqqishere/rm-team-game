(() => {
  "use strict";
  const SWATCHES = [
    { hex: "#20C9A6", name: "实验室青" },
    { hex: "#E58A3A", name: "火花橙" },
    { hex: "#9B6BFF", name: "超电紫" },
    { hex: "#D4C93B", name: "封条黄" },
    { hex: "#49B6FF", name: "天蓝" },
    { hex: "#FF3046", name: "装甲红" },
    { hex: "#2F7BFF", name: "装甲蓝" },
    { hex: "#D8DDE6", name: "原铝白" }
  ];

  const ORIGINS = RMData.origins;
  const DIMS = [
    { key: "budget", name: "初始经费" },
    { key: "scale",  name: "实验室规模" },
    { key: "oldeng", name: "老登经验" },
    { key: "vibe",   name: "团队氛围" },
    { key: "school", name: "学校关系" }
  ];

  const previous = RMStore.loadRun();
  const meta = RMStore.loadMeta();
  const season = meta.seasonNumber + " 赛季";
  const firstCar = meta.garage[0];
  let selectedCar = firstCar || null;
  let allocations = null; 
  let customAllocation = false;
  const dynasty=meta.activeDynasty;
  const dimsNow = () => Object.fromEntries(DIMS.map((d,i)=>[d.key,(dynasty?dynasty.dims[d.key]:getOrigin().stats[i])+state.bonus[i]]));
  const state = {
    teamName: "炼钢厂",
    teamColor: "#20C9A6",
    originId: "grind",
    bonus: [0, 0, 0, 0, 0],
    inheritHero: true,
    drawn: false,
    drawCount: 0,
    rules: []
  };

  if(dynasty){
    state.originId=dynasty.originId;
    const note=document.getElementById('dynastyNote');
    note.hidden=false;note.querySelector('p').textContent=dynasty.lastOutcomeSummary;
    note.querySelector('button').onclick=()=>{
      if(confirm('解散当前延续战队，重新选择出身和加点？历届战绩、车库和成就仍保存在队史。')){
        const m=RMStore.loadMeta();m.activeDynasty=null;RMStore.saveMeta(m);location.reload();
      }
    };
  }
  state.teamName = dynasty?.teamName || previous?.teamName || "炼钢厂";
  state.teamColor = dynasty?.teamColor || meta.teamColor || previous?.teamColor || "#20C9A6";
  state.inheritHero = Boolean(selectedCar);
  document.querySelector(".page-title .px").textContent=season;
  const getOrigin = () => ORIGINS.find(o => o.id === state.originId);
  const pointsLeft = () => (dynasty?.rebuildsGranted??2) - state.bonus.reduce((a, b) => a + b, 0);
  const field=id=>document.getElementById(id);
  const mode=()=>selectedCar?field('carMode').value:'none';
  const retained=()=>mode()==='keep'?selectedCar:null;
  const calcMoney=()=>RMStore.budget(dimsNow(),selectedCar)+(mode()==='parts'?600:mode()==='sell'?1400:0)-meta.labHeirlooms.length*150+(dynasty?.pendingReliefPack&&field('relief').value==='cash'?800:0);
  const moves=()=>state.bonus.reduce((n,x)=>n+Math.max(0,-x),0);
  field('reliefRow').hidden=!dynasty?.pendingReliefPack;field('cleanRow').hidden=!dynasty?.canCleanse||dynasty.champClearedDebuff;
  field('legacyInfo').textContent='知识库 Lv.'+meta.knowledgeBase.level+' · '+meta.knowledgeBase.xp+' XP。校友 '+meta.alumni.map(a=>a.name).join('、')+'。固定资产 '+meta.labHeirlooms.length+' 件，每件校准 ¥150。';
  field('teamInput').readOnly=Boolean(dynasty);
  field('cleanse').onchange=()=>renderDims();
  field('relief').onchange=()=>renderMoneyAndSummary();
  field('carMode').onchange=()=>setCar(meta.garage.find(c=>c.id===selector.value));

  /* ---------- 绘制左侧巨幅像素形象墙 ---------- */
  function drawBanner() {
    const c = document.getElementById("bannerCanvas");
    const w = 128, h = 58;
    c.width = w; c.height = h;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    const T = state.teamColor;
    const Td = RMPixel.shade(T, -0.35);
    const Tl = RMPixel.shade(T, 0.25);

    // 铝合金挂杆
    g.fillStyle = "#8A93A3"; g.fillRect(8, 3, 112, 2);
    g.fillStyle = "#4A5262"; g.fillRect(10, 5, 108, 1);

    // 垂挂队旗主体
    g.fillStyle = T; g.fillRect(14, 6, 100, 38);
    g.fillStyle = Tl; g.fillRect(14, 6, 100, 2);
    g.fillStyle = Td; g.fillRect(14, 42, 100, 2);
    // 旗底燕尾三角形
    for (let i = 0; i < 50; i++) {
      const drop = Math.floor(i / 4);
      g.fillStyle = T;
      g.fillRect(14 + i, 44, 1, drop);
      g.fillRect(113 - i, 44, 1, drop);
      g.fillStyle = Td;
      g.fillRect(14 + i, 44 + drop, 1, 1);
      g.fillRect(113 - i, 44 + drop, 1, 1);
    }

    // 旗面内队徽 + 队名（高对比底托）
    g.fillStyle = "rgba(20, 24, 32, 0.78)";
    g.fillRect(18, 10, 92, 28);
    g.fillStyle = "rgba(238, 240, 236, 0.28)";
    g.fillRect(18, 10, 92, 1);
    g.drawImage(RMPixel.badge(T), 22, 15);

    g.fillStyle = "#EEF0EC";
    g.font = '900 12px "Noto Sans SC", sans-serif';
    g.textBaseline = "middle";
    const title = (state.teamName || "炼钢厂").slice(0, 7);
    g.fillText(title, 43, 19);
    g.fillStyle = "#AEB5C0";
    g.font = '12px "Fusion Pixel", monospace';
    g.fillText(season, 43, 32);
  }

  function renderSprites() {
    RMPixel.setTeamColor(state.teamColor);
    document.getElementById("teamDot").style.background = state.teamColor;
    document.getElementById("previewTitle").textContent = `${state.teamName || "炼钢厂"} ${season}`;

    // 12x 放大队员
    const member = RMPixel.person("front", { team: state.teamColor, hair: RMPixel.HAIR[2], skin: RMPixel.SKIN[0] });
    RMPixel.blit(document.getElementById("memberCanvas"), member, 12);

    // 6x 放大队徽
    RMPixel.blit(document.getElementById("badgeCanvas"), RMPixel.badge(state.teamColor), 6);

    // 4x 放大老车英雄
    const bayWrap = document.getElementById("bayWrap");
    const bayEmpty = document.getElementById("bayEmpty");
    const robotCv = document.getElementById("robotCanvas");
    const bayCap = document.getElementById("bayCap");
    if (state.inheritHero) {
      bayWrap.classList.remove("empty");
      bayEmpty.hidden = true;
      robotCv.hidden = false;
      bayCap.textContent = "退役老车「" + selectedCar.name + "」";
      const off = document.createElement("canvas");
      off.width = 36; off.height = 24;
      const og = off.getContext("2d");
      RMPixel.drawRobot(og, 3, 2, { type: selectedCar.routeId === "hero" ? "hero" : selectedCar.routeId === "vision" ? "sentry" : "infantry", led: "red", team: state.teamColor, frame: 0 });
      RMPixel.blit(robotCv, off, 4);
    } else {
      bayWrap.classList.add("empty");
      bayEmpty.hidden = false;
      robotCv.hidden = true;
      bayCap.textContent = "零继承工位";
    }
    drawBanner();
  }

  /* ---------- 色块渲染 ---------- */
  const swatchGrid = document.getElementById("swatchGrid");
  function renderSwatches() {
    const isPreset = SWATCHES.some(s => s.hex.toLowerCase() === state.teamColor.toLowerCase());
    swatchGrid.innerHTML = SWATCHES.map(s => `
      <button type="button" class="swatch" role="radio"
        aria-label="${s.name}" title="${s.name}"
        aria-checked="${s.hex.toLowerCase() === state.teamColor.toLowerCase()}"
        data-hex="${s.hex}" style="background:${s.hex}"></button>
    `).join("") + `
      <label class="swatch-custom" title="自定义颜色" style="${!isPreset ? "border-color:#EEF0EC;box-shadow:inset 0 0 0 2px " + state.teamColor : ""}">
        <span>自选</span>
        <input type="color" id="colorPicker" value="${state.teamColor}">
      </label>`;

    swatchGrid.querySelectorAll(".swatch").forEach(btn => {
      btn.addEventListener("click", () => {
        state.teamColor = btn.dataset.hex;
        renderSwatches();
        renderSprites();
      });
    });
    document.getElementById("colorPicker").addEventListener("input", e => {
      state.teamColor = e.target.value;
      renderSwatches();
      renderSprites();
    });
  }

  /* ---------- 出身模板 ---------- */
  const originList = document.getElementById("originList");
  function renderOrigins() {
    originList.innerHTML = ORIGINS.map(o => `
      <button type="button" class="origin" role="radio"
        ${dynasty?"disabled":""} aria-checked="${o.id === state.originId}" data-id="${o.id}">
        <strong>${o.name}</strong>
        <span class="tag-line">${o.tag}</span>
        <p>${o.desc}</p><small class="soul-plus">增益 · ${o.buff}</small><small class="soul-minus">减益 · ${o.debuff}</small>
      </button>
    `).join("");
    originList.querySelectorAll(".origin").forEach(btn => {
      btn.addEventListener("click", () => {
        state.originId = btn.dataset.id;
        state.bonus = [0, 0, 0, 0, 0];
        document.getElementById("previewOriginTag").textContent = getOrigin().name;
        renderOrigins();
        renderDims();
        renderMoneyAndSummary();
      });
    });
  }

  /* ---------- 五维自由加点 ---------- */
  const dimList = document.getElementById("dimList");
  function renderDims() {
    const o = getOrigin();
    const left = pointsLeft();
    const ptsBadge = document.getElementById("ptsBadge");
    ptsBadge.textContent = dynasty ? "成长 "+left+" 点 · 可转调 "+(dynasty.reallocationsGranted-moves())+" 次" : left > 0 ? `剩余 ${left} 点` : "已分配完";
    ptsBadge.classList.toggle("ready", left === 0);

    const p=dimsNow();
    const detail={budget:'基础 ¥'+(4000+1400*p.budget)+' · 采购省 '+Math.min(18,2*p.budget)+'%',
      scale:(10+2*p.scale-(state.originId==='geek'&&!dynasty?.champClearedDebuff&&!field('cleanse').checked?2:0))+' 工位 · '+(8+p.scale)+' 人 · '+RMStore.maxFacilities(p.scale)+' 槽'+(p.scale>=6?' · 设备九折':''),
      oldeng:'研发 +'+6*p.oldeng+'% · 初始文档 '+Math.min(75,10+7*p.oldeng+((meta.knowledgeBase.level+(state.originId==='dynasty'?1:0))>=1?10:0))+' · 红包 +¥'+80*p.oldeng+(p.oldeng>=5?'，可掉券':'')+' · 事故率 −'+p.oldeng*3+'% · 重构 '+(Math.max(.2,.55-.04*p.oldeng)*((meta.knowledgeBase.level+(state.originId==='dynasty'?1:0))>=2?.85:1)).toFixed(2)+' 月',
      vibe:'红线 '+(84+Math.round(1.5*p.vibe)+(state.originId==="chill"?5:0))+'°C · 升温 −'+4*p.vibe+'% · 效率 +'+2*p.vibe+' · 退队率 −'+7*p.vibe+'% · 夜宵 ¥'+Math.max(150,400-25*p.vibe),
      school:'驳回 −'+6*p.school+'% · 学院每次补贴 ¥'+Math.max(0,350*(p.school-4))+' · 答辩起手 '+(2*(p.school-3))+' · 减压 '+Math.floor(p.school/3)+' · 人脉 +'+15*p.school+'%'+(p.school>=7?' · 可免一次封条':'')};
    dimList.innerHTML = DIMS.map((d, i) => {
      const base = dynasty ? dynasty.dims[d.key] : o.stats[i];
      const add = state.bonus[i];
      const total = base + add;
      const segs = Array.from({ length: 10 }, (_, k) => {
        if(k>=total)return "<i></i>";
        if (k < base) return '<i class="base"></i>';
        if (k < total) return '<i class="bonus"></i>';
        return "<i></i>";
      }).join("");
      return `
        <div class="dim-row">
          <span class="dim-label" title="${detail[d.key]}">${d.name}<small class="dim-help">${detail[d.key]}</small></span>
          <div class="seg">${segs}</div>
          <span class="dim-val num">${total}</span>
          <div class="dim-ctrl">
            ${dynasty ? '<small>'+(dynasty.previousDims?.[d.key] ?? base)+' → '+base+'</small>' : ''}
            <button type="button" class="dim-btn" data-i="${i}" data-d="-1" aria-label="减少${d.name}" ${(total<=1||(add<=0&&(!dynasty||moves()>=dynasty.reallocationsGranted))) ? "disabled" : ""}>−</button>
            <button type="button" class="dim-btn" data-i="${i}" data-d="1" aria-label="增加${d.name}" ${left <= 0 || total >= RMStore.limitDim(state.originId,d.key) ? "disabled" : ""}>+</button>
          </div>
        </div>`;
    }).join("");

    dimList.querySelectorAll(".dim-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.i, d = +btn.dataset.d;
        const base = dynasty?dynasty.dims[DIMS[i].key]:getOrigin().stats[i];
        if (d > 0 && pointsLeft() > 0 && base + state.bonus[i] < RMStore.limitDim(state.originId,DIMS[i].key)) state.bonus[i]++;
        if (d < 0 && base+state.bonus[i]>1&&(state.bonus[i]>0||dynasty&&moves()<dynasty.reallocationsGranted)) state.bonus[i]--;
        renderDims();
        renderMoneyAndSummary();
      });
    });
  }

  /* ---------- 老车与规则抽取 ---------- */
  const selector=document.getElementById("garageSelect");
  for (const c of meta.garage) selector.add(new Option(c.name+" · "+c.rankTag,c.id));
  selector.disabled=!meta.garage.length;
  const optInherit=document.getElementById("optInherit"), optScratch=document.getElementById("optScratch");
  function setCar(c) {
    selectedCar=c; state.inheritHero=Boolean(retained());field('carMode').disabled=!c;
    field('partsRow').hidden=mode()!=='parts';field('gene').replaceChildren();
    const geneNames={double_brush_ok:'连续运行验证',gnd_isolated:'电源隔离验证',uart_dma_ok:'裁判串口验证',ekf_calibrated:'场地标定记录',fps120_ok:'实时视觉验收',can_terminated_ok:'总线联调记录',low_exposure_ok:'场馆照明验收'};
    for(const k of c?.techGenes||[])field('gene').add(new Option(geneNames[k]||k,k));
    if(!field('gene').options.length)field('gene').add(new Option('无可拆技术记录',''));
    optInherit.disabled=!meta.garage.length;
    optInherit.setAttribute("aria-checked",String(Boolean(c)));
    optScratch.setAttribute("aria-checked",String(!c));
    const offer=meta.garage.find(x=>x.id===selector.value);
    if(offer){
      const inherited=Math.floor(offer.inheritPts*(offer.docScore<45?.5:1));
      optInherit.querySelector("b").textContent=(mode()==="parts"?"拆解":mode()==="sell"?"变卖":"沿用")+"退役老车「"+offer.name+"」";
      optInherit.querySelector(".px").textContent=RMStore.routeSpecs.find(r=>r.id===offer.routeId).name+" +"+Math.floor(offer.inheritPts*(offer.docScore<45?.5:1))+" 分 · 第 "+offer.generation+" 代";
      optInherit.querySelector("p").textContent=mode()==='parts'?'拆出一项已验证技术和一张企业券，另获 ¥600。原车退出车库。':mode()==='sell'?'整车退出车库，变卖收入 ¥1,400。':offer.rankTag+'。继承 '+inherited+' 分，操作手 +'+(6*offer.generation)+'，专项造价省 ¥'+offer.costDiscount.toLocaleString()+'。文档 '+Math.floor(offer.docScore)+(offer.docScore<45?'，传承分减半并带入无文档技术债。':offer.carriesLegacyDebt?'，带入未结文档债。':'。');
    }
    renderSprites(); renderMoneyAndSummary();
  }
  selector.addEventListener("change",()=>setCar(meta.garage.find(c=>c.id===selector.value)));
  optInherit.addEventListener("click",()=>setCar(meta.garage.find(c=>c.id===selector.value)));
  optScratch.addEventListener("click",()=>setCar(null));
  function fundingPanel(){
    const total=calcMoney(), list=RMStore.routeSpecs;
    if(!customAllocation || !allocations) allocations=RMStore.recommended(dimsNow(),retained());
    let sum=Object.values(allocations).reduce((a,b)=>a+b,0);
    // 切换到较低预算时，按比例缩减手动拨款；保留玩家已有偏好。
    if(sum>total){for(const r of list) allocations[r.id]=Math.floor(allocations[r.id]*total/sum/500)*500;}
    sum=Object.values(allocations).reduce((a,b)=>a+b,0);
    const free=total-sum;
    document.getElementById("freeAmount").textContent=free.toLocaleString("zh-CN");
    document.getElementById("cashWarn").hidden=free>=2500;
    for(const r of list){
      const row=document.getElementById("fund-"+r.id);
      const amount=allocations[r.id],cost=RMStore.cost(r.id,retained()),ratio=amount/cost;
      row.querySelector("output").textContent=amount.toLocaleString("zh-CN");
      row.querySelector(".allocation-tier").textContent=amount===0?"断粮慢爬":ratio<.55?"抠门省料":ratio<1.15?"标准立项":ratio<1.65?"加急外发":"钞能力梭哈";
      row.querySelector(".ref-cost").textContent="参考 ¥"+cost.toLocaleString()+(state.rules.some(rule=>rule.difficultyRoute===r.id)?" · 本季需额外验收":"");
      row.querySelector("[data-delta='-500']").disabled=amount<500;
      row.querySelector("[data-delta='500']").disabled=free<500;
    }
  }
  const funds=document.getElementById("funds");
  for(const r of RMStore.routeSpecs){
    const row=document.createElement("div"); row.className="allocation-row";row.id="fund-"+r.id;
    row.innerHTML='<div><strong></strong><small class="ref-cost"></small></div><span class="allocation-tier px"></span><div class="allocation-controls"><button class="dim-btn" data-delta="-500">−</button><output class="money num"></output><button class="dim-btn" data-delta="500">+</button></div>';
    row.querySelector("strong").textContent=r.name;
    row.querySelectorAll("button").forEach(btn=>{
      const delta=Number(btn.dataset.delta);
      btn.setAttribute("aria-label",(delta>0?"增加":"减少")+r.name+"专项拨款五百元");
      btn.addEventListener("click",()=>{allocations[r.id]+=delta;customAllocation=true;fundingPanel();});
    });funds.append(row);
  }
  document.getElementById("fundReset").onclick=()=>{customAllocation=false;fundingPanel();};

  function drawRules(animate = true) {
    state.drawCount++;
    state.drawn = true;
    const pool=RMData.rules.slice();
    state.rules=[pool.splice(Math.floor(Math.random()*pool.length),1)[0],pool.splice(Math.floor(Math.random()*pool.length),1)[0]];
    const grid = document.getElementById("rulesGrid");
    grid.innerHTML = state.rules.map((r, idx) => `
      <article class="rule-card paper ${animate ? "anim" + (idx ? " anim-2" : "") : ""}">
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
      </article>
    `).join("");
    document.getElementById("drawLabel").textContent = "重抽本赛季规则";
    renderMoneyAndSummary();
  }
  document.getElementById("btnDraw").addEventListener("click", () => drawRules(true));

  function renderMoneyAndSummary() {
    const m = calcMoney().toLocaleString("en-US");
    document.getElementById("topMoney").textContent = m;
    document.getElementById("mobileMoney").textContent = m;
    const o = getOrigin();
    const summary=document.getElementById("launchSummary");
    summary.replaceChildren();
    for(const [label,value] of [["战队",state.teamName],["出身",o.name],["继承",selectedCar?.name || "从零手搓"],["规则",state.drawn?"已抽 2 条":"开局抽取"]]){
      const part=document.createElement("span"), strong=document.createElement("strong");
      part.append(label+" ");strong.textContent=value;part.append(strong);summary.append(part);
    }
    fundingPanel();
  }

  document.getElementById("teamInput").value = state.teamName;
  document.getElementById("teamInput").addEventListener("input", e => {
    state.teamName = e.target.value.trim() || "炼钢厂";
    renderSprites();
    renderMoneyAndSummary();
  });

  document.getElementById("btnStart").addEventListener("click", () => {
    if (!state.drawn) drawRules(false);
    const existing=RMStore.loadRun();
    if(existing && !existing.ending && !confirm("新赛季会替换「"+existing.teamName+"」的当前赛季存档。开始新赛季吗？")) return;
    if(existing?.ending && !existing.retiredCarId && !confirm("上一季的退役车还没入库。跳过入库，开始新赛季吗？")) return;
    const run=RMStore.createRun({teamName:state.teamName,teamColor:state.teamColor,originId:state.originId,dims:dimsNow(),carId:selectedCar?.id,carMode:mode(),gene:field("gene").value,voucher:field("voucher").value,relief:field("relief").value,cleanse:field("cleanse").checked,rules:state.rules,allocations});
    const latest=RMStore.loadMeta();latest.teamColor=state.teamColor;RMStore.saveMeta(latest);
    RMStore.goto(run);
  });

  // 初始化
  renderSwatches();
  renderOrigins();
  renderDims();
  renderSprites();
  renderMoneyAndSummary();
  document.getElementById("previewOriginTag").textContent=getOrigin().name;
  setCar(selectedCar);
})();
