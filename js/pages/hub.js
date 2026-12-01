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

  const saved=RMStore.loadRun(), meta=RMStore.loadMeta();
  let TEAM=saved?.teamColor || meta.teamColor || "#20C9A6";
  const TEAM_NAME=saved?.teamName || "炼钢厂";
  const label=document.getElementById("topTeamName");label.textContent=TEAM_NAME;
  label.nextElementSibling.textContent=saved?.seasonLabel || meta.seasonNumber+" 赛季";
  document.getElementById("stageTeamLabel").textContent=TEAM_NAME+" 五组组长与战车巡检";
  function persistColor(hex) {
    TEAM=hex;
    const m=RMStore.loadMeta();m.teamColor=hex; RMStore.saveMeta(m);
    const current=RMStore.loadRun();
    if(current && !current.ending){current.teamColor=hex;RMStore.saveRun(current);}
  }
  const ACTS=[
    {time:"九月",stage:"建队准备",title:"开局建队",icon:"banner",desc:"选出身、加五维，决定继承哪台老车。在七条研发路线中选主力拨款，把救火钱留在手里。"},
    {time:"整个赛季",stage:"实验室",title:"五组日常",icon:"lab",desc:"分配主攻，买设备，在群里处理故障和期末退队。专项池用完，研发就会放慢。"},
    {time:"十二月至五月",stage:"卡牌博弈",title:"三场硬仗",icon:"card",desc:"过财务报销、钱院长经费答辩和赛前检录三关。实验室里欠下的账会变成手牌。"},
    {time:"三月至八月",stage:"比赛评分",title:"向春茧出发",icon:"match",desc:"提交完整形态，争取区域赛直通。落入复活区，还有一次抢修和出线的机会。"},
    {time:"赛季收官",stage:"队史归档",title:"保存战报",icon:"report",desc:"带走这一年的真实账本，把战车交给下一届。成绩、奖章和老车都会留在队史里。"}
  ];
  function drawActIcon(cv, kind) {
    cv.width = 34; cv.height = 26;
    const g = cv.getContext("2d");
    g.imageSmoothingEnabled = false;
    if (kind === "banner") {
      g.drawImage(RMPixel.badge(TEAM), 9, 4);
    } else if (kind === "lab") {
      g.drawImage(RMPixel.person("front", { team: TEAM, hair: RMPixel.HAIR[2] }), 12, 6);
    } else if (kind === "card") {
      g.fillStyle = "#EEF0EC"; g.fillRect(5, 4, 16, 18);
      g.fillStyle = "#233044"; g.fillRect(5, 4, 16, 4);
      g.fillStyle = "#E9B341"; g.fillRect(14, 7, 15, 16);
      g.fillStyle = "#47423F"; g.fillRect(16, 10, 11, 10);
    } else if (kind === "match") {
      RMPixel.drawRobot(g, 5, 4, { type: "infantry", led: "red", team: TEAM, frame: 1, spin: true });
    } else {
      g.fillStyle = "#8B1B23"; g.fillRect(7, 2, 20, 22);
      g.fillStyle = "#E9B341"; g.fillRect(9, 4, 16, 18);
      g.fillStyle = "#8B1B23"; g.fillRect(10, 5, 14, 16);
      g.fillStyle = "#E9B341"; g.fillRect(13, 8, 8, 3); g.fillRect(12, 13, 10, 2);
    }
  }

  function renderActs() {
    const rail = document.getElementById("actsRail");
    rail.innerHTML = ACTS.map((a, idx) => `
      <article class="act plate">
        <div class="act-time">
          <b>${a.time}</b>
          <span>${a.stage}</span>
        </div>
        <div class="act-icon"><canvas class="pixel" id="actIc-${idx}"></canvas></div>
        <div class="act-body">
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </div>
      </article>
    `).join("");
    ACTS.forEach((a, idx) => drawActIcon(document.getElementById(`actIc-${idx}`), a.icon));
  }

  /* ---------- 色块 ---------- */
  function renderSwatches() {
    const bar = document.getElementById("swatchBar");
    const isPreset = SWATCHES.some(s => s.hex.toLowerCase() === TEAM.toLowerCase());
    bar.innerHTML = SWATCHES.map(s => `
      <button type="button" class="sw" role="radio" title="${s.name}" aria-label="${s.name}"
        aria-checked="${s.hex.toLowerCase() === TEAM.toLowerCase()}"
        style="background:${s.hex}" data-hex="${s.hex}"></button>
    `).join("") + `
      <label class="sw-custom" style="${!isPreset ? "border-color:#EEF0EC" : ""}">
        <span>自选色</span>
        <input type="color" id="hubPicker" value="${TEAM}">
      </label>`;

    bar.querySelectorAll(".sw").forEach(b => b.addEventListener("click", () => {
      persistColor(b.dataset.hex);
      applyTeamVisuals();
      renderSwatches();
    }));
    document.getElementById("hubPicker").addEventListener("input", e => {
      persistColor(e.target.value);
      applyTeamVisuals();
      renderSwatches();
    });
  }

  function applyTeamVisuals() {
    RMPixel.setTeamColor(TEAM);
    document.getElementById("stageHex").textContent = TEAM.toUpperCase();
    RMPixel.blit(document.getElementById("topBadge"), RMPixel.badge(TEAM), 2);
    ACTS.forEach((a, idx) => {
      const c = document.getElementById(`actIc-${idx}`);
      if (c) drawActIcon(c, a.icon);
    });
  }

  /* ---------- Hero 实时像素巡检横幅 ---------- */
  const hcv = document.getElementById("heroCanvas");
  const hg = hcv.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HW = 240, HH = 105;
  hcv.width = HW; hcv.height = HH;
  const t0 = performance.now();

  function drawHero(now) {
    const t = reducedMotion ? 1000 : (now - t0);
    const f = Math.floor(t / 130);
    hg.imageSmoothingEnabled = false;

    // 背景墙面与地砖
    hg.fillStyle = "#2A313E"; hg.fillRect(0, 0, HW, 42);
    hg.fillStyle = "#1E232D"; hg.fillRect(0, 40, HW, 3);
    for (let y = 43; y < HH; y += 10) {
      for (let x = 0; x < HW; x += 14) {
        const alt = ((x / 14 | 0) + ((y - 43) / 10 | 0)) & 1;
        hg.fillStyle = alt ? "#252B36" : "#212732";
        hg.fillRect(x, y, 14, 10);
      }
    }

    // 墙上战队横幅 + 队徽
    const Td = RMPixel.shade(TEAM, -0.35);
    hg.fillStyle = "#8A93A3"; hg.fillRect(14, 5, 58, 2);
    hg.fillStyle = TEAM; hg.fillRect(16, 7, 54, 24);
    hg.fillStyle = Td; hg.fillRect(16, 29, 54, 2);
    hg.fillStyle = "rgba(20,24,32,.72)"; hg.fillRect(20, 10, 46, 18);
    hg.drawImage(RMPixel.badge(TEAM), 35, 10);

    // 白板与战车标尺
    hg.fillStyle = "#7E8794"; hg.fillRect(88, 8, 66, 26);
    hg.fillStyle = "#DDE2E6"; hg.fillRect(90, 10, 62, 22);
    hg.fillStyle = "#FF3046"; hg.fillRect(95, 14, 20, 2);
    hg.fillStyle = "#2F7BFF"; hg.fillRect(95, 19, 34, 2);
    hg.fillStyle = "#4A5262"; hg.fillRect(95, 24, 26, 2);

    // 5 位组长列队（队服实时联动 --team）
    for (let i = 0; i < 5; i++) {
      const spr = RMPixel.person("front", {
        team: TEAM,
        hair: RMPixel.HAIR[i],
        skin: RMPixel.SKIN[i % 3]
      });
      const px = 18 + i * 24;
      const py = 46 + ((f + i) % 8 < 4 ? 0 : 1);
      hg.fillStyle = "rgba(0,0,0,.28)";
      hg.fillRect(px + 1, 59, 7, 2);
      hg.drawImage(spr, px, py);
    }

    // 右侧巡检战车（步兵小陀螺 + 英雄 + 哨兵）
    const infX = Math.round(164 + Math.sin(t / 900) * 14);
    RMPixel.drawRobot(hg, 196, 36, { type: "sentry", led: "red", team: TEAM, frame: f, spin: true });
    RMPixel.drawRobot(hg, 24, 74, { type: "hero", led: "red", team: TEAM, frame: f, firing: true });
    RMPixel.drawRobot(hg, infX, 74, { type: "infantry", led: "blue", team: TEAM, frame: f, spin: true });

    requestAnimationFrame(drawHero);
  }

  const start=document.getElementById("mainAction"), extra=document.getElementById("extraAction");
  if(saved){
    start.href=saved.scene+".html";start.lastElementChild.textContent=saved.ending?"查看赛季战报":"继续游戏";
    extra.textContent="新建赛季";extra.href="setup.html";
    document.getElementById("saveLine").textContent=saved.teamName+" · "+saved.seasonLabel+" · "+(saved.ending?.rankTitle || ["九月","十月","十一月","十二月","一月","二月","三月","四月","五月","六月","七月","八月"][Math.min(11,Math.floor(saved.monthFloat))]);
  }else{extra.onclick=e=>{e.preventDefault();window.RMArchive.open("garage");};}
  if(saved?.ending)document.querySelector(".palette-bar").hidden=true;
  renderActs();
  renderSwatches();
  applyTeamVisuals();
  requestAnimationFrame(drawHero);
})();
