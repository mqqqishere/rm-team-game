(() => {
  'use strict';
  let ctx, pending;
  function activate() {
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      const ready=ctx.state==='running'?Promise.resolve():ctx.resume();
      ready.then(()=>{if(pending){const cue=pending;pending=null;play(cue);}}).catch(()=>{});
    } catch { /* 浏览器没有音频输出时仍可继续游戏。 */ }
  }
  function tone(hz, endHz, delay, length, type='sine', volume=.065) {
    const t=ctx.currentTime+delay, oscillator=ctx.createOscillator(), gain=ctx.createGain();
    oscillator.type=type; oscillator.frequency.setValueAtTime(hz,t);
    oscillator.frequency.exponentialRampToValueAtTime(endHz,t+length);
    gain.gain.setValueAtTime(.001,t); gain.gain.exponentialRampToValueAtTime(volume,t+.008);
    gain.gain.exponentialRampToValueAtTime(.001,t+length);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(t); oscillator.stop(t+length+.01);
  }
  function noise(length,volume) {
    const n=Math.ceil(ctx.sampleRate*length), buffer=ctx.createBuffer(1,n,ctx.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<n;i++) samples[i]=(Math.random()*2-1)*volume*(1-i/n)**3;
    const src=ctx.createBufferSource(); src.buffer=buffer; src.connect(ctx.destination); src.start();
  }
  function play(name) {
    if(RMStore.loadMeta().soundMuted) return;
    if(!ctx || ctx.state!=='running'){
      if(name==='winChord' || name==='failThud' || name==='chatPing') pending=name;
      return;
    }
    switch(name) {
      case 'chatPing': tone(660,710,0,.065); tone(875,920,.08,.10); break;
      case 'coin': tone(1150,1530,0,.08,'triangle'); tone(1860,1940,.07,.16); break;
      case 'spark6020': noise(.13,.17); tone(330,55,0,.13,'sawtooth',.035); break;
      case 'cardPlay': noise(.085,.09); break;
      case 'bossHit': tone(115,40,0,.17,'triangle',.16); break;
      case 'judgeFlip': noise(.045,.08); tone(190,75,0,.09,'triangle'); break;
      case 'winChord': [392,494,587].forEach((f,i)=>tone(f,f,i*.07,.35,'triangle',.065)); break;
      case 'failThud': tone(147,37,0,.45,'triangle',.16); noise(.12,.08); break;
    }
  }
  window.RMAudio={play};
  for(const type of ['pointerdown','keydown']) document.addEventListener(type,activate,{once:true,capture:true});
  function mount() {
    const host=document.querySelector('.top-actions, .bug-controls, .top-switch, .transport, .top-meta, header.topbar, header.scorebug');
    // Prefer a controls group to adding another grid column in the mobile header.
    const controls=document.querySelector('.top-actions, .bug-controls, .top-switch, .transport, .top-meta') || host;
    if(!controls) return;
    const button=document.createElement('button'); button.type='button'; button.className='btn-machine rm-sound';
    button.style.cssText='flex:none;min-width:36px;min-height:36px;padding:4px 7px;line-height:1;display:inline-grid;place-items:center';
    const render=()=>{
      const muted=RMStore.loadMeta().soundMuted;
      button.setAttribute('aria-pressed',String(muted)); button.setAttribute('aria-label',muted?'开启音效':'关闭音效');
      button.title=button.getAttribute('aria-label');
      button.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/>'+(muted?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>')+'</svg>';
    };
    button.addEventListener('click',()=>{
      const m=RMStore.loadMeta(); m.soundMuted=!m.soundMuted; RMStore.saveMeta(m); render();
      if(!m.soundMuted) {activate(); play('chatPing');}
    });
    controls.append(button);render();
    window.addEventListener('storage',e=>{if(e.key==='rm_game_meta_v1') render();});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true}); else mount();
})();
