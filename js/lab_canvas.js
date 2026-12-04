window.RMLabCanvas = function(state,onOldeng) {
  "use strict";
  const TEAM=state.teamColor;
  const cv = document.getElementById("lab");
  const g = cv.getContext("2d");
  const stage = document.querySelector(".stage");
  const overlay = document.getElementById("overlay");
  const CORE_W = 320, CORE_H = 180;
  let S = 2, W = 320, H = 180, OX = 0, OY = 0;

  function layout() {
    const r = stage.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const mobile = r.width < 600;
    const fit = Math.min(r.width / CORE_W, r.height / CORE_H);
    S = Math.max(1, Math.floor(fit * dpr)) / dpr;
    W = Math.ceil(r.width / S); H = Math.ceil(r.height / S);
    OX = Math.round((W - CORE_W) / 2);
    OY = Math.round((H - CORE_H) / 2);
    
    cv.width = W; cv.height = H;
    cv.style.width = W * S + "px"; cv.style.height = H * S + "px";
    placeOverlay();
  }
  const toScreen = (x, y) => [(x + OX) * S, (y + OY) * S];
  function placeOverlay() {
    for(const f of RMData.facilities){
      const el=document.getElementById('slot-'+f.id);
      const [x,y]=toScreen(...f.slot);
      el.style.left=x+'px';el.style.top=y+'px';
    }
  }

  const P = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w, h); };
  const rnd = (a) => { const x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // 人物
  const crew = {
    ctrl: RMPixel.person("back", { team: TEAM, hair: RMPixel.HAIR[0] }),
    cv:   RMPixel.person("back", { team: TEAM, hair: RMPixel.HAIR[1] }),
    ops:  RMPixel.person("back", { team: TEAM, hair: RMPixel.HAIR[4] }),
    hw:   RMPixel.person("front", { team: TEAM, hair: RMPixel.HAIR[3], skin: RMPixel.SKIN[0] }),
    mech: RMPixel.person("front", { team: TEAM, hair: RMPixel.HAIR[2], skin: RMPixel.SKIN[2] }),
    pilot: RMPixel.person("front", { team: TEAM, hair: RMPixel.HAIR[0], skin: RMPixel.SKIN[1] }),
    sleeper: RMPixel.person("sleeper", { team: TEAM, hair: RMPixel.HAIR[1] }),
    oldeng: RMPixel.person("oldeng", { hair: "#2A2320", skin: RMPixel.SKIN[1] })
  };

  function room() {
    const wallBottom = OY + 56;
    // 墙
    P(0, 0, W, wallBottom, "#4B5466");
    for (let x = (OX % 40) - 40; x < W; x += 40) P(x, 0, 1, wallBottom - 4, "#465063");
    P(0, wallBottom - 5, W, 1, "#5A6478");
    P(0, wallBottom - 4, W, 4, "#2E3440");
    // 地砖
    for (let y = wallBottom; y < H; y += 12) {
      for (let x = (OX % 16) - 16; x < W; x += 16) {
        const alt = ((Math.floor((x - OX) / 16) + Math.floor((y - wallBottom) / 12)) & 1);
        P(x, y, 16, 12, alt ? "#5C6371" : "#575E6B");
        P(x, y, 16, 1, "#636A78");
      }
    }
    // 远处墙角阴影
    P(0, wallBottom, W, 3, "rgba(20,24,32,.35)");
  }

  function furniture(t) {
    const f = Math.floor(t / 120); // 约 8fps
    g.save(); g.translate(OX, OY);

    // 窗
    P(10, 8, 42, 32, "#8A93A3"); P(12, 10, 38, 28, "#1A2846");
    P(12, 26, 38, 12, "#15203A");
    [[14, 22, 8, 16], [24, 18, 6, 20], [32, 24, 10, 14], [43, 20, 7, 18]].forEach(([x, y, w, h]) => P(x, y, w, h, "#111A2E"));
    for (let i = 0; i < 14; i++) if (rnd(i) > .45) P(15 + (rnd(i + 3) * 33) | 0, 21 + (rnd(i + 9) * 15) | 0, 1, 1, "#F2D27A");
    P(40, 13, 4, 4, "#E9E4C8"); P(41, 13, 3, 1, "#FFFBE6");
    P(30, 10, 1, 28, "#8A93A3"); P(12, 23, 38, 1, "#8A93A3");

    // 白板
    P(60, 7, 60, 33, "#9AA3B2"); P(62, 9, 56, 29, "#DDE2E6");
    P(65, 13, 22, 1, "#2F7BFF"); P(65, 13, 1, 5, "#2F7BFF"); P(65, 18, 30, 1, "#2F7BFF");
    P(70, 22, 28, 1, "#FF3046"); P(70, 26, 18, 1, "#444A55"); P(70, 30, 34, 1, "#444A55");
    P(100, 12, 12, 10, "#F2E6A6"); P(101, 14, 8, 1, "#8C7A3A"); P(101, 16, 6, 1, "#8C7A3A");
    P(92, 31, 10, 4, "rgba(60,66,80,.25)");
    P(60, 40, 60, 2, "#7E8794");

    // 战队横幅
    P(128, 4, 44, 1, "#8A93A3");
    P(130, 5, 40, 24, TEAM);
    P(130, 5, 40, 2, RMPixel.shade(TEAM, .25));
    P(130, 27, 40, 2, RMPixel.shade(TEAM, -.35));
    for (let i = 0; i < 20; i++) { P(130 + i, 29 + Math.floor(i / 3), 1, 1, TEAM); P(169 - i, 29 + Math.floor(i / 3), 1, 1, TEAM); }
    g.drawImage(RMPixel.badge(TEAM), 142, 8);

    // 货架
    P(182, 10, 2, 44, "#8A93A3"); P(248, 10, 2, 44, "#8A93A3");
    P(182, 22, 68, 2, "#9AA3B2"); P(182, 38, 68, 2, "#9AA3B2"); P(182, 52, 68, 2, "#9AA3B2");
    P(186, 12, 14, 10, "#C8A36A"); P(186, 12, 14, 2, "#D9B57C");
    P(202, 14, 12, 8, "#E8ECF2"); P(204, 16, 8, 2, "#2B2F37");
    [[218, 14], [226, 14], [234, 14]].forEach(([x, y]) => { P(x, y, 6, 8, "#2B2F37"); P(x, y, 6, 2, "#AEB5C0"); });
    [[188, "#E58A3A"], [198, TEAM], [208, "#E8ECF2"], [218, "#3A3F48"]].forEach(([x, c]) => { P(x, 29, 8, 9, c); P(x + 3, 32, 2, 3, "#23262C"); });
    P(230, 30, 16, 8, "#C8A36A");
    P(186, 44, 22, 8, "#3A3F48"); P(188, 46, 6, 3, "#1F7A4A");
    P(212, 46, 30, 6, "#7E8590"); P(212, 46, 30, 1, "#AEB5C0");

    // 门 + 安全出口
    const doorOpen = oldeng.state === "entering";
    P(262, 18, 24, 36, "#2E3440");
    if (doorOpen) { P(264, 20, 20, 34, "#141820"); P(282, 20, 4, 34, "#5D6B80"); }
    else { P(264, 20, 20, 34, "#5D6B80"); P(266, 23, 5, 12, "#9FB3CC"); P(279, 36, 3, 2, "#C9CED6"); }
    P(266, 12, 16, 5, "#1E7A4E"); P(268, 13, 3, 3, "#E8ECF2"); P(273, 14, 7, 1, "#E8ECF2");

    // 钟
    P(298, 12, 10, 10, "#E8ECF2"); P(298, 12, 10, 1, "#9AA3B2"); P(298, 21, 10, 1, "#9AA3B2");
    P(302, 14, 1, 4, "#141820"); P(302, 17, 3, 1, "#141820");

    // ---- 后排桌 ----
    const desk = (x, w) => { P(x, 58, w, 8, "#A7ADB6"); P(x, 58, w, 1, "#C3C8CF"); P(x, 66, w, 7, "#7E8590"); P(x + 2, 73, 2, 6, "#3A3F48"); P(x + w - 4, 73, 2, 6, "#3A3F48"); };
    // 电控
    desk(8, 50);
    P(20, 40, 24, 16, "#23262C"); P(22, 42, 20, 12, "#0F151E"); P(31, 56, 2, 3, "#3A3F48");
    for (let i = 0; i < 5; i++) {
      const row = (i + f) % 6;
      const len = 4 + ((rnd(row + 11) * 12) | 0);
      P(23 + (row % 3), 43 + i * 2, len, 1, ["#7FD1A8", "#9FD0FF", "#E9B341", "#C9CED6"][row % 4]);
    }
    P(14, 60, 8, 4, "#15171C"); P(15, 61, 1, 1, "#2F7BFF");
    // 视觉
    desk(62, 56);
    P(66, 40, 22, 15, "#23262C"); P(68, 42, 18, 11, "#2A3344");
    P(73, 46, 8, 4, "#15171C"); P(72, 46, 1, 4, "#FF3046"); P(81, 46, 1, 4, "#FF3046");
    if (f % 4 < 3) { P(70, 44, 14, 1, "#3BE38A"); P(70, 51, 14, 1, "#3BE38A"); P(70, 44, 1, 8, "#3BE38A"); P(83, 44, 1, 8, "#3BE38A"); }
    P(92, 40, 22, 15, "#23262C"); P(94, 42, 18, 11, "#0F151E");
    for (let i = 0; i < 18; i++) P(94 + i, 47 + Math.round(Math.sin((i + f) * .7) * 3), 1, 1, "#9FD0FF");
    P(76, 55, 2, 3, "#3A3F48"); P(102, 55, 2, 3, "#3A3F48");
    // 3D 打印机
    desk(124, 30);
    P(127, 34, 24, 24, "#2B2F37"); P(129, 36, 20, 20, "#151820");
    const hx = 131 + Math.abs(((f * 2) % 28) - 14);
    P(129, 38, 20, 1, "#6A7280"); P(hx, 37, 4, 3, "#AEB5C0");
    P(130, 52, 18, 2, "#4A515D");
    // 炒面：随时间增长
    const sp = state.ledger.spaghettiCount ? Math.min(60, 20 + (t / 400 | 0) % 60) : 0;
    for (let i = 0; i < sp; i++) P(132 + rnd(i) * 14, 46 + rnd(i + 40) * 6, 1, 1, i % 4 ? "#E58A3A" : "#F2B26A");
    // 硬件台
    desk(186, 58);

    // 坐着的人（后背）
    const bob = (k) => ((f + k) % 8 < 4 ? 0 : 1);
    const chair = (x) => { P(x - 1, 74, 11, 7, "#2B2F37"); P(x + 3, 81, 3, 3, "#1B1E25"); };
    chair(27); g.drawImage(crew.ctrl, 28, 66 + bob(0));
    chair(83); g.drawImage(crew.cv, 84, 66 + bob(3));

    // 硬件组长站在台后，面向镜头
    g.drawImage(crew.hw, 205, 46);
    desk(186, 58);
    P(192, 56, 10, 4, "#3A3F48"); P(193, 57, 3, 1, "#E58A3A");
    P(203, 58, 10, 1, "#C9CED6"); P(212, 57, 1, 2, "#E58A3A");
    P(214, 58, 18, 5, "#1F7A4A"); P(216, 59, 2, 1, "#E9B341"); P(221, 60, 2, 1, "#E9B341"); P(226, 59, 2, 1, "#E9B341");
    if(state.ledger.burned6020>0){P(234,55,7,7,"#2B2F37");P(234,55,7,1,"#4A515D");P(236,57,3,3,"#141414");}
    if ((state.pendingEventId || state.squads.some(g=>g.temp>=85)) && f%6<4) { P(208, 38 - (f % 2), 2, 5, "#F2F2F2"); P(208, 44 - (f % 2), 2, 2, "#F2F2F2"); } // 感叹号

    // ---- 中间：装配岛台 ----
    g.drawImage(crew.mech, 98, 88);
    P(68, 100, 58, 8, "#A7ADB6"); P(68, 100, 58, 1, "#C3C8CF"); P(68, 108, 58, 6, "#7E8590"); P(70, 114, 2, 6, "#3A3F48"); P(122, 114, 2, 6, "#3A3F48");
    RMPixel.drawRobot(g, 72, 82, { type: "hero", led: "red", team: TEAM, frame: 0, dead: true });
    P(110, 98, 8, 3, "#2F7BFF"); P(117, 99, 3, 1, "#AEB5C0"); // 角磨机
    if (f % 3 !== 2) for (let i = 0; i < 6; i++) P(120 + rnd(i + f) * 8, 94 + rnd(i * 3 + f) * 6, 1, 1, i % 2 ? "#FFE7A0" : "#E58A3A");
    P(72, 103, 20, 2, "#C9CED6"); P(94, 104, 12, 2, "#C9CED6");

    // ---- 试车场 ----
    for (let x = 148; x < 232; x += 6) { P(x, 96, 3, 1, "#C9CED6"); P(x, 152, 3, 1, "#C9CED6"); }
    for (let y = 96; y < 153; y += 6) { P(148, y, 1, 3, "#C9CED6"); P(231, y, 1, 3, "#C9CED6"); }
    P(204, 128, 20, 12, "#7E8590"); P(204, 128, 20, 2, "#A7ADB6"); P(200, 134, 4, 6, "#6A7280");
    const spinning = !state.paused && !state.pendingEventId;
    const rx = 168 + Math.round(Math.sin(t / 900) * 10), ry = 110 + Math.round(Math.cos(t / 1300) * 4);
    RMPixel.drawRobot(g, rx, ry, { type: "infantry", led: "blue", team: TEAM, frame: f, spin: spinning });
    g.drawImage(crew.pilot, 160, 138);
    P(158, 145, 5, 3, "#23262C"); P(159, 145, 1, 1, "#FF3046");

    // ---- 运营桌（前排） ----
    P(10, 136, 52, 8, "#A7ADB6"); P(10, 136, 52, 1, "#C3C8CF"); P(10, 144, 52, 6, "#7E8590");
    P(18, 128, 16, 9, "#AEB5C0"); P(19, 129, 14, 7, "#1A2433"); P(20, 131, 8, 1, "#E9B341"); P(20, 133, 10, 1, "#C9CED6");
    for (let i = 0; i < 4; i++) P(40 + i, 133 - i * 2, 12, 2, i % 2 ? "#E8ECF2" : "#D9DDE2");
    P(44, 127, 3, 2, "#AEB5C0");
    P(26, 152, 11, 7, "#2B2F37");
    g.drawImage(crew.ops, 27, 144 + bob(5));

    if (state.lab.facilities.includes('cot')) {
    P(240, 156, 54, 8, "#55654A"); P(240, 156, 54, 2, "#6E7F5E");
    P(242, 164, 2, 4, "#3A3F48"); P(290, 164, 2, 4, "#3A3F48");
    g.drawImage(crew.sleeper, 250, 151);
    }
    if(!state.lab.sealed && state.lab.facilities.length<RMStore.maxFacilities(state.dims.scale)){
      for(const item of RMData.facilities.filter(i=>!state.lab.facilities.includes(i.id))){
        const [x,y]=item.slot;
        for(let dx=-10;dx<=10;dx+=3){P(x+dx,y-7,2,1,'#AEB5C0');P(x+dx,y+7,2,1,'#AEB5C0');}
        for(let dy=-7;dy<7;dy+=3){P(x-10,y+dy,1,2,'#AEB5C0');P(x+10,y+dy,1,2,'#AEB5C0');}
      }
    }

    g.restore();
    return f;
  }

  // ---- 粒子：烟、Zzz ----
  const particles = [];
  function emit(t) {
    if (state.ledger.burned6020 > 0 && rnd(t) > .6) particles.push({ x: 237 + rnd(t + 1) * 3, y: 54, vy: -0.25 - rnd(t + 2) * .2, vx: (rnd(t + 3) - .6) * .15, life: 0, max: 70 + rnd(t + 4) * 40, kind: "smoke" });
    if (state.lab.facilities.includes('cot') && (t | 0) % 70 === 0) particles.push({ x: 256, y: 148, vy: -0.18, vx: .12, life: 0, max: 90, kind: "z" });
  }
  let tick = 0;
  function drawParticles() {
    g.save(); g.translate(OX, OY);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life++;
      const a = 1 - p.life / p.max;
      if (a <= 0) { particles.splice(i, 1); continue; }
      if (p.kind === "smoke") {
        const s = 1 + (p.life / 25 | 0);
        g.fillStyle = `rgba(150,146,140,${(a * .7).toFixed(2)})`;
        g.fillRect(p.x | 0, p.y | 0, s, s);
      } else {
        g.fillStyle = `rgba(232,236,242,${a.toFixed(2)})`;
        const x = p.x | 0, y = p.y | 0;
        g.fillRect(x, y, 3, 1); g.fillRect(x + 1, y + 1, 1, 1); g.fillRect(x, y + 2, 3, 1);
      }
    }
    g.restore();
  }

  // ---- 夜间光照 ----
  function lighting(f) {
    g.globalCompositeOperation = "multiply";
    g.fillStyle = "#A3AFCF"; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    const glow = (x, y, r, c) => {
      const gr = g.createRadialGradient(x + OX, y + OY, 0, x + OX, y + OY, r);
      gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x + OX - r, y + OY - r, r * 2, r * 2);
    };
    glow(32, 52, 28, "rgba(80,130,200,.22)");
    glow(90, 52, 34, "rgba(80,130,200,.20)");
    glow(212, 60, 34, "rgba(255,170,90,.16)");
    glow(26, 140, 26, "rgba(80,130,200,.16)");
    glow(190, 124, 40, "rgba(47,123,255,.10)");
    glow(31, 24, 24, "rgba(120,150,220,.10)");
    g.globalCompositeOperation = "source-over";
  }

  // ---- 被收回的实验室 ----
  function seal(t) {
    if (!state.lab.sealed) return;
    const x0 = OX + 236;
    g.fillStyle = "rgba(12,14,18,.72)"; g.fillRect(x0, 0, W - x0, H);
    // 斜向封条
    g.save();
    g.beginPath(); g.rect(x0, 0, W - x0, H); g.clip();
    const band = (y0, dir) => {
      for (let i = -40; i < 200; i++) {
        const x = x0 + i, y = OY + y0 + i * dir * .55;
        const c = (Math.floor(i / 4) % 2) ? "#E9C54A" : "#1B1E25";
        g.fillStyle = c; g.fillRect(x, y | 0, 1, 5);
      }
    };
    band(40, 1); band(150, -1);
    g.restore();
    P(x0, 0, 2, H, "#E9C54A");
    // 封条纸
    const px0 = x0 + 30, py0 = OY + 74;
    P(px0, py0, 22, 34, "#ECEDE6"); P(px0, py0, 22, 1, "#FFFFFF");
    for (let i = 0; i < 5; i++) P(px0 + 4, py0 + 6 + i * 4, 14 - (i % 2) * 4, 1, "#3A3F48");
    P(px0 + 12, py0 + 24, 7, 7, "#A33A3A"); P(px0 + 14, py0 + 26, 3, 3, "#ECEDE6");
  }

  // ---- 上班老登 ----
  const oldeng = { state: "away", x: 270, y: 40, timer: 0, clicks: 0, cooldown: 0 };
  function updateOldeng() {
    const visiting=state.lab.oldeng.present && !state.lab.sealed;
    if (visiting && oldeng.state==='away') { oldeng.state='entering'; oldeng.x=270; oldeng.y=40; }
    if (!visiting && oldeng.state!=='away') oldeng.state='leaving';
    if (oldeng.state==='entering') { oldeng.y+=.55; oldeng.x-=.12; if (oldeng.y>=84) oldeng.state='idle'; }
    if (oldeng.state==='leaving') { oldeng.y-=.5; oldeng.x+=.12; if (oldeng.y<40) { oldeng.state='away';bubble.hidden=true; } }
  }
  function drawOldeng(t) {
    if (oldeng.state === "away") return;
    g.save(); g.translate(OX, OY);
    const step = oldeng.state === "idle" ? 0 : (Math.floor(t / 160) % 2);
    g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect((oldeng.x + 1) | 0, (oldeng.y + 13) | 0, 8, 2);
    g.drawImage(crew.oldeng, oldeng.x | 0, (oldeng.y - step) | 0);
    if(state.lab.oldeng.visitor){g.save();g.font='8px sans-serif';g.textAlign='center';g.fillStyle='#e9bd75';g.fillText(state.lab.oldeng.visitor.name,oldeng.x+5,oldeng.y-9);g.restore();}
    P(oldeng.x + 9, oldeng.y + 9, 4, 4, "#3A2E26"); // 公文包
    if (oldeng.state === "idle" && (state.lab.oldeng.visitClicks || 0) < 5 && Math.floor(t / 500) % 2) {
      P(oldeng.x + 3, oldeng.y - 6, 3, 4, "#E9B341"); P(oldeng.x + 4, oldeng.y - 7, 1, 6, "#E9B341");
    }
    g.restore();
    placeBubble();
  }
  const bubble = document.getElementById("oldengBubble");
  const bubbleLine = document.getElementById("oldengLine");
  function placeBubble() {
    if (bubble.hidden) return;
    const [sx, sy] = toScreen(oldeng.x + 4.5, oldeng.y - 8);
    bubble.style.left = sx + "px"; bubble.style.top = sy + "px";
  }
  function hitOldeng(e) {
    if (oldeng.state !== "idle" && oldeng.state !== "entering") return false;
    const r = cv.getBoundingClientRect();
    const wx = (e.clientX - r.left) / S - OX, wy = (e.clientY - r.top) / S - OY;
    return wx >= oldeng.x - 3 && wx <= oldeng.x + 14 && wy >= oldeng.y - 8 && wy <= oldeng.y + 16;
  }
  cv.addEventListener("mousemove", e => cv.classList.toggle("hover-oldeng", hitOldeng(e)));
  function greet() {
    const message=onOldeng();
    if (!message) return;
    bubbleLine.textContent=message.line; bubble.hidden=false; placeBubble();
    if (message.pay) {
      const [x,y]=toScreen(oldeng.x+4,oldeng.y-4);
      const c=document.createElement("div"); c.className="coin"; c.textContent="+¥"+message.pay;
      c.style.left=x+"px";c.style.top=y+"px";overlay.appendChild(c);setTimeout(()=>c.remove(),1200);
    }
  }
  cv.addEventListener("click",e=>{if(hitOldeng(e))greet();});
  document.getElementById("callOldeng").addEventListener("click",greet);
  function drawCoffee(f) {
    if (!state.lab.facilities.includes('coffee')) return;
    g.save(); g.translate(OX, OY);
    P(106, 150, 16, 4, "#7E8590");
    P(108, 136, 12, 14, "#2B2F37"); P(108, 136, 12, 2, "#4A515D"); P(110, 140, 8, 3, "#9FD0FF");
    P(112, 145, 4, 4, "#E8ECF2"); P(113, 146, 2, 2, "#6B3F2A");
    if (f % 4 < 2) P(113, 132 - (f % 2), 1, 3, "rgba(230,230,230,.7)");
    g.restore();
  }

  // ---- 主循环 ----
  const t0 = performance.now();
  function frame(now) {
    const t = now - t0;
    tick++;
    g.imageSmoothingEnabled = false;
    room();
    const f = furniture(t);
    drawCoffee(f);
    g.save();g.translate(OX,OY);
    if(state.lab.facilities.includes('blanket')) {
      P(185,76,12,11,'#BAA886');P(185,77,12,2,'#ECDBC3');P(189,77,2,9,'#514D46');
      P(201,81,8,6,'#998D78');P(200,80,10,2,'#D1C392');
    }
    if(state.lab.facilities.includes('scope')) {
      P(48,46,15,13,'#A7ADB6');P(49,48,9,7,'#203D39');
      for(let i=0;i<8;i++)P(49+i,51+Math.round(Math.sin(i+f*.4)*2),1,1,'#80CEAB');
      P(60,48,2,2,'#49515E');P(60,53,2,2,'#49515E');
    }
    if(state.lab.facilities.includes('printer2')) {
      P(155,38,24,23,'#4A515D');P(157,40,20,18,'#20252C');P(158,44,18,1,'#AFB8C0');
      P(158+(f%13),44,3,4,'#CBD0D7');P(159,55,15,2,'#838D95');P(164,51,7,4,TEAM);
      P(155,61,24,4,'#939AA4');P(157,65,2,5,'#454A53');P(175,65,2,5,'#454A53');
    }
    g.restore();
    updateOldeng(t);
    drawOldeng(t);
    lighting(f);
    emit(tick);
    drawParticles();
    seal(t);
    requestAnimationFrame(frame);
  }
  layout();
  addEventListener("resize", layout);
  requestAnimationFrame(frame);

};
