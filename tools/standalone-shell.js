(() => {
  'use strict';
  const bundle=JSON.parse(document.getElementById('game-files').textContent);
  const stage=document.getElementById('viewport');
  const scenes=bundle.pages;
  let current, ticket=0, pendingNavigation=false;
  const temporary=new Map();
  let storage;
  try {
    const key='rm_offline_probe_'+Math.random().toString(36).slice(2);
    localStorage.setItem(key,'1');localStorage.removeItem(key);storage=localStorage;
  } catch {
    storage={
      getItem:key=>temporary.get(key)??null,
      setItem:(key,value)=>temporary.set(key,String(value)),
      removeItem:key=>temporary.delete(key)
    };
    document.getElementById('save-note').hidden=false;
  }
  const sceneFromHash=()=>Object.hasOwn(scenes,location.hash.slice(1))?location.hash.slice(1):'index';
  function mount(scene) {
    // Defer removal until the current page's input/save handler has returned.
    const myTicket=++ticket;
    pendingNavigation=true;
    queueMicrotask(()=>{
      if(ticket!==myTicket)return;
      pendingNavigation=false;current=scene;
      const frame=document.createElement('iframe');
      frame.title=scenes[scene].title;
      frame.dataset.scene=scene;
      document.title=scenes[scene].title;
      const html=scenes[scene].template
        .replace('<!--RM:STYLE-->',()=>'<style>'+bundle.css+'</style>')
        .replace(/<!--RM:JS:([a-zA-Z0-9_./-]+)-->/g,(_,id)=>'<script>'+bundle.scripts[id]+'<\/script>');
      frame.srcdoc=html;
      stage.replaceChildren(frame);
    });
  }
  function go(scene,replace=false) {
    if(!Object.hasOwn(scenes,scene))scene='index';
    if(scene!==current){
      try { history[replace?'replaceState':'pushState'](null,'','#'+scene); } catch {}
    }
    mount(scene);
  }
  window.RMOffline={storage,go,reload:()=>mount(current||'index')};
  function followHistory(){const scene=sceneFromHash();if(!pendingNavigation && scene!==current)mount(scene);}
  window.addEventListener('popstate',followHistory);
  window.addEventListener('hashchange',followHistory);
  mount(sceneFromHash());
})();
