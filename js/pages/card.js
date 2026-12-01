(() => {
  "use strict";
  const run = RMStore.loadRun();
  if (!run || run.scene !== "card") { RMStore.goto(run); return; }
  const battle = RMCard.start(run);
  if (!battle) { location.replace("index.html"); return; }
  RMStore.saveRun(run);
  const boss = RMCard.bosses[battle.bossId];
  const TEAM = run.teamColor;
  const $ = id => document.getElementById(id);
  const mobile = matchMedia("(max-width: 960px)");
  const kindNames = {tech:"技术 PPT", budget:"经费发票", honor:"荣誉奖状", relation:"人脉工牌", curse:"历史遗留诅咒"};
  const cash = amount => Math.floor(amount).toLocaleString("zh-CN");
  let selected = null;
  RMPixel.setTeamColor(TEAM);
  RMPixel.blit($("teamBadge"), RMPixel.badge(TEAM), 2);
  document.title = boss.title + " | 重生之我有一支 RM 队伍";
  document.querySelector(".title-group h1").textContent = boss.title;
  $("teamSub").textContent = run.teamName + " · " + run.seasonLabel;
  document.querySelector(".dean-meta h2").textContent = boss.name;
  document.querySelector(".dean-meta .role").textContent = boss.role;
  document.querySelector(".side-head span").textContent = boss.location;
  $("deanCanvas").setAttribute("aria-label", boss.name + "头像");
  document.querySelector(".persuade-head .lbl").textContent = boss.id === "inspect" ? "审车进度" : "说服进度";
  $("goalVal").textContent = " / " + boss.goal;
  $("persuadeProg").setAttribute("aria-valuemax", boss.goal);

  const DEAN_BASE = [
    ".......oooooooooo.......",
    ".....oohhhhhhhhhhoo.....",
    "....ohhhsssssssshhho....",
    "...ohssshhhhhhhhsssho...",
    "...ohssssssssssssssho...",
    "...osssssssssssssssso...",
    "...osBBeBBssssBBeBBso...",
    "...osggggBssssBggggso...",
    "...osssssssssssssssso...",
    "....ossssssnnssssso.....",
    "....ossMMMMMMMMMsso.....",
    ".....ossssssssssso......",
    "......ooooooooooo.......",
    "....ooDDDDnnnDDDDo......",
    "...oDDDDDDnnnDDDDDo.....",
    "..oDDDDWWWnnnWWWDDDo....",
    "..oDDDDDDDnTnDDDDDDo....",
    "..oDDDDDDDnTnDDDDDDo....",
    "..oDDDDDDDnTnDDDDDDo....",
    "..oDDssDDDDDDDDssDDo....",
    "..oDDssDDDDDDDDssDDo....",
    "..oDDDDDDDDDDDDDDDDo....",
    "...oooooooooooooooo....."
  ];
  function drawDean(mood) {
    const rows = DEAN_BASE.map(r => r);
    // 随情绪调整眉眼与嘴型
    if (mood === "skeptical") {
      rows[5] = "...ooBBBBssssssBBBooo...";
      rows[10] = "....osssMMMMsssssso.....";
    } else if (mood === "impressed") {
      rows[5] = "...osssssssssssssssso...";
      rows[10] = "....ossMMssssssMMso.....";
    } else if (mood === "furious") {
      rows[5] = "...oooBBBssssssBBBooo...";
      rows[10] = "....osssMMMMMMMMsso.....";
    } else {
      rows[5] = "...osBBBBssssssBBBBso...";
      rows[10] = "....osssMMMMMMsssso.....";
    }
    const pal = {
      o: "#141820", h: "#2F2B28", s: "#E8BA92", B: "#23201E",
      e: "#141820", g: "#B8DCFF", n: "#7C8B9E", M: "#9E5E4A",
      D: "#2A3242", W: "#E8ECF2", T: "#8A3C32"
    };
    if (boss.id === "finance") { pal.D = "#465748"; pal.h = "#49403A"; pal.T = "#67735A"; }
    if (boss.id === "office") { pal.D = "#544B42"; pal.h = "#241F21"; pal.T = "#6B6960"; }
    if (boss.id === "inspect") {
      pal.D = "#353B40"; pal.T = "#737C84"; pal.h = "#424954";
      rows[1] = ".....ooDDDDDDDDDDoo.....";
      rows[2] = "....oDDDDDDnnDDDDDDDo...";
      rows[3] = "...oDDDDDDDDDDDDDDDDDo..";
    }
    const spr = RMPixel.compile(rows, pal, boss.id + "|" + mood);
    RMPixel.blit(document.getElementById("deanCanvas"), spr, 4);
  }

  function drawCardArt(canvas, artKind) {
    canvas.width = 40; canvas.height = 24;
    const g = canvas.getContext("2d");
    g.imageSmoothingEnabled = false;
    if (["chassis","sentry","hero"].includes(artKind)) {
      RMPixel.drawRobot(g, 8, 2, { type: artKind === "chassis" ? "infantry" : artKind, led: "blue", team: TEAM, frame: 2, spin: artKind === "chassis" });
    } else if (artKind === "badge") {
      g.drawImage(RMPixel.badge(TEAM), 12, 3);
    } else if (artKind === "oldeng" || artKind === "advisor") {
      g.drawImage(RMPixel.person(artKind === "oldeng" ? "oldeng" : "front", { team: TEAM }), 15, 5);
    } else if (artKind === "curve") {
      g.fillStyle = "#141A24"; g.fillRect(0, 0, 40, 24);
      g.fillStyle = "#3BE38A";
      for (let x = 2; x < 38; x++) g.fillRect(x, Math.round(16 - Math.log2(x + 2) * 2.2), 1, 2);
      g.fillStyle = "#FF3046"; g.fillRect(28, 5, 6, 4);
    } else if (artKind === "code") {
      g.fillStyle = "#141A24"; g.fillRect(0, 0, 40, 24);
      g.fillStyle = "#9FD0FF"; g.fillRect(4, 5, 18, 2); g.fillRect(8, 10, 22, 2);
      g.fillStyle = "#E9B341"; g.fillRect(8, 15, 14, 2);
    } else if (artKind === "invoice" || artKind === "reuse") {
      g.fillStyle = "#DDE2DB"; g.fillRect(6, 2, 28, 20);
      g.fillStyle = "#545C69"; g.fillRect(9, 6, 22, 2); g.fillRect(9, 10, 16, 2); g.fillRect(9, 14, 18, 2);
      g.fillStyle = "#E9B341"; g.fillRect(24, 15, 7, 4);
    } else {
      g.fillStyle = "#2A2623"; g.fillRect(0, 0, 40, 24);
      g.fillStyle = "#6E6862"; g.fillRect(8, 8, 24, 8);
      g.fillStyle = "#18181A"; g.fillRect(4, 11, 32, 3);
      g.fillStyle = "rgba(235,240,230,.55)"; g.fillRect(14, 6, 12, 5);
    }
  }



  function writeLog() {
    const container = $("debateLog");
    const rows = battle.log.map(entry => {
      const row = document.createElement("div");
      row.className = "d-entry " + entry.style;
      if (entry.who) {
        const speaker = document.createElement("b");
        speaker.textContent = entry.who;
        row.append(speaker);
      }
      row.append(document.createTextNode(entry.text));
      return row;
    });
    container.replaceChildren(...rows);
    container.scrollTop = container.scrollHeight;
  }

  function renderStage() {
    const action = boss.actions[battle.turn - 1], pressure = RMCard.pressure(run);
    drawDean(battle.result?.outcome === "major" ? "impressed" : battle.phaseTwo ? "furious" : "skeptical");
    $("intentTag").replaceChildren();
    const intent = document.createElement("span"), damage = document.createElement("span");
    intent.textContent = action.label;
    damage.className = "val";
    damage.textContent = "压力 " + pressure.hit + (pressure.pierce ? " + 穿透 " + pressure.pierce : "");
    $("intentTag").append(intent, damage);
    $("deanBubble").replaceChildren(document.createTextNode("“" + (RMCard.callout(run)||action.quote) + "”"));
    const effect = document.createElement("span");
    effect.className = "effect-note";
    effect.textContent = battle.phaseTwo ? boss.phaseName + " · " + boss.phaseText : "进度达到 " + boss.phase + " 时进入「" + boss.phaseName + "」。";
    $("deanBubble").append(effect);
    $("persuadeVal").textContent = battle.persuade;
    $("persuadeFill").style.width = (battle.persuade / boss.goal * 100) + "%";
    $("persuadeProg").setAttribute("aria-valuenow", battle.persuade);
    const screen = $("projScreen");
    if (!battle.lastPlay) {
      screen.innerHTML = '<div class="screen-idle"><div><h3></h3><p></p></div><span class="px" style="color:var(--aluminum-dim)">等待投屏</span></div>';
      screen.querySelector("h3").textContent = run.teamName + " · " + boss.title;
      screen.querySelector("p").textContent = boss.actions.length + " 回合内拿到 " + boss.goal + " 点进度可大胜。最后一轮扛住压力且达到 " + Math.ceil(boss.goal * .72) + " 点可妥协。";
      return;
    }
    const {item, parts} = battle.lastPlay, card = RMCard.face(item);
    screen.innerHTML = '<div class="screen-played"><div class="proj-slide"><canvas class="pixel"></canvas><div><div class="kicker"></div><h3></h3><p></p></div></div><div class="impact"></div></div>';
    screen.querySelector(".kicker").textContent = "正在投影 · " + kindNames[card.kind];
    screen.querySelector("h3").textContent = RMCard.title(item);
    screen.querySelector("p").textContent = card.desc;
    screen.querySelector(".impact").textContent = parts[0] || "已投屏";
    const extra = document.createElement("small");
    extra.textContent = parts.slice(1).join(" / ");
    screen.querySelector(".impact").append(extra);
    drawCardArt(screen.querySelector("canvas"),card.art);
  }

  function renderHud() {
    $("cashNow").textContent = cash(run.freeCash);
    $("turnPill").textContent = "第 " + battle.turn + " / " + boss.actions.length + " 回合";
    $("energyPips").innerHTML = Array.from({length:Math.max(3, battle.energy)}, (_, i) => '<i class="' + (i < battle.energy ? "on" : "") + '"></i>').join("");
    $("energyText").textContent = battle.energy + " / 3";
    $("sanityFill").style.width = (battle.sanity / boss.sanity * 100) + "%";
    $("sanityBar").classList.toggle("low", battle.sanity <= 10);
    $("sanityText").textContent = battle.sanity + " / " + boss.sanity;
    $("shieldBadge").textContent = "抗压护盾 " + battle.shield;
    $("shieldBadge").hidden = !battle.shield;
    $("lockBadge").hidden = !battle.budgetLocked;
    $("drawCount").textContent = "抽牌 " + battle.draw.length;
    $("discardCount").textContent = "弃牌 " + battle.discard.length;
    $("btnEndTurn").disabled = Boolean(battle.result);
    $("handPrompt").textContent = (mobile.matches ? "点一下选牌，再点一下打出" : "点击手牌直接打出") + " · 大胜 " + boss.goal + " / 妥协 " + Math.ceil(boss.goal * .72);
  }

  function renderHand() {
    const row = $("handRow"), scroll = row.scrollLeft;
    row.replaceChildren();
    battle.hand.forEach((item,index) => {
      const p = RMCard.inspectCard(run,index), card = p.card, button = document.createElement("button");
      button.type = "button";
      button.className = "pcard type-" + card.kind + (selected === item.key ? " selected" : "");
      button.style.setProperty("--tilt", (mobile.matches ? 0 : (index - (battle.hand.length - 1) / 2) * 1.4) + "deg");
      button.disabled = p.disabled;
      button.dataset.card = card.id;
      const effect = [];
      if (p.gain) effect.push("进度" + (p.gain > 0 ? "+" : "") + p.gain);
      if (p.shield) effect.push("盾+" + p.shield);
      if (card.kind === "curse") effect.push("回合末 心态−" + card.endDmg);
      if (!effect.length && card.draw) effect.push("抽 " + card.draw + " 张");
      const hint = p.insufficient ? "资金不足" : p.cost === null ? "滞留" : p.locked ? "冻结" : p.cost > battle.energy ? "精力不足" : selected === item.key && mobile.matches ? "再次点打出" : "打出";
      button.innerHTML = (card.kind === "relation" ? '<div class="lanyard-hole"></div>' : "") +
        (card.kind === "curse" ? '<div class="tape"></div><div class="glue-drop"></div>' : "") +
        '<div class="card-top"><span class="kind-label"></span><span class="cost-pill"></span></div><div class="card-body"><h3 class="card-title"></h3><div class="card-art"><canvas class="pixel"></canvas><span class="art-note"></span></div><p class="card-desc"></p></div><div class="card-foot"><span class="card-effect"></span><span class="card-play-hint"></span></div>' +
        (p.locked ? '<div class="card-lock-mask"><span>票据审查中<br>经费牌冻结</span></div>' : "");
      button.querySelector(".kind-label").textContent = kindNames[card.kind];
      button.querySelector(".cost-pill").textContent = p.cost === null ? "不可打" : p.cost + " 费";
      button.querySelector(".card-title").textContent = RMCard.title(item);
      button.querySelector(".art-note").textContent = card.artNote;
      button.querySelector(".card-desc").textContent = card.desc;
      button.querySelector(".card-effect").textContent = effect.join(" ");
      button.querySelector(".card-play-hint").textContent = hint;
      drawCardArt(button.querySelector("canvas"),card.art);
      button.onclick = () => {
        if (mobile.matches && selected !== item.key) {
          selected = item.key;
          renderHand();
          return;
        }
        perform(() => RMCard.play(run,index),"cardPlay");
        const screen = $("projScreen");
        screen.classList.remove("flash");
        void screen.offsetWidth;
        screen.classList.add("flash");
      };
      row.append(button);
    });
    row.scrollLeft = scroll;
  }

  function renderResult() {
    const result = battle.result;
    $("modalBackdrop").hidden = !result;
    if (!result) return;
    const good = result.outcome !== "fail";
    $("modalBox").className = "modal " + (good ? "win" : "lose");
    $("modalHazard").hidden = good;
    $("modalTitle").textContent = result.label;
    $("modalGrant").hidden = !result.grant;
    $("modalGrant").textContent = "+¥" + cash(result.grant);
    const grade = {major:"大胜",compromise:"惨胜妥协",fail:"翻车"}[result.outcome];
    $("modalDesc").textContent = grade + " · 进度 " + battle.persuade + "/" + boss.goal + "，剩余心态 " + battle.sanity + "。" + result.note;
    const button = document.createElement("button");
    button.className = "modal-btn primary";
    button.textContent = "返回实验室";
    button.onclick = () => {
      if (!current()) return;
      if (RMCard.leave(run)) { RMStore.saveRun(run); RMStore.goto(run); }
    };
    $("modalActions").replaceChildren(button);
    button.focus();
  }

  function render() {
    renderStage();
    renderHud();
    renderHand();
    writeLog();
    renderResult();
  }
  // Restore the latest saved turn if a second tab performed an action.
  let checkpoint = JSON.stringify(run.battle);
  function current() {
    const latest = RMStore.loadRun();
    if (!latest || latest.runId !== run.runId || latest.scene !== "card") { RMStore.goto(latest); return false; }
    if (JSON.stringify(latest.battle) !== checkpoint) { location.reload(); return false; }
    return true;
  }
  function perform(action, sound) {
    if (!current() || !action()) return;
    selected = null;
    RMAudio.play(sound);
    RMStore.saveRun(run);
    checkpoint = JSON.stringify(run.battle);
    if (run.scene !== "card") { RMStore.goto(run); return; }
    if (battle.result) RMAudio.play(battle.result.outcome === "fail" ? "failThud" : "winChord");
    render();
  }
  $("btnEndTurn").onclick = () => perform(() => RMCard.endTurn(run),"bossHit");
  $("btnMobLog").onclick = () => $("sideLog").classList.add("open");
  $("btnCloseLog").onclick = () => $("sideLog").classList.remove("open");
  mobile.addEventListener("change", () => { selected = null; renderHud(); renderHand(); });
  window.addEventListener("pageshow", event => { if (event.persisted) current(); });
  render();
})();
