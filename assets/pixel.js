/* =========================================================
   RMPixel — 极小的像素画工具集（无依赖）
   - 用字符矩阵定义精灵，支持调色板替换（战队色 T / t）
   - 人物：正面站立 front / 背面坐姿 back / 上班老登 oldeng
   - 机器人：infantry 步兵 / hero 英雄 / sentry 哨兵（矩形绘制）
   ========================================================= */
(function (global) {
  "use strict";

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  }
  /** amt < 0 变暗，amt > 0 变亮（-1..1） */
  function shade(hex, amt) {
    const [r, g, b] = hexToRgb(hex);
    if (amt < 0) return rgbToHex(r * (1 + amt), g * (1 + amt), b * (1 + amt));
    return rgbToHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
  }

  /* ---------- 精灵编译 ---------- */
  const cache = new Map();
  function compile(rows, pal, key) {
    if (key && cache.has(key)) return cache.get(key);
    const h = rows.length, w = rows[0].length;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d");
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const ch = rows[y][x];
        if (ch === "." || ch === " " || !pal[ch]) continue;
        g.fillStyle = pal[ch];
        g.fillRect(x, y, 1, 1);
      }
    }
    if (key) cache.set(key, c);
    return c;
  }

  /* ---------- 人物精灵 ---------- */
  const SPR = {
    front: [
      "..ooooo..",
      ".ohhhhho.",
      "ohhhhhhho",
      "ohsssssho",
      "ossesesso",
      ".ossssso.",
      ".oTTTTTo.",
      "oTTTTTTTo",
      "oTtTTTtTo",
      "osTTTTTso",
      ".oTTTTTo.",
      ".oppoppo.",
      ".oppoppo.",
      ".okkokko."
    ],
    back: [
      "..ooooo..",
      ".ohhhhho.",
      "ohhhhhhho",
      "ohhhhhhho",
      ".ohhhhho.",
      ".oTTTTTo.",
      "oTTTTTTTo",
      "oTTtTtTTo",
      "oTTTTTTTo",
      ".oTTTTTo."
    ],
    // 上班老登：衬衫、领带、眼镜、发际线后移
    oldeng: [
      "..ooooo..",
      ".ohsssho.",
      "ohsssssho",
      "ohsssssho",
      "oggsggsgo",
      ".ossssso.",
      ".oWWnWWo.",
      "oWWWnWWWo",
      "oWWWnWWWo",
      "osWWWWWso",
      ".oWWWWWo.",
      ".oppoppo.",
      ".oppoppo.",
      ".okkokko."
    ],
    // 躺在行军床上睡觉（横向）
    sleeper: [
      "..ooo.oooooooooo...",
      ".ohhhoTTTTTTTTTTo..",
      "ohhhsoTTtTTTTtTTTo.",
      "ohhsso TTTTTTTTTpo.".replace(" ", "T"),
      ".ooooooooooooooooo."
    ]
  };

  const HAIR = ["#2A2320", "#3B2C22", "#1D1D24", "#5A4636", "#6B3F2A"];
  const SKIN = ["#F2C9A0", "#E3B48C", "#CB9470"];

  function personPalette(o) {
    const team = o.team || "#20C9A6";
    return {
      o: "#141820",
      h: o.hair || HAIR[0],
      s: o.skin || SKIN[0],
      e: "#141820",
      T: team,
      t: o.teamShade || shade(team, -0.32),
      p: o.pants || "#3A4152",
      k: "#1B1E25",
      W: "#E8ECF2",
      n: "#2B3A63",
      g: "#9FD0FF"
    };
  }

  /** 返回一个离屏 canvas（原始像素尺寸） */
  function person(kind, o) {
    o = o || {};
    const pal = personPalette(o);
    const key = [kind, pal.h, pal.s, pal.T, pal.t, pal.p].join("|");
    return compile(SPR[kind], pal, key);
  }

  /* ---------- 机器人（矩形绘制） ---------- */
  function px(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x | 0, y | 0, w, h); }

  /**
   * 步兵 24x20。o.led: 'red'|'blue'; o.team: 战队色; o.frame: 动画帧; o.spin: 小陀螺
   */
  function drawRobot(g, x, y, o) {
    o = o || {};
    const type = o.type || "infantry";
    const led = o.led === "blue" ? "#2F7BFF" : "#FF3046";
    const ledHi = o.led === "blue" ? "#A9C8FF" : "#FFB0B8";
    const team = o.team || "#20C9A6";
    const f = o.frame || 0;
    const blink = o.dead ? false : true;

    const bodyW = type === "hero" ? 26 : 20;
    const cx = x + 2;
    // 影子
    g.fillStyle = "rgba(0,0,0,.28)";
    g.fillRect(x + 1, y + 18, bodyW + 2, 2);

    // 轮子（麦轮滚子条纹随帧移动）
    const wheels = [[x, y + 10], [x + bodyW, y + 10]];
    wheels.forEach(([wx, wy]) => {
      px(g, wx, wy, 4, 8, "#191B20");
      for (let i = 0; i < 4; i++) {
        const yy = wy + ((i * 2 + f) % 8);
        px(g, wx + 1, yy, 2, 1, "#4B505A");
      }
    });

    // 底盘
    px(g, cx, y + 10, bodyW, 8, "#3A3F48");
    px(g, cx, y + 10, bodyW, 1, "#5A616D");
    px(g, cx + 1, y + 9, bodyW - 2, 2, "#23262C");          // 碳板顶
    px(g, cx, y + 16, bodyW, 1, team);                        // 战队色饰条
    px(g, cx, y + 17, bodyW, 1, "#262A31");

    // 装甲板（小陀螺时左右交替出现在正面/侧面）
    const spinPhase = o.spin ? Math.floor(f / 2) % 3 : 0;
    const ax = cx + (bodyW / 2 | 0) - 4 + (spinPhase === 1 ? -5 : spinPhase === 2 ? 5 : 0);
    px(g, ax, y + 12, 8, 4, "#15171C");
    px(g, ax + 3, y + 13, 2, 2, "#E8ECF2");                    // 编号贴纸
    if (blink) {
      px(g, ax - 1, y + 12, 1, 4, led);
      px(g, ax + 8, y + 12, 1, 4, led);
      px(g, ax - 1, y + 13, 1, 1, ledHi);
      px(g, ax + 8, y + 13, 1, 1, ledHi);
    }
    if (o.spin) {
      g.fillStyle = "rgba(220,230,255,.35)";
      g.fillRect(cx - 3, y + 11 + (f % 3), 2, 1);
      g.fillRect(cx + bodyW + 1, y + 14 - (f % 3), 2, 1);
    }

    if (type === "sentry") {
      // 哨兵：高立柱 + 双云台
      px(g, cx + bodyW / 2 - 1, y - 6, 3, 16, "#2B2F37");
      px(g, cx + 3, y - 9, 14, 4, "#4A515D");
      px(g, cx + 4, y - 8, 2, 2, "#9FD0FF");
      px(g, cx + 17, y - 8, 6, 2, "#2B2F37");
      px(g, cx + 3, y + 1, 12, 4, "#4A515D");
      px(g, cx + 15, y + 2, 6, 2, "#2B2F37");
      return;
    }

    // 云台
    px(g, cx + bodyW / 2 - 3, y + 6, 6, 3, "#2B2F37");          // yaw 座
    const gw = type === "hero" ? 12 : 10;
    const gx = cx + bodyW / 2 - gw / 2;
    px(g, gx, y + 1, gw, 6, "#4A515D");
    px(g, gx, y + 1, gw, 1, "#6A7280");
    px(g, gx + 1, y + 3, 2, 2, "#9FD0FF");                      // 相机
    px(g, gx + 1, y + 3, 1, 1, "#FFFFFF");
    // 枪管：英雄 42mm 更粗更长
    const bl = type === "hero" ? 10 : 8, bh = type === "hero" ? 3 : 2;
    px(g, gx + gw, y + 3, bl, bh, "#2B2F37");
    px(g, gx + gw + bl - 1, y + 3, 1, bh, "#15171C");
    if (o.firing && f % 4 < 2) {
      px(g, gx + gw + bl, y + 3, 2, bh, "#FFE7A0");
    }
  }

  /** 像素队徽（盾形）尺寸 16x18 */
  const BADGE = [
    "oooooooooooooooo",
    "oTTTTTTTTTTTTTTo",
    "oTTTTTTTTTTTTTTo",
    "oTTTWWWWWWWWTTTo",
    "oTTWWttttttWWTTo",
    "oTTWttWWWWttWTTo",
    "oTTWtWWttWWtWTTo",
    "oTTWtWttttWtWTTo",
    "oTTWtWWttWWtWTTo",
    "oTTWttWWWWttWTTo",
    "oTTWWttttttWWTTo",
    ".oTTWWWWWWWWTTo.",
    ".oTTTTTTTTTTTTo.",
    "..oTTTTTTTTTTo..",
    "...oTTTTTTTTo...",
    "....oTTTTTTo....",
    ".....ooTToo.....",
    ".......oo......."
  ];
  function badge(team) {
    const pal = { o: "#141820", T: team, t: shade(team, -0.35), W: "#EEF0EC" };
    return compile(BADGE, pal, "badge|" + team);
  }

  /** 把离屏像素画放大到一个 <canvas> 上（整数倍） */
  function blit(target, src, scale) {
    target.width = src.width * scale;
    target.height = src.height * scale;
    const g = target.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(src, 0, 0, target.width, target.height);
  }

  function setTeamColor(hex) {
    const r = document.documentElement.style;
    r.setProperty("--team", hex);
    r.setProperty("--team-shade", shade(hex, -0.32));
  }

  global.RMPixel = { shade, compile, person, drawRobot, badge, blit, setTeamColor, HAIR, SKIN };
})(window);
