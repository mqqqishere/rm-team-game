(() => {
  "use strict";

  const run = RMStore.loadRun();
  if (run?.scene !== "report" || !run.ending) { RMStore.goto(run); return; }
  const {teamColor:TEAM, teamName:TEAM_NAME, seasonLabel:SEASON, ending, ledger} = run;
  const mode = ending.mode;
  const candidate = RMStore.previewCar(run);
  const route = run.routes.find(r => r.id === candidate.routeId);
  const node = id => document.getElementById(id);
  const text = (id, value) => { node(id).textContent = value; };
  const retired = () => RMStore.loadMeta().garage.some(c => c.id === candidate.id) || run.retiredCarId === candidate.id;
  function award() {
    if (ending.reasonCode === "champ") return ["钢铁洪流奖","主力车的测试记录最后都写上了同一个词：冠军。这份奖由每一届留下过一颗螺丝的人共享。"];
    const counts = [
      [ledger.burned6020,"6020 衣冠冢守墓人","器材柜里空出来的电机盒可以摞一排。下届采购第一件事，是在云台旁边贴一张限流表。"],
      [ledger.spaghettiCount,"三维塑料炒面主厨","喷嘴把图纸翻译成了一盘盘塑料丝。等下一届学弟来，先教他把首层看完再走。"],
      [run.deck.curses.length,"热熔胶首席工程师","把欠账、飞线和临时补丁写进交接本，是这届队伍留给后辈最实在的礼物。"],
      [ledger.grinderCount,"检录口铝屑收藏家","每一撮铝屑旁边都写着原来的尺寸，下一版图纸终于知道要让多少了。"]
    ].sort((a,b) => b[0] - a[0]);
    return counts[0][0] ? counts[0].slice(1) : ["一届一册交接本","模块进度、资金往来、出场记录都装订在这里。翻到最后一页，给下一届空出了一行。"];
  }
  const [awardTitle, awardQuote] = award();
  const entries = ledger.notableMoments.filter(m => m.title).slice().reverse();
  const seen = new Set();
  const moments = entries.filter(m => !seen.has(m.title) && seen.add(m.title)).slice(0,3).reverse()
    .map(m => [m.title, m.desc || ""]);
  if (!moments.length) moments.push([ending.rankTitle, ending.rankSub]);
  const d = {
    masthead:mode === "good" ? "喜报" : "悲报",
    seal:mode === "good" ? "入围\n春茧" : "封存\n归档",
    rank:ending.rankTitle, sub:ending.rankSub, moments,
    stats:[
      ["烧毁 6020","×" + ledger.burned6020],
      ["百团大战",`招 ${ledger.recruited}  退 ${ledger.quit}  剩 ${run.squads.reduce((sum,s) => sum+s.heads,0)}`],
      ["捞钱总额",Math.round(ledger.totalRaised).toLocaleString("zh-CN"),true],
      ["3D 打印炒面",ledger.spaghettiCount + " 盘"], ["实验室通宵",ledger.allNighters + " 晚"],
      ["检录口角磨机",ledger.grinderCount + " 次"], ["报销被驳回",ledger.reimburseRejected + " 次"],
      ["老登被化缘",ledger.oldengClicks + " 次"]
    ],
    awardName:(run.awards?.length?"RM AWARD · "+run.awards.join(" / "):"年度颁发 · "+awardTitle), awardQuote,
    carName:"退役老车「" + candidate.name + "」", carDesc:candidate.rankTag,
    carBonus:candidate.defectNote || `${route.name}传承 +${candidate.inheritPts} 分 · 造价减免 ¥${candidate.costDiscount.toLocaleString("zh-CN")}`
  };
  const spriteType = {infantry:"infantry",hero:"hero",vision:"sentry",supercap:"infantry"}[candidate.routeId] || "infantry";
  function historyEntry(parent, title, description) {
    const row=document.createElement("div"), b=document.createElement("b");
    row.className="pm-item";
    b.textContent=title;
    row.append(b, document.createTextNode(description));
    parent.append(row);
  }
  function render() {
    RMPixel.setTeamColor(TEAM);
    node("posterCard").className="poster mode-"+mode;
    for (const [id,value] of Object.entries({
      posterTeamName:TEAM_NAME, posterSeason:SEASON, headerSeason:SEASON+"归档",
      clampLeft:TEAM_NAME+" 战报封签", clampRight:SEASON, posterSeal:d.seal,
      masthead:d.masthead,rankLine:d.rank,rankSub:d.sub,awardName:d.awardName,
      awardQuote:d.awardQuote,carName:d.carName,carDesc:d.carDesc,carBonus:d.carBonus,
      qrSub:SEASON+" · "+run.runId.slice(-6)
    })) text(id,value);
    RMPixel.blit(node("posterBadge"),RMPixel.badge(TEAM),2);
    for (const [label,value,money] of d.stats) {
      const row=document.createElement("div"), k=document.createElement("span"), v=document.createElement("span");
      row.className="stat-cell"; k.className="k"; k.textContent=label;
      v.className=money?"v gold-val":"v"; v.textContent=(money?"¥":"")+value;
      row.append(k,v); node("statsGrid").append(row);
    }
    for (const [title,desc] of d.moments) historyEntry(node("posterMoments"),title,desc);
    if (!run.matchHistory.length) text("matchHistory","本届在赛前封车。");
    for (const m of run.matchHistory) {
      historyEntry(node("matchHistory"),RMData.match_pool.stages[m.stage].name+" · "+m.score+" 分",m.title);
    }
    const meta = RMStore.loadMeta();
    for (const h of meta.hallOfFame) historyEntry(node("hallHistory"),h.season+" · "+h.teamName,h.rankTitle);
    const fresh = RMData.achievements.filter(a => run.newAchievements?.includes(a.id));
    text("newAchievements",fresh.length ? fresh.map(a => a.name).join(" · ") : "本届没有新解锁的成就。");
    const off=document.createElement("canvas");
    off.width=36; off.height=24;
    RMPixel.drawRobot(off.getContext("2d"),3,2,{type:spriteType,led:"red",team:TEAM,frame:0,dead:!!candidate.defectNote});
    RMPixel.blit(node("legacyRobot"),off,3);
    drawQR();
  }
  const filed=document.createElement('section');node('garageStatus').after(filed);
  function renderAssets(){
    filed.replaceChildren();const eligible=RMEng.fixed.filter(id=>run.lab.facilities.includes(id));
    if(!eligible.length||ending.reasonCode==='lab_lost')return;
    const m=RMStore.loadMeta(),limit=['top4','champ'].includes(ending.reasonCode)?2:1;
    const p=document.createElement('p');p.textContent=run.assetsFiled?'固定资产已登记。':'给最多 '+limit+' 件设备贴学院固定资产条码，下届每件校准 ¥150。';filed.append(p);
    if(run.assetsFiled)return;
    for(const id of eligible){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.value=id;input.checked=m.labHeirlooms.includes(id);label.append(input,RMData.facilities.find(f=>f.id===id).name+' ');filed.append(label);}
    const b=document.createElement('button');b.className='btn-machine';b.textContent='登记固定资产';b.onclick=()=>{
      const ids=Array.from(filed.querySelectorAll('input:checked'),el=>el.value),latest=RMStore.loadRun();
      if(ids.length>limit){toast('本届最多登记 '+limit+' 件。');return;}
      if(latest?.runId===run.runId&&RMEng.keep(latest,ids)){run.assetsFiled=true;renderAssets();}
    };filed.append(b);
  }
  renderAssets();
  function renderGarage() {
    const stored=retired();
    node("btnRetire").disabled=stored;
    text("btnRetire",stored ? "老车已入库" : "确认老车入库");
    text("garageStatus",stored ? `「${candidate.name}」已存入车库，下届建队时可选。` : `本届退役「${candidate.name}」，确认入库后可供下一届继承。`);
  }
  node("btnRetire").addEventListener("click",()=>{
    const latest=RMStore.loadRun();
    if (latest?.runId !== run.runId || latest?.scene !== "report") { RMStore.goto(latest); return; }
    const car=RMStore.retire(latest);
    if (car) { renderGarage(); toast("已入库 · "+car.name); }
  });
  RMAudio.play(mode === "good" ? "winChord" : "failThud");

  function drawQR() {
    const c = document.getElementById("qrCanvas");
    const n = 21;
    c.width = n; c.height = n;
    const g = c.getContext("2d");
    g.fillStyle = "#EEF0EC"; g.fillRect(0, 0, n, n);
    g.fillStyle = "#141820";
    const finder = (ox, oy) => {
      g.fillRect(ox, oy, 7, 7);
      g.fillStyle = "#EEF0EC"; g.fillRect(ox + 1, oy + 1, 5, 5);
      g.fillStyle = "#141820"; g.fillRect(ox + 2, oy + 2, 3, 3);
    };
    finder(0, 0); finder(14, 0); finder(0, 14);
    const mark = Array.from(run.runId).reduce((v,c) => ((v * 31) + c.charCodeAt(0)) | 0, 0);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
        const hash = Math.sin((x * 37 + y * 91 + mark)) * 10000;
        if (hash - Math.floor(hash) > 0.48) g.fillRect(x, y, 1, 1);
      }
    }
  }


  function toast(msg) {
    const old = document.querySelector(".toast");
    if (old) old.remove();
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ---------- 原生 Canvas 生成可下载 PNG ---------- */
  function lines(ctx,text,maxW){
    const out=[];let line='';
    for(const ch of String(text)){
      if(ch==='\n'){out.push(line);line='';continue;}
      if(line && ctx.measureText(line+ch).width>maxW){out.push(line);line='';}
      line+=ch;
    }
    if(line || !out.length)out.push(line);return out;
  }
  function wrapText(ctx,text,x,y,maxW,lineH){
    const rows=lines(ctx,text,maxW);rows.forEach((line,i)=>ctx.fillText(line,x,y+i*lineH));return y+rows.length*lineH;
  }

  document.getElementById("btnSaveImg").addEventListener("click", () => {

    const W=720,c=document.createElement('canvas'),g=c.getContext('2d');
    const blocks=d.moments.map(([title,desc])=>{
      g.font='700 16px "Noto Sans SC", sans-serif';const headings=lines(g,title,W-136);
      g.font='14px "Noto Sans SC", sans-serif';const body=lines(g,desc,W-136);
      return {headings,body,height:20+headings.length*22+body.length*20+10};
    });
    const H=994+blocks.reduce((n,b)=>n+b.height+10,0);
    c.width=W;c.height=H;

    const isGood = mode === "good";

    g.fillStyle = isGood ? "#77151C" : "#D8D8D2";
    g.fillRect(0, 0, W, H);
    if (isGood) {
      g.fillStyle = "rgba(233,179,65,.10)";
      for (let x = 0; x < W; x += 12) {
        for (let y = 0; y < H; y += 12) g.fillRect(x, y, 1, 1);
      }
    } else {
      const soot = g.createRadialGradient(W - 52, 112, 8, W - 52, 112, 520);
      soot.addColorStop(0, "rgba(30,27,23,.39)");
      soot.addColorStop(1, "rgba(30,27,23,0)");
      g.fillStyle = soot;
      g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(46,41,36,.035)";
      for (let y = 0; y < H; y += 7) g.fillRect(0, y, W, 1);
    }
    g.strokeStyle = isGood ? "#E9B341" : "#353330";
    g.lineWidth = 4; g.strokeRect(24, 24, W - 48, H - 48);
    g.lineWidth = 1; g.strokeRect(32, 32, W - 64, H - 64);
    if (!isGood) {
      for (const [x,y,angle] of [[38,34,-.32],[W-38,34,.32],[W-30,H-144,-.17]]) {
        g.save(); g.translate(x,y); g.rotate(angle);
        g.fillStyle="#29282B"; g.fillRect(-46,-9,92,18);
        g.fillStyle="rgba(255,255,255,.055)";
        for (let k = -44; k < 43; k += 5) g.fillRect(k,-9,2,18);
        g.restore();
      }
    }
    g.save(); g.translate(W-90,88); g.rotate(-.12);
    g.strokeStyle = g.fillStyle = isGood ? "#E9B341" : "#3D3A36";
    g.lineWidth=2; g.strokeRect(-29,-30,58,60);
    g.font='900 17px "Noto Serif SC", serif'; g.textAlign="center";
    d.seal.split("\n").forEach((line,i)=>g.fillText(line,0,-2+i*21));
    g.restore();

    // 顶栏队徽 + 队名
    g.imageSmoothingEnabled = false;
    g.drawImage(RMPixel.badge(TEAM), 54, 54, 48, 54);
    g.fillStyle = isGood ? "#FFF8EC" : "#1D222B";
    g.font = '900 26px "Noto Sans SC", sans-serif';
    g.fillText(TEAM_NAME, 114, 78);
    g.fillStyle = isGood ? "#E9B341" : "#545C69";
    g.font = '24px "Fusion Pixel", monospace';
    g.fillText(SEASON, 114, 108);

    // 喜报/悲报主标题
    g.textAlign = "center";
    g.fillStyle = isGood ? "#F4C95D" : "#1D222B";
    g.font = '900 72px "Noto Serif SC", serif';
    g.fillText(d.masthead, W / 2, 195);
    g.fillStyle = isGood ? "#FFF8EC" : "#2E2B28";
    g.font = '900 34px "Noto Serif SC", serif';
    g.fillText(d.rank, W / 2, 246, W - 104);
    g.font = '16px "Noto Sans SC", sans-serif';
    g.fillStyle = isGood ? "#EEDAC2" : "#545C69";
    g.fillText(d.sub, W / 2, 278, W - 104);

    // 8 项统计网格
    g.textAlign = "left";
    let sy = 316;
    d.stats.forEach(([k, v, isMoney], idx) => {
      const col = idx % 2, row = Math.floor(idx / 2);
      const x = 52 + col * 314, y = sy + row * 68;
      g.fillStyle = isGood ? "rgba(30,6,8,.35)" : "rgba(255,255,255,.45)";
      g.fillRect(x, y, 300, 58);
      g.strokeStyle = isGood ? "rgba(233,179,65,.4)" : "rgba(45,43,40,.3)";
      g.strokeRect(x, y, 300, 58);
      g.fillStyle = isGood ? "#EEDAC2" : "#545C69";
      g.font = '14px "Noto Sans SC", sans-serif';
      g.fillText(k, x + 12, y + 22);
      g.fillStyle = isGood ? (isMoney ? "#E9B341" : "#FCE6B0") : "#1D222B";
      g.font = isMoney ? '24px "Fusion Pixel", monospace' : '12px "Fusion Pixel", monospace';
      g.fillText(isMoney ? "¥" + v : v, x + 12, y + 46);
    });

    // 名场面
    let my = 620;
    g.fillStyle = isGood ? "#F4C95D" : "#1D222B";
    g.font = '900 18px "Noto Sans SC", sans-serif';
    g.fillText("年度名场面", 52, my);
    my += 16;
    blocks.forEach(block => {
      g.fillStyle = isGood ? "rgba(30,6,8,.28)" : "rgba(65,61,57,.12)";
      g.fillRect(52, my, W - 104, block.height);
      g.fillStyle = isGood ? "#E9B341" : "#353330";
      g.fillRect(52, my, 4, block.height);
      g.fillStyle = isGood ? "#FFF8EC" : "#1D222B";
      g.font = '700 16px "Noto Sans SC", sans-serif';
      block.headings.forEach((line,i)=>g.fillText(line,68,my+24+i*22));
      g.fillStyle = isGood ? "#E8D2B8" : "#403D39";
      g.font = '14px "Noto Sans SC", sans-serif';
      block.body.forEach((line,i)=>g.fillText(line,68,my+24+block.headings.length*22+i*20));
      my += block.height+10;
    });

    // 评语
    g.fillStyle = isGood ? "rgba(233,179,65,.12)" : "rgba(29,34,43,.08)";
    g.fillRect(52, my + 8, W - 104, 128);
    g.fillStyle = isGood ? "#F5CE6B" : "#1D222B";
    g.font = '900 18px "Noto Serif SC", serif';
    g.fillText(d.awardName, 68, my + 36);
    g.fillStyle = isGood ? "#FFF8EC" : "#2E2B28";
    g.font = '15px "Noto Sans SC", sans-serif';
    wrapText(g, d.awardQuote, 68, my + 66, W - 136, 23);

    // 底部老车与二维码
    const by = H - 194;
    const off = document.createElement("canvas");
    off.width = 36; off.height = 24;
    RMPixel.drawRobot(off.getContext("2d"), 3, 2, { type: spriteType, led: "red", team: TEAM, frame: 0, dead: !!candidate.defectNote });
    g.drawImage(off, 54, by, 108, 72);
    g.fillStyle = isGood ? "#FFF8EC" : "#1D222B";
    g.font = '700 17px "Noto Sans SC", sans-serif';
    g.fillText(d.carName, 174, by + 26);
    g.fillStyle = isGood ? "#E9B341" : "#545C69";
    g.font = '12px "Fusion Pixel", monospace';
    wrapText(g, d.carBonus, 174, by + 54, 370, 18);
    g.drawImage(document.getElementById("qrCanvas"), W - 140, by - 4, 84, 84);
    g.fillText(SEASON+" · "+run.runId.slice(-6), 54, H - 68);

    try {
      const a = document.createElement("a");
      a.download = `${TEAM_NAME}-${SEASON}-${d.masthead}.png`;
      a.href = c.toDataURL("image/png");
      a.click();
      toast(`已生成战报图：${TEAM_NAME}-${SEASON}-${d.masthead}.png`);
    } catch {
      toast("已绘制战报长图，请使用浏览器截图保存");
    }
  });

  render();
  renderGarage();
})();
