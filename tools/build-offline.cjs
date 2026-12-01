const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const out=path.resolve(__dirname,'../dist/RM-Team-V2.html');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const bundle={pages:{},scripts:{},css:''};
const scenes=['index','setup','lab','card','match','report'];
const routingScript=`<script>
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(!link||link.hasAttribute('download'))return;
    const href=link.getAttribute('href');
    const route=/^(index|setup|lab|card|match|report)\\.html$/.exec(href);
    if(route){event.preventDefault();parent.RMOffline.go(route[1]);}
    else if(href.startsWith('#')){
      event.preventDefault();document.getElementById(href.slice(1))?.scrollIntoView();
    }
  },true);
<\/script>`;
function loadScript(file) {
  if(Object.hasOwn(bundle.scripts,file))return;
  let s=read(file)
    .replace(/\blocalStorage\b/g,'parent.RMOffline.storage')
    .replaceAll("location.replace(scene+'.html')","parent.RMOffline.go(scene,true)")
    .replaceAll('location.replace("index.html")','parent.RMOffline.go("index",true)')
    .replaceAll('location.reload()','parent.RMOffline.reload()');
  if(/\blocation\s*\.\s*(?:href|assign|replace|reload)\b/.test(s))throw Error('Unmapped navigation in '+file);
  bundle.scripts[file]=s.replace(/<\/script/gi,'<\\/script');
}
for(const name of scenes) {
  let html=read(name+'.html').replace(/<link\b[^>]*?href="assets\/tokens\.css"[^>]*>/,'<!--RM:STYLE-->')
    .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>{loadScript(file);return '<!--RM:JS:'+file+'-->';})
    .replace('</head>',()=>routingScript+'\n</head>');
  if(/<(?:link|script|img)\b[^>]*?\b(?:href|src)="(?!data:)/i.test(html))throw Error('External asset in '+name);
  bundle.pages[name]={title:html.match(/<title>([^<]+)<\/title>/)[1],template:html};
}
const font='fusion-pixel-12px-proportional-zh_hans.otf.woff2';
const data=fs.readFileSync(path.join(root,'assets/fonts',font)).toString('base64');
bundle.css=read('assets/tokens.css').replace('./fonts/'+font,'data:font/woff2;base64,'+data);
const fontDir=path.join(root,'assets/fonts');
const licenses=['OFL.txt',...fs.readdirSync(path.join(fontDir,'LICENSES'),{recursive:true})
  .filter(f=>fs.statSync(path.join(fontDir,'LICENSES',f)).isFile()).map(f=>path.join('LICENSES',f))];
const licenseText=licenses.map(f=>f+'\n'+fs.readFileSync(path.join(fontDir,f),'utf8')).join('\n\n');
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const shell=fs.readFileSync(path.join(__dirname,'standalone-shell.js'),'utf8');
const output=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>RM 战队 V2 · 手机离线版</title>
<style>html,body{margin:0;width:100%;height:100%;background:#1b2029;color:#eef0ec}body{display:flex;flex-direction:column;font:14px system-ui,sans-serif}#viewport{flex:1;min-height:0}iframe{width:100%;height:100%;border:0;display:block}#save-note{padding:6px 10px;background:#292f39;font-size:12px}</style>
</head><body><div id="save-note" hidden>这个打开方式限制自动存档。退出前请到首页「存档管理」导出进度，下次可以导入。</div>
<main id="viewport"></main><noscript>请用支持 JavaScript 的浏览器打开这份离线游戏。</noscript>
<script type="application/json" id="game-files">${json(bundle)}</script>
<script type="application/json" id="font-licenses">${json(licenseText)}</script>
<script>${shell}</script></body></html>`;
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,output);
console.log(path.basename(out),fs.statSync(out).size+' bytes',Object.keys(bundle.scripts).length+' inline scripts');
