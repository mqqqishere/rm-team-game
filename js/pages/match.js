(() => {
  "use strict";
  const PORTRAITS = [
  {
    "sprite": [
      "..oooooo..",
      ".oBBBBBBo.",
      "oBBBBBBBBo",
      "osssssssso",
      "ossesessso",
      ".osssNsso.",
      ".oDDDDDDo.",
      "oDDDDDDDDo",
      "oDDWWWWDDo",
      ".oooooooo."
    ],
    "pal": {
      "o": "#141820",
      "B": "#242A36",
      "s": "#E8BA92",
      "e": "#141820",
      "N": "#A47864",
      "D": "#2E3746",
      "W": "#EEF0EC"
    }
  },
  {
    "sprite": [
      "..oooooo..",
      ".ohhhhhho.",
      "ohhhhhhhho",
      "mssssssssm",
      "msseeeessm",
      ".osssssso.",
      ".oTTTTTTo.",
      "oTTTTTTTTo",
      "oTTWWWWTTo",
      ".oooooooo."
    ],
    "pal": {
      "o": "#141820",
      "h": "#4A3222",
      "s": "#F0C8A0",
      "e": "#141820",
      "m": "#2F7BFF",
      "T": "#2A3548",
      "W": "#E9B341"
    }
  },
  {
    "sprite": [
      "..oooooo..",
      ".ohssssho.",
      "ohssssssho",
      "oggsggsggo",
      "osssssssso",
      ".ossMMsso.",
      ".oWWWWWWo.",
      ".oWWnWWWo.",
      ".oWWnWWWo.",
      ".oooooooo."
    ],
    "pal": {
      "o": "#141820",
      "h": "#2A2320",
      "s": "#E3B48C",
      "g": "#9FD0FF",
      "M": "#8A5A4A",
      "W": "#E8ECF2",
      "n": "#3A4A6E"
    }
  },
  {
    "sprite": [
      "..oooooo..",
      ".ohhhhhho.",
      "ohssssssho",
      "ossBssBsso",
      "osgssssgso",
      ".osssssso.",
      ".oCCCCCCo.",
      "oCCCCCCCCo",
      "oCCBBBBCCo",
      ".oooooooo."
    ],
    "pal": {
      "o": "#141820",
      "h": "#1E222B",
      "s": "#E8BA92",
      "B": "#141820",
      "g": "#B8DCFF",
      "C": "#EEF0EC"
    }
  }
];
  
   const run = RMStore.loadRun();
   if (run?.scene !== "match" || !RMData.match_pool.stages[run.activeMatchStage]) { RMStore.goto(run); return; }
   const pre=RMMatch.preparation(run);
   if(pre&&pre.step!=='done'&&!run.matchPending){
     const box=document.createElement('dialog');box.className='pit-dialog';document.body.append(box);
     box.addEventListener('cancel',e=>e.preventDefault());box.showModal();
     const lamps=['裁判服务器握手','灯条与急停联检','底盘供电检查','场馆视觉复测'];
     let timer;
     function renderPit(){
       clearTimeout(timer);box.replaceChildren();
       const h=document.createElement('h2');h.textContent=RMData.match_pool.stages[run.activeMatchStage].name+' · 修车区';box.append(h);
       const note=t=>{const p=document.createElement('p');p.textContent=t;box.append(p);};
       const act=k=>{if(RMMatch.prepare(run,k)){if(pre.step==='done'){location.reload();return;}renderPit();}};
       const button=(t,k,disabled=false)=>{const b=document.createElement('button');b.className='btn-machine';b.textContent=t;b.disabled=disabled;b.onclick=()=>act(k);box.append(b);};
       if(pre.step==='pass'){
         note('候场复查发现隐患，PASS 卡被撕下了。要回修车区复检吗？');
         const k=RMEng.voucher(run,['cnc','pcb','filament']);
         button(k?'用一张 '+k.toUpperCase()+' 券复检':'花 ¥350 复检','repair',!k&&run.freeCash<350);button('带战损进场','retain');
       }else{
         note('三分钟准备阶段');lamps.forEach((l,i)=>note((i>=pre.lit?'○ 待检':pre.lights[i]?'● OK':'◆ WARN')+'　'+l));
         if(pre.step==='lights')timer=setTimeout(()=>act('light'),1500);
         else{note('BO3 局间暂停 · 五秒后默认稳守。');button('更换赛用备件','service');button('押一局强攻','attack');button('稳守反击','defend');timer=setTimeout(()=>act('defend'),5000);}
       }
     }
     renderPit();return;
   }
   const result = RMMatch.enter(run);
   const config = RMData.match_pool.stages[result.stage];
   const TEAM = run.teamColor;
   RMPixel.setTeamColor(TEAM);
   document.getElementById("redTeamName").textContent = run.teamName;
   document.querySelector(".side-team.blue b").textContent = config.opponent;
   document.querySelector(".event-badge b").textContent = config.name;
   document.querySelector(".arena-tag").textContent = config.arena;
   document.getElementById("matchClock").textContent = config.clock;
   document.getElementById("nextLabel").textContent = result.end ? "生成赛季战报" : "回实验室备赛";
   RMPixel.blit(document.getElementById("redBadge"), RMPixel.badge(TEAM), 2);
   RMPixel.blit(document.getElementById("blueBadge"), RMPixel.badge("#4F7BB8"), 2);
   const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
   const DIMS = result.dims.map(d=>({...d,name:escape(d.name),rule:escape(d.rule)}));
   const MOMENTS = result.moments.map(m=>({kind:m.kind==="blunder"?"blunder":"highlight", tag:escape(m.tag),title:escape(m.title),desc:escape(m.desc)}));
   const JUDGES = result.judges.map((j,i)=>({...PORTRAITS[i],name:escape(j.name),role:escape(j.role),score:Number(j.score),quote:escape(j.quote)}));
   const DANMAKU = result.danmaku.map((d,i)=>({text:escape(d.text),cls:["gold","cyan"].includes(d.cls)?d.cls:"",top:[14,44,76,28,62,88][i],delay:i*1.7}));
   const next = document.getElementById("btnAdvance");
   next.addEventListener("click", () => {
     const current = RMStore.loadRun();
     if (current?.runId === run.runId && current?.activeMatchStage === result.stage) RMMatch.accept(current);
     RMStore.goto(current);
   });
   /* ---------- 初始化 DOM ---------- */
  const dimsList = document.getElementById("dimsList");
  dimsList.innerHTML = DIMS.map((d, i) => `
    <div class="dim-item ${d.hi ? "hi" : ""}" id="dim-${i}">
      <div class="dim-top">
        <span class="dim-name">${d.name}${d.rule ? `<span class="dim-rule">${d.rule}</span>` : ""}</span>
        <span class="dim-score num" id="dimScore-${i}">0</span>
      </div>
      <div class="dim-bar"><div class="dim-fill" id="dimFill-${i}"></div></div>
    </div>
  `).join("");

  const momentsList = document.getElementById("momentsList");
  momentsList.innerHTML = MOMENTS.map((m, i) => `
    <article class="moment ${m.kind}" id="moment-${i}">
      <div class="moment-head">
        <span class="moment-tag">${m.tag}</span>
      </div>
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
    </article>
  `).join("");

  const judgesGrid = document.getElementById("judgesGrid");
  judgesGrid.innerHTML = JUDGES.map((j, i) => `
    <article class="judge-card" id="judge-${i}">
      <div class="judge-back">
        <div class="plate-emblem">评委 ${i + 1}</div>
        <span style="font-size:13px">${j.name}</span>
        <span class="px" style="color:var(--aluminum-dim)">等待翻牌</span>
      </div>
      <div class="judge-front">
        <div class="judge-id">
          <canvas class="pixel" id="judgeArt-${i}"></canvas>
          <div>
            <b>${j.name}</b>
            <span>${j.role}</span>
          </div>
        </div>
        <div class="judge-score-row">
          <span class="px px-4 num">${j.score}</span>
          <span class="px">/ 10</span>
        </div>
        <p class="judge-quote">“${j.quote}”</p>
      </div>
    </article>
  `).join("");

  JUDGES.forEach((j, i) => {
    const spr = RMPixel.compile(j.sprite, j.pal, "judge|" + i);
    RMPixel.blit(document.getElementById(`judgeArt-${i}`), spr, 4);
  });

  /* ---------- 弹幕 ---------- */
  const dmLayer = document.getElementById("danmakuLayer");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function renderDanmaku(staticFinal) {
    const mobile = innerWidth <= 960;
    const list = (mobile && (reducedMotion || staticFinal)) ? DANMAKU.slice(0, 3) : DANMAKU;
    dmLayer.innerHTML = list.map((d, idx) => {
      if (reducedMotion || staticFinal) {
        const lefts = mobile ? [8, 48, 16] : [12, 58, 28, 68, 16, 62];
        const tops = mobile ? [10, 34, 58] : [12, 38, 66, 16, 46, 74];
        return `<span class="dm static-dm ${d.cls}" style="top:${tops[idx]}px;left:${lefts[idx]}%">${d.text}</span>`;
      }
      return `<span class="dm ${d.cls}" style="top:${Math.min(82, d.top)}px;animation-delay:-${d.delay}s">${d.text}</span>`;
    }).join("");
  }
  let danmakuOn = true;
  const btnDanmaku = document.getElementById("btnDanmaku");
  btnDanmaku.addEventListener("click", () => {
    danmakuOn = !danmakuOn;
    btnDanmaku.setAttribute("aria-pressed", danmakuOn);
    btnDanmaku.textContent = danmakuOn ? "弹幕 开" : "弹幕 关";
    dmLayer.classList.toggle("hidden", !danmakuOn);
  });

  /* ---------- 像素赛场横幅 Canvas ---------- */
  const cv = document.getElementById("arenaCanvas");
  const g = cv.getContext("2d");
  let AW = 360, AH = 78;
  function resizeArena() {
    const r = cv.parentElement.getBoundingClientRect();
    const scale = 2;
    AW = Math.max(180, Math.floor(r.width / scale));
    AH = Math.max(64, Math.floor(r.height / scale));
    cv.width = AW; cv.height = AH;
  }
  resizeArena();
  addEventListener("resize", resizeArena);

  const startTime = performance.now();
  function drawArena(now) {
    const t = reducedMotion ? 1600 : (now - startTime);
    const f = Math.floor(t / 120);
    g.imageSmoothingEnabled = false;

    // 赛场地板
    g.fillStyle = "#1B2029"; g.fillRect(0, 0, AW, AH);
    g.fillStyle = "#232935"; g.fillRect(0, 14, AW, AH - 20);
    for (let x = 0; x < AW; x += 16) {
      g.fillStyle = "#29303E"; g.fillRect(x, 14, 1, AH - 20);
    }
    for (let y = 14; y < AH - 6; y += 14) {
      g.fillStyle = "#262D3A"; g.fillRect(0, y, AW, 1);
    }

    // 中线与红蓝基地灯带
    const mid = (AW / 2) | 0;
    g.fillStyle = "#3E4756"; g.fillRect(mid, 14, 2, AH - 20);
    g.fillStyle = "#FF3046"; g.fillRect(4, 18, 2, AH - 28);
    g.fillStyle = "#2F7BFF"; g.fillRect(AW - 6, 18, 2, AH - 28);

    // 场地高地与前哨站柱
    g.fillStyle = "#3A414E"; g.fillRect(mid - 26, 22, 14, 22);
    g.fillStyle = "#4F5868"; g.fillRect(mid - 26, 22, 14, 2);
    g.fillStyle = "#3A414E"; g.fillRect(mid + 14, 19, 16, 25);
    g.fillStyle = "#4F5868"; g.fillRect(mid + 14, 19, 16, 2);

    // 红方机器人（炼钢厂）
    const rSenX = Math.max(12, Math.round(mid * 0.14 + Math.sin(t / 900) * 4));
    const rHeroX = Math.round(mid * 0.36 + Math.sin(t / 1200) * 6);
    const rInfX = Math.min(mid - 34, Math.round(mid * 0.68 + Math.cos(t / 700) * 10));
    RMPixel.drawRobot(g, rSenX, 20, { type: "sentry", led: "red", team: TEAM, frame: f, spin: true });
    RMPixel.drawRobot(g, rHeroX, 28, { type: "hero", led: "red", team: TEAM, frame: f, firing: true });
    RMPixel.drawRobot(g, rInfX, 34, { type: "infantry", led: "red", team: TEAM, frame: f, spin: true, firing: true });

    // 蓝方机器人（风暴战队）
    const bInfX = Math.max(mid + 34, Math.round(mid + mid * 0.24 + Math.sin(t / 800) * 10));
    const bHeroX = Math.min(AW - 42, Math.round(mid + mid * 0.62 + Math.cos(t / 1100) * 6));
    RMPixel.drawRobot(g, bInfX, 26, { type: "infantry", led: "blue", team: "#4F7BB8", frame: f, spin: true });
    RMPixel.drawRobot(g, bHeroX, 34, { type: "hero", led: "blue", team: "#4F7BB8", frame: f });

    // 42mm 金色吊射弹丸轨迹
    const bx = ((t / 9) % (mid + 40));
    const px = rHeroX + 34 + bx;
    if (px < AW - 20) {
      g.fillStyle = "#E9B341";
      g.fillRect(px | 0, Math.round(32 - Math.sin(bx / 70) * 10), 4, 3);
    }

    requestAnimationFrame(drawArena);
  }
  requestAnimationFrame(drawArena);

  /* ---------- 四阶段编排播放 ---------- */
  let timers = [];
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function setVerdict(ready) {
    const vc = document.getElementById("verdictCard");
    vc.classList.toggle("ready", ready);
    const jTotal = JUDGES.reduce((s, j) => s + j.score, 0);
    const mTotal = result.score;
    next.disabled = !ready;
    document.getElementById("judgeSum").textContent = ready ? jTotal : 0;
    document.getElementById("matchSum").textContent = ready ? mTotal : 0;
    document.getElementById("rankTitle").textContent = ready ? result.title : "等待最终合议";
    document.getElementById("rankSub").textContent = ready ? result.sub : "评分结束后公布出线资格";
    document.getElementById("stageStatus").textContent = ready ? "评审定稿" : "评分回放中";
    document.getElementById("judgePhaseHint").textContent = ready ? "全员亮分完毕" : "逐一开牌中";
  }

  function showFinal(immediate) {
    clearTimers();
    DIMS.forEach((d, i) => {
      document.getElementById(`dimScore-${i}`).textContent = d.score;
      document.getElementById(`dimFill-${i}`).style.width = d.score + "%";
    });
    MOMENTS.forEach((_, i) => document.getElementById(`moment-${i}`).classList.add("show"));
    JUDGES.forEach((_, i) => document.getElementById(`judge-${i}`).classList.add("revealed"));
    setVerdict(true);
    if (immediate) renderDanmaku(true);
  }

  function playSequence() {
    clearTimers();
    DIMS.forEach((_, i) => {
      document.getElementById(`dimScore-${i}`).textContent = "0";
      document.getElementById(`dimFill-${i}`).style.width = "0%";
    });
    MOMENTS.forEach((_, i) => document.getElementById(`moment-${i}`).classList.remove("show"));
    JUDGES.forEach((_, i) => document.getElementById(`judge-${i}`).classList.remove("revealed"));
    setVerdict(false);
    renderDanmaku(false);

    // 1. 六维逐条跳分
    DIMS.forEach((d, i) => {
      timers.push(setTimeout(() => {
        document.getElementById(`dimScore-${i}`).textContent = d.score;
        document.getElementById(`dimFill-${i}`).style.width = d.score + "%";
      }, 250 + i * 260));
    });

    // 2. 名场面穿插
    MOMENTS.forEach((_, i) => {
      timers.push(setTimeout(() => {
        document.getElementById(`moment-${i}`).classList.add("show");
      }, 1900 + i * 480));
    });

    // 3. 四位评委依次翻牌
    JUDGES.forEach((_, i) => {
      timers.push(setTimeout(() => {
        RMAudio.play("judgeFlip");
        document.getElementById(`judge-${i}`).classList.add("revealed");
      }, 3400 + i * 680));
    });

    // 4. 总分与仪式名次揭晓
    timers.push(setTimeout(() => setVerdict(true), 6300));
  }

  document.getElementById("btnSkip").addEventListener("click", () => showFinal(false));
  document.getElementById("btnReplay").addEventListener("click", playSequence);

  if (reducedMotion) {
    showFinal(true);
  } else {
    playSequence();
  }
})();
