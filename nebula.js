javascript:(function(){
if(window.__nbx){window.__nbx.toggle();if(typeof completion==="function")completion(null);return;}
const RAW=window.__nbxT||{};
const _st=RAW.st||window.setTimeout.bind(window),_si=RAW.si||window.setInterval.bind(window),_raf=RAW.raf||window.requestAnimationFrame.bind(window);
let TW=window;const GE=s=>TW.eval(s);
/* Zeit-Hook (läuft auch als Text im Spiel-Fenster): skaliert performance.now, Date.now, rAF, Timer */
function speedHook(k){
var w=window;if(w.__nbxT){w.__nbxT.k=k;return;}
var T=w.__nbxT={k:k,f:1,halt:false};
var pn=w.performance.now.bind(w.performance),dn=Date.now,st=w.setTimeout.bind(w),si=w.setInterval.bind(w),raf=w.requestAnimationFrame.bind(w);
T.st=st;T.si=si;T.raf=raf;
var base=pn(),d0=dn(),r0=base,v0=base;
function now(){var r=pn();v0+=(r-r0)*T.k;r0=r;return v0;}
w.performance.now=now;
Date.now=function(){return d0+(now()-base);};
w.requestAnimationFrame=function(cb){if(T.skip||T.halt)return 0;return raf(function(){var n=Math.max(1,T.f|0);if(n>1){T.skip=true;try{for(var i=1;i<n;i++)cb(now());}finally{T.skip=false;}}cb(now());});};
w.setTimeout=function(f,d){if(T.halt)return 0;var a=[].slice.call(arguments,2);return st.apply(w,[f,(d||0)/T.k].concat(a));};
w.setInterval=function(f,d){if(T.halt)return 0;var a=[].slice.call(arguments,2);return si.apply(w,[f,(d||0)/T.k].concat(a));};
}

/* ═══════════ NEBULA v7 · DevTools + Userscript-Manager ═══════════
   Eigene Userscripts FEST einbauen (gelten auf jeder Seite, auch per Kurzbefehl):
   in BUILTIN eintragen. Backticks ` und ${ im Script mit \` bzw. \${ escapen.
   Tipp: im Scripts-Tab bei einem Script auf "Built-in" tippen, das kopiert den fertigen Eintrag.
   on:true = läuft automatisch, wenn @match zur Seite passt. */
const BUILTIN=[
{on:false,code:`// ==UserScript==
// @name         Zoom erlauben
// @version      1.0
// @description  Hebt die Zoom-Sperre der Seite auf
// @match        *://*/*
// @grant        GM_log
// ==/UserScript==
(function(){
  var m=document.querySelector('meta[name=viewport]');
  if(m)m.setAttribute('content','width=device-width, initial-scale=1');
  GM_log('Zoom freigegeben');
})();`}
];

/* Scripts per URL laden (z.B. GitHub-Gist "Raw"-Link auf eine .user.js, Server muss CORS erlauben).
   Diese Scripts werden bei JEDEM Start auf JEDER Seite geladen und laufen, wenn ihr @match passt. */
const SOURCES=[
// 'https://gist.githubusercontent.com/NAME/ID/raw/mein.user.js',
];

const ls={g:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},s:(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}},d:k=>{try{localStorage.removeItem(k);}catch(e){}}};
const el=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x==='text')e.textContent=a[x];else if(x.slice(0,2)==='on')e[x]=a[x];else e.setAttribute(x,a[x]);}k.flat().forEach(c=>{if(c||c===0)e.append(c.nodeType?c:document.createTextNode(c));});return e;};

/* ── Host + Shadow DOM (Seiten-CSS kann nichts kaputt machen) ── */
const host=document.createElement('div');host.id='__nbx__';
host.style.cssText='all:initial;position:fixed;top:0;left:0;pointer-events:none;z-index:2147483647;transform-origin:0 0;will-change:transform;';
const sh=host.attachShadow({mode:'open'});
const $=s=>sh.querySelector(s);

sh.innerHTML=`<style>
:host{--bg:#1c1c1e;--bd:rgba(255,255,255,.1);--tx:#e5e5e7;--mu:#8e8e93;--hi:rgba(255,255,255,.12);--ok:#8fbf9f;--er:#e5736f;--wr:#d9b45a;--in:#9db4cf}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.dock{position:absolute;left:0;right:0;bottom:0;height:var(--h,46vh);display:flex;flex-direction:column;pointer-events:auto;color:var(--tx);font:13px -apple-system,BlinkMacSystemFont,'SF Pro Text',sans-serif;background:rgba(28,28,30,.95);-webkit-backdrop-filter:blur(24px) saturate(1.6);backdrop-filter:blur(24px) saturate(1.6);border-radius:16px 16px 0 0;box-shadow:0 -8px 40px rgba(0,0,0,.45);border:1px solid var(--bd);border-bottom:0;overflow:hidden;padding-bottom:env(safe-area-inset-bottom)}
.grip{height:22px;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:ns-resize;flex-shrink:0}
.grip i{width:46px;height:4px;border-radius:9px;background:rgba(255,255,255,.28)}
.bar{display:flex;align-items:center;gap:8px;padding:0 10px 8px;flex-shrink:0}
.tabs{display:flex;gap:4px;flex:1;overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}
.tab{border:0;background:transparent;color:var(--mu);font:600 12.5px -apple-system,sans-serif;padding:7px 13px;border-radius:99px;cursor:pointer;white-space:nowrap}
.tab.on{color:#fff;background:var(--hi)}
.tab u{text-decoration:none;font-size:10px;margin-left:5px;padding:1px 6px;border-radius:99px;background:#48484a;color:#fff}.tab u:empty{display:none}
.act{display:flex;gap:5px}
.ib{border:0;background:rgba(255,255,255,.08);color:#c7c7cc;width:32px;height:32px;border-radius:10px;font-size:14px;cursor:pointer;flex-shrink:0}
.ib:active{background:rgba(255,255,255,.18)}.ib.x{color:var(--er)}
.pages{flex:1;min-height:0;display:flex;flex-direction:column}
section{display:none;flex:1;min-height:0;flex-direction:column}section.on{display:flex}
.sub{display:flex;gap:6px;align-items:center;padding:0 10px 8px;flex-wrap:wrap;flex-shrink:0}
input,textarea{font:12.5px ui-monospace,'SF Mono',Menlo,monospace;color:var(--tx);background:rgba(255,255,255,.06);border:1px solid var(--bd);border-radius:10px;padding:7px 10px;outline:none;min-width:0}
input:focus,textarea:focus{border-color:#8e8e93}
.sub input{flex:1;min-width:90px}
::placeholder{color:#636366}
.seg{display:flex;background:rgba(255,255,255,.06);border-radius:10px;padding:2px}
.seg b{font-weight:600;font-size:11.5px;padding:5px 10px;border-radius:8px;color:var(--mu);cursor:pointer}.seg b.on{background:rgba(255,255,255,.16);color:#fff}
.pill{border:1px solid var(--bd);background:rgba(255,255,255,.07);color:#d1d1d6;font:600 11.5px -apple-system,sans-serif;padding:6px 11px;border-radius:99px;cursor:pointer;white-space:nowrap}
.pill:active{background:rgba(255,255,255,.18)}.pill.pri{background:#e5e5e7;color:#1c1c1e;border:0}.pill.red{color:var(--er)}
.muted{color:var(--mu);font-size:11.5px}.pad{padding:10px}
.list{flex:1;min-height:0;overflow:auto;padding:0 6px 6px;font:12px ui-monospace,'SF Mono',Menlo,monospace;-webkit-overflow-scrolling:touch}
.list.edm{display:flex;flex-direction:column;overflow:hidden;gap:6px;padding:0 10px 8px}
.ln{display:flex;gap:8px;padding:4px 8px;border-left:3px solid #48484a;border-radius:3px;line-height:1.5;color:#c7c7cc}
.ln .tm{color:#636366;flex-shrink:0;font-size:10.5px;padding-top:1px}.ln .ms{white-space:pre-wrap;word-break:break-word;flex:1}
.ln.inf{border-color:var(--in);color:var(--in)}.ln.wrn{border-color:var(--wr);color:var(--wr);background:rgba(217,180,90,.07)}.ln.err{border-color:var(--er);color:var(--er);background:rgba(229,115,111,.08)}
.ln.in{border-color:#8e8e93;color:#fff}.ln.out{border-color:var(--ok);color:var(--ok)}
.chips{display:flex;gap:6px;overflow-x:auto;padding:6px 10px;scrollbar-width:none;flex-shrink:0}.chips::-webkit-scrollbar{display:none}
.chip{border:1px solid var(--bd);background:rgba(255,255,255,.06);color:#d1d1d6;font:11.5px ui-monospace,Menlo,monospace;padding:5px 11px;border-radius:99px;white-space:nowrap;cursor:pointer}
.chip:active{background:rgba(255,255,255,.2)}
.inrow{display:flex;gap:6px;padding:0 10px 10px;align-items:flex-end;flex-shrink:0}
.inrow textarea{flex:1;resize:none;height:36px;max-height:120px}
.go{border:0;background:#e5e5e7;color:#1c1c1e;font:700 12px ui-monospace,Menlo,monospace;letter-spacing:.5px;height:36px;padding:0 18px;border-radius:10px;cursor:pointer}.go:active{transform:scale(.96)}
.nr{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;cursor:pointer}.nr:active,.nr.op{background:rgba(255,255,255,.06)}
.nm{font-weight:700;width:46px;flex-shrink:0;font-size:11px}.ns{width:34px;flex-shrink:0;font-size:11px}.nu{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#aeaeb2}.nt{color:#636366;font-size:11px;flex-shrink:0}
.GET{color:var(--ok)}.POST{color:var(--in)}.PUT,.PATCH{color:var(--wr)}.DELETE{color:var(--er)}.s2{color:var(--ok)}.s3{color:var(--in)}.s4{color:var(--wr)}.s5,.s0{color:var(--er)}
.nd{margin:0 8px 8px 8px;padding:8px 10px;background:rgba(0,0,0,.3);border-radius:10px;color:#c7c7cc;word-break:break-all;white-space:pre-wrap;line-height:1.6}
.nd .ca{margin-top:8px}
.kv{display:flex;align-items:center;gap:8px;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer}
.kv .k{color:var(--in);width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex-shrink:0}.kv .v{color:#d1d1d6;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kv button{border:0;background:none;color:var(--er);font-size:14px;cursor:pointer}
.split{display:flex;flex:1;min-height:0}.split>.list{flex:1}.props{flex:0 0 46%!important;border-left:1px solid var(--bd);padding:0 10px 8px!important}
@media(max-width:600px){.split{flex-direction:column}.props{flex:0 0 42%!important;border-left:0;border-top:1px solid var(--bd)}}
.dn{white-space:nowrap;padding:3px 0;border-radius:6px;cursor:pointer;display:flex;align-items:center}.dn.sel{background:rgba(255,255,255,.14)}.dn:active{background:rgba(255,255,255,.08)}
.tg{width:16px;text-align:center;color:#8e8e93;flex-shrink:0}.tn{color:#d1d1d6}.ai{color:var(--wr)}.ac{color:var(--in)}.tx{color:var(--mu);font-style:italic}
.pr{display:flex;gap:8px;padding:2px 0}.pr b{color:var(--mu);font-weight:500;width:70px;flex-shrink:0}.pr span{color:#d1d1d6;word-break:break-all}
.ph{color:#aeaeb2;font-weight:700;font-size:10px;letter-spacing:1px;text-transform:uppercase;margin:10px 0 3px}
.card{margin:0 4px 8px;padding:11px 12px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid var(--bd);font-family:-apple-system,sans-serif}
.ch{display:flex;align-items:center;gap:10px}.ct{flex:1;min-width:0;font-size:13.5px}.ct b{color:#fff}.cd{margin:4px 0 0 52px}
.ca{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
.tgl{width:42px;height:24px;border-radius:99px;background:#3a3a3c;position:relative;flex-shrink:0;cursor:pointer;transition:.2s}.tgl i{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#8e8e93;transition:.2s}
.tgl.on{background:#e5e5e7}.tgl.on i{left:21px;background:#1c1c1e}
.bdg{font-size:10px;font-weight:700;padding:3px 8px;border-radius:99px}.bdg.ok{background:rgba(143,191,159,.16);color:var(--ok)}.bdg.no{background:rgba(255,255,255,.07);color:var(--mu)}
.code{flex:1;min-height:0;resize:none;white-space:pre;overflow:auto;line-height:1.55;color:#d1d1d6}
.orb{position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));width:46px;height:46px;border-radius:50%;pointer-events:auto;display:none;align-items:center;justify-content:center;cursor:pointer;color:#e5e5e7;font:700 18px -apple-system,sans-serif;background:rgba(44,44,46,.96);border:1px solid rgba(255,255,255,.22);box-shadow:0 8px 30px rgba(0,0,0,.5)}
#toast{position:absolute;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-80px);background:rgba(44,44,46,.97);border:1px solid var(--bd);color:#fff;padding:8px 16px;border-radius:99px;font:600 12.5px -apple-system,sans-serif;transition:.25s;pointer-events:none;box-shadow:0 8px 30px rgba(0,0,0,.4)}#toast.on{transform:translate(-50%,0)}
#pb{position:absolute;top:calc(10px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:none;align-items:center;gap:10px;pointer-events:auto;background:#e5e5e7;color:#1c1c1e;padding:8px 8px 8px 16px;border-radius:99px;font:700 12.5px -apple-system,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)}#pb.on{display:flex}
#pb .pill{background:#1c1c1e;color:#e5e5e7;border:0}
#pn{display:none}
.ar{display:flex;gap:4px;margin:3px 0;align-items:center}.ar input{flex:1;padding:5px 7px;font-size:11.5px}.ar .ib{width:26px;height:26px;font-size:11px}
.props textarea{width:100%;min-height:64px;margin-top:4px;resize:vertical;line-height:1.45}
.props input{width:100%}
input[type=range]{padding:0;border:0;background:none;width:100%;accent-color:#e5e5e7}
.gfr{position:absolute;left:0;top:0;width:100%;height:100%;border:0;background:#000;pointer-events:auto}
#hl{position:absolute;pointer-events:none;border:2px solid #e5e5e7;background:rgba(255,255,255,.12);border-radius:4px;opacity:0;transition:opacity .3s}#hl.on{opacity:1}
#inv{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none}
.game-nav{padding:0 10px 8px;overflow:hidden}.game-nav .seg{width:100%;overflow-x:auto;scrollbar-width:none;display:flex;gap:3px;white-space:nowrap}.game-nav .seg::-webkit-scrollbar{display:none}.game-nav .seg b{flex:0 0 auto;padding:7px 11px;font-size:11.5px}.gstat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px 10px}.gcard{min-width:0;padding:10px;border:1px solid var(--bd);border-radius:12px;background:rgba(255,255,255,.045)}.gcard b{display:block;color:#fff;font-size:19px;overflow-wrap:anywhere}.gcard span{display:block;color:var(--mu);font-size:10.5px;margin-top:3px}.ghead{padding:8px 10px 2px;color:#fff;font-weight:700;font-size:13px}.gline{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.05);min-width:0}.gline .grow{flex:1;min-width:0;overflow-wrap:anywhere}.gline .gval{color:#fff;font-family:ui-monospace,Menlo,monospace;font-size:11px;overflow-wrap:anywhere}.gmuted{color:var(--mu);font-size:11px;line-height:1.5;padding:8px 10px}.gbar{height:6px;border-radius:8px;background:rgba(255,255,255,.09);overflow:hidden;margin-top:6px}.gbar i{display:block;height:100%;background:#9db4cf;border-radius:8px}@media(max-width:420px){.gstat{gap:6px;padding:6px}.gcard{padding:8px}.gcard b{font-size:17px}.gline{gap:6px;padding:7px 8px}}
</style>
<div id="inv"></div><div id="hl"></div>
<div class="dock" id="dock">
<div class="grip" id="grip"><i></i></div>
<div class="bar">
<div class="tabs">
<button class="tab on" data-t="console">Konsole<u></u></button>
<button class="tab" data-t="network">Netzwerk<u></u></button>
<button class="tab" data-t="storage">Storage</button>
<button class="tab" data-t="dom">Elements</button>
<button class="tab" data-t="scripts">Scripts</button>
<button class="tab" data-t="game">Game</button>
</div>
<div class="act"><button class="ib" id="bClr" title="Leeren">⌫</button><button class="ib" id="bH" title="Höhe">⇕</button><button class="ib" id="bMin" title="Minimieren">–</button><button class="ib x" id="bX" title="Schließen">✕</button></div>
</div>
<div class="pages">
<section data-p="console" class="on">
<div class="sub"><div class="seg" id="lv"><b data-l="all" class="on">Alle</b><b data-l="err">Err</b><b data-l="wrn">Warn</b><b data-l="inf">Info</b><b data-l="log">Log</b></div><input id="cf" placeholder="Filtern…" autocapitalize="off" autocorrect="off" spellcheck="false"></div>
<div class="list" id="cOut"></div>
<div class="chips" id="chips"></div>
<div class="inrow"><textarea id="cIn" rows="1" placeholder="JavaScript…  Enter=run · Shift+Enter=Zeile · ↑↓=Verlauf · Tab=Autocomplete" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></textarea><button class="ib" id="cTab">⇥</button><button class="go" id="cRun">RUN</button></div>
</section>
<section data-p="network">
<div class="sub"><button class="pill" id="nRec">● Rec</button><button class="pill" id="nClr">Leeren</button><button class="pill" id="nRes">+ Ressourcen</button><span class="muted" id="nCnt"></span><input id="nf" placeholder="URL filtern…" autocapitalize="off" autocorrect="off"></div>
<div class="list" id="nOut"></div>
</section>
<section data-p="storage">
<div class="sub"><div class="seg" id="sg"><b data-s="local" class="on">local</b><b data-s="session">session</b><b data-s="cookie">cookies</b></div><input id="sk" placeholder="Key" autocapitalize="off" autocorrect="off"><input id="sv" placeholder="Wert" autocapitalize="off" autocorrect="off"><button class="pill pri" id="sSet">Setzen</button><button class="pill" id="sCpy">Export</button><button class="pill red" id="sClr">Alles löschen</button></div>
<div class="list" id="sOut2"></div>
</section>
<section data-p="dom">
<div class="sub"><input id="dq" placeholder="Selektor, XPath (/…) oder Text + Enter" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="pill pri" id="dPick">⌖ Wählen</button><button class="pill" id="dRef">↻</button></div>
<div class="split"><div class="list" id="dTree"></div><div class="list props" id="dProps"><div class="muted pad">Element wählen…</div></div></div>
</section>
<section data-p="scripts">
<div class="sub" id="sBar"><button class="pill pri" id="sNew">＋ Neu</button><button class="pill" id="sImp">⇣ Import</button><button class="pill" id="sExp">⇡ Export</button><button class="pill" id="sRunAll">▶ Passende</button><button class="pill" id="sMin"></button><span class="muted" id="sCnt"></span></div>
<div class="list" id="sOut"></div>
</section>
<section data-p="game">
<div class="sub game-nav"><div class="seg" id="gg"><b data-g="overview" class="on">Overview</b><b data-g="scan">Scanner</b><b data-g="vars">Variables</b><b data-g="watch">Watch</b><b data-g="scripts">Scripts</b><b data-g="profiler">Profiler</b><b data-g="scene">Scene</b><b data-g="speed">Speed</b><b data-g="patch">Patch</b></div></div>
<div class="list" id="gOut"></div>
</section>
</div>
</div>
<div class="orb" id="orb">N</div>
<div id="pb"><span>Tippe ein Element an</span><button class="pill" id="pbX">Abbrechen</button></div>
<div id="toast"></div>`;
document.body.appendChild(host);
/* ── Immer fest am unteren Rand des SICHTBAREN Bereichs (Scroll, Zoom, Tastatur) ── */
const vv=window.visualViewport;
const VS=()=>vv?vv.scale:1;
function fit(){const s=VS(),w=vv?vv.width:innerWidth,h=vv?vv.height:innerHeight,ox=vv?vv.offsetLeft:0,oy=vv?vv.offsetTop:0;
host.style.width=(w*s)+'px';host.style.height=(h*s)+'px';host.style.transform='translate3d('+ox+'px,'+oy+'px,0) scale('+(1/s)+')';}
const VH=()=>parseFloat(host.style.height)||innerHeight;
fit();
if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
addEventListener('scroll',fit,{passive:true});addEventListener('resize',fit);addEventListener('orientationchange',fit);
const fitT=_si(fit,300);

const dock=$('#dock'),orb=$('#orb'),cIn=$('#cIn');
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=_st(()=>t.classList.remove('on'),1900);}
async function copy(t){try{await navigator.clipboard.writeText(t);}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(x){}a.remove();}toast('Kopiert');}
function fmt(v){
if(typeof v==='string')return v;if(v===undefined)return 'undefined';if(v===null)return 'null';
if(typeof v==='function')return 'ƒ '+(v.name||'anonymous')+'()';
if(typeof v==='symbol')return v.toString();
if(v instanceof Error)return v.stack||v.message;
if(v instanceof Element)return '<'+v.tagName.toLowerCase()+(v.id?'#'+v.id:'')+(typeof v.className==='string'&&v.className.trim()?'.'+v.className.trim().split(/\s+/).join('.'):'')+'>';
try{const seen=new WeakSet();return JSON.stringify(v,(k,x)=>{if(typeof x==='object'&&x!==null){if(x instanceof Element)return fmt(x);if(seen.has(x))return '[Circular]';seen.add(x);}if(typeof x==='function')return 'ƒ';if(typeof x==='bigint')return x+'n';return x;},2);}catch(e){return String(v);}
}

/* ── Größe / Sichtbarkeit ── */
let curH=+ls.g('nbx_h')||Math.round(VH()*.46);
function setH(h){curH=Math.round(Math.min(Math.max(h,150),VH()-50));dock.style.setProperty('--h',curH+'px');}
setH(curH);
const grip=$('#grip');let rz=0;
let y0=0,h0=0;
grip.onpointerdown=e=>{rz=1;y0=e.clientY;h0=curH;try{grip.setPointerCapture(e.pointerId);}catch(x){}};
grip.onpointermove=e=>{if(rz)setH(h0-(e.clientY-y0)*VS());};
grip.onpointerup=grip.onpointercancel=()=>{if(rz){rz=0;ls.s('nbx_h',String(curH));}};
let hp2=0;$('#bH').onclick=()=>{const p=[.35,.6,.9];hp2=(hp2+1)%3;setH(VH()*p[hp2]);ls.s('nbx_h',String(curH));};
let vis=true;
function setVis(v){vis=v;dock.style.display=v?'flex':'none';orb.style.display=v?'none':'flex';}
orb.onclick=()=>setVis(true);$('#bMin').onclick=()=>setVis(false);

/* ── Tabs ── */
function show(t){sh.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.t===t));sh.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.dataset.p===t));if(t==='dom')drawDom();if(t==='storage')drawStore();if(t==='scripts')drawScripts();if(t==='game')drawGame();if(t==='network')drawNet();if(t==='console')drawLog();}
sh.querySelectorAll('.tab').forEach(b=>b.onclick=()=>show(b.dataset.t));
const curTab=()=>sh.querySelector('.tab.on').dataset.t;
function badge(){$('[data-t=console] u').textContent=cnt.err||'';$('[data-t=network] u').textContent=nets.length||'';}

/* ── Konsole ── */
const logs=[],cnt={err:0};let lvl='all',cfv='';
function addLog(l,m){logs.push({l,m,t:new Date().toTimeString().slice(0,8)});if(logs.length>500)logs.shift();if(l==='err')cnt.err++;badge();qd();}
let qq=0;function qd(){if(qq)return;qq=_raf(()=>{qq=0;if(curTab()==='console')drawLog();});}
function drawLog(){const o=$('#cOut');const stick=o.scrollTop+o.clientHeight>=o.scrollHeight-40;o.innerHTML='';const f=cfv.toLowerCase();
logs.filter(x=>(lvl==='all'||x.l===lvl||x.l==='in'||x.l==='out')&&(!f||x.m.toLowerCase().includes(f))).slice(-300).forEach(x=>o.append(el('div',{class:'ln '+x.l,onclick:()=>copy(x.m)},el('span',{class:'tm',text:x.t}),el('span',{class:'ms',text:(x.l==='in'?'› ':x.l==='out'?'‹ ':'')+x.m}))));
if(stick)o.scrollTop=o.scrollHeight;}
sh.querySelectorAll('#lv b').forEach(b=>b.onclick=()=>{sh.querySelectorAll('#lv b').forEach(x=>x.classList.toggle('on',x===b));lvl=b.dataset.l;drawLog();});
$('#cf').oninput=function(){cfv=this.value;drawLog();};

function hookCon(w){const oc={};['log','info','warn','error','debug'].forEach(k=>{oc[k]=w.console[k];w.console[k]=function(){try{let a=[].slice.call(arguments);if(typeof a[0]==='string'&&a[0].includes('%c')){const n=(a[0].match(/%c/g)||[]).length;a=[a[0].replace(/%c/g,'')].concat(a.slice(n+1));}addLog(k==='warn'?'wrn':k==='error'?'err':k==='info'?'inf':'log',a.map(fmt).join(' '));}catch(e){}return oc[k].apply(w.console,arguments);};});return oc;}
const oc=hookCon(window);
const onErr=e=>addLog('err',(e.message||'Error')+(e.filename?'  @'+e.filename.split('/').pop()+':'+e.lineno:''));
const onRej=e=>addLog('err','Unhandled Promise: '+fmt(e.reason));
addEventListener('error',onErr);addEventListener('unhandledrejection',onRej);

async function exec(src){
try{let r;
try{r=GE(src);}catch(e){
if(e instanceof SyntaxError&&/await/.test(src)){try{r=await GE('(async()=>('+src+'))()');}catch(e2){if(e2 instanceof SyntaxError)r=await GE('(async()=>{'+src+'})()');else throw e2;}}else throw e;}
if(r&&typeof r.then==='function')r=await r;
addLog('out',typeof r==='string'?JSON.stringify(r):fmt(r));
}catch(e){addLog('err',String(e&&e.stack?e.message:e));}
}
let hist=[],hi=0;
function hs(d){if(!hist.length)return;hi=Math.min(Math.max(hi+d,0),hist.length);cIn.value=hist[hi]||'';}
function autosize(){cIn.style.height='auto';cIn.style.height=Math.min(cIn.scrollHeight,120)+'px';}
async function go(){const v=cIn.value.trim();if(!v)return;hist.push(v);hi=hist.length;cIn.value='';autosize();addLog('in',v);await exec(v);}
function ac(){
const p=cIn.selectionStart,b=cIn.value.slice(0,p);let obj,pre,m=b.match(/([\w$.]+)\.([\w$]*)$/);
if(m){try{obj=GE(m[1]);}catch(e){return;}pre=m[2];}else{m=b.match(/([\w$]+)$/);if(!m)return;obj=TW;pre=m[1];}
if(obj==null)return;
const set=new Set();let o=Object(obj);while(o&&o!==Object.prototype){Object.getOwnPropertyNames(o).forEach(k=>set.add(k));o=Object.getPrototypeOf(o);}
const c=[...set].filter(k=>k.startsWith(pre)&&k!==pre&&/^[\w$]+$/.test(k)).sort();if(!c.length)return;
let com=c[0];c.forEach(k=>{while(!k.startsWith(com))com=com.slice(0,-1);});
if(com.length>pre.length)cIn.setRangeText(com.slice(pre.length),p,p,'end');
if(c.length>1)addLog('inf',c.slice(0,40).join('   ')+(c.length>40?' …':''));
}
cIn.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();go();}else if(e.key==='Tab'){e.preventDefault();ac();}else if(e.key==='ArrowUp'&&!cIn.value.includes('\n')){e.preventDefault();hs(-1);}else if(e.key==='ArrowDown'&&!cIn.value.includes('\n')){e.preventDefault();hs(1);}};
cIn.oninput=autosize;$('#cRun').onclick=go;$('#cTab').onclick=()=>{cIn.focus();ac();};
$('#bClr').onclick=()=>{const t=curTab();if(t==='console'){logs.length=0;cnt.err=0;badge();drawLog();}else if(t==='network'){nets.length=0;badge();drawNet();}};

const CH=[
['title',()=>document.title],['url',()=>location.href],['elements',()=>document.querySelectorAll('*').length],
['invert',()=>{const i=$('#inv'),on=!i.dataset.on;i.dataset.on=on?'1':'';i.style.webkitBackdropFilter=i.style.backdropFilter=on?'invert(1) hue-rotate(180deg)':'';return on?'invert an':'invert aus';}],
['scroll top',()=>{scrollTo({top:0,behavior:'smooth'});return 'ok';}],
['cookies',()=>document.cookie||'(leer)'],
['viewport',()=>({w:innerWidth,h:innerHeight,dpr:devicePixelRatio,scrollY:Math.round(scrollY),docH:document.documentElement.scrollHeight})],
['perf',()=>{const n=performance.getEntriesByType('navigation')[0]||{};return{ttfb:Math.round(n.responseStart||0),dcl:Math.round(n.domContentLoadedEventEnd||0),load:Math.round(n.loadEventEnd||0),resources:performance.getEntriesByType('resource').length};}],
['LS keys',()=>Object.keys(localStorage)],
['fonts',()=>[...new Set([...document.querySelectorAll('body *')].slice(0,600).map(e=>getComputedStyle(e).fontFamily))]],
['links',()=>[...document.links].slice(0,60).map(a=>a.href)],
['images',()=>[...document.images].slice(0,60).map(i=>i.currentSrc||i.src)],
['edit page',()=>{document.designMode=document.designMode==='on'?'off':'on';return 'designMode '+document.designMode;}],
['outline',()=>{let s=document.getElementById('nbx-ol');if(s){s.remove();return 'aus';}s=document.createElement('style');s.id='nbx-ol';s.textContent='*{outline:1px solid rgba(244,114,182,.6)!important}';document.head.appendChild(s);return 'an';}],
['copy html',()=>{const h=document.documentElement.outerHTML;copy(h);return h.length+' Zeichen kopiert';}]
];
CH.forEach(c=>$('#chips').append(el('button',{class:'chip',text:c[0],onclick:async()=>{addLog('in',c[0]);try{addLog('out',fmt(await c[1]()));}catch(e){addLog('err',String(e));}}})));

/* ── Netzwerk ── */
const nets=[];let nrec=true,nfv='';
const of=window.fetch;
window.fetch=function(i,o){let u='',m='GET',hd=null,body=null;try{u=i instanceof Request?i.url:String(i);m=((o&&o.method)||(i instanceof Request&&i.method)||'GET').toUpperCase();if(o&&o.headers)hd=o.headers instanceof Headers?[...o.headers.entries()]:Array.isArray(o.headers)?o.headers:Object.entries(o.headers);if(o&&typeof o.body==='string')body=o.body;}catch(e){}
const r={m,u,s:0,ms:0,hd,body,t:new Date().toTimeString().slice(0,8)};if(nrec){nets.unshift(r);if(nets.length>300)nets.pop();badge();drawNet();}const t0=performance.now();
return of.apply(this,arguments).then(x=>{r.s=x.status;r.ms=Math.round(performance.now()-t0);r.type=x.headers.get('content-type')||'';drawNet();return x;},e=>{r.s=-1;r.err=String(e);r.ms=Math.round(performance.now()-t0);drawNet();throw e;});};
const xo=XMLHttpRequest.prototype.open,xs=XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open=function(m,u){this.__n={m:String(m).toUpperCase(),u:String(u)};return xo.apply(this,arguments);};
XMLHttpRequest.prototype.send=function(b){const n=this.__n;if(n&&nrec){const r={m:n.m,u:n.u,s:0,ms:0,body:typeof b==='string'?b:null,t:new Date().toTimeString().slice(0,8)};nets.unshift(r);if(nets.length>300)nets.pop();const t0=performance.now();this.addEventListener('loadend',()=>{r.s=this.status||-1;r.ms=Math.round(performance.now()-t0);try{r.type=this.getResponseHeader('content-type')||'';}catch(e){}drawNet();});badge();drawNet();}return xs.apply(this,arguments);};
function curl(r){let c="curl -X "+r.m+" '"+r.u+"'";(r.hd||[]).forEach(h=>c+=" -H '"+h[0]+': '+h[1]+"'");if(r.body)c+=" --data-raw '"+r.body.replace(/'/g,"'\\''")+"'";return c;}
function drawNet(){if(curTab()!=='network')return;const o=$('#nOut');const f=nfv.toLowerCase();const l=nets.filter(r=>!f||r.u.toLowerCase().includes(f));$('#nCnt').textContent=l.length+' Requests';o.innerHTML='';
l.slice(0,200).forEach(r=>{const sc=typeof r.s==='number'?'s'+(r.s>=500?5:r.s>=400?4:r.s>=300?3:r.s>=200?2:0):'s2';
o.append(el('div',{class:'nr'+(r.open?' op':''),onclick:()=>{r.open=!r.open;drawNet();}},el('span',{class:'nm '+r.m,text:r.m}),el('span',{class:'ns '+sc,text:r.s===-1?'ERR':r.s||'…'}),el('span',{class:'nu',text:r.u}),el('span',{class:'nt',text:r.ms?r.ms+'ms':''})));
if(r.open)o.append(el('div',{class:'nd'},r.u+'\n'+r.m+' · '+(r.s===-1?'Fehler: '+r.err:r.s||'läuft…')+(r.type?' · '+r.type:'')+(r.body?'\n\nBody:\n'+r.body:''),
el('div',{class:'ca'},el('button',{class:'pill',text:'URL kopieren',onclick:e=>{e.stopPropagation();copy(r.u);}}),el('button',{class:'pill',text:'cURL',onclick:e=>{e.stopPropagation();copy(curl(r));}}),el('button',{class:'pill',text:'▶ Replay',onclick:e=>{e.stopPropagation();fetch(r.u,{method:r.m,body:r.body||undefined}).then(x=>x.text()).then(t=>addLog('out',r.m+' '+r.u+'\n'+t.slice(0,2000))).catch(x=>addLog('err',String(x)));toast('Replay gesendet');}}))));});}
$('#nClr').onclick=()=>{nets.length=0;badge();drawNet();};
$('#nRec').onclick=function(){nrec=!nrec;this.textContent=nrec?'● Rec':'❚❚ Pause';this.style.color=nrec?'':'#e5736f';};
$('#nRes').onclick=()=>{performance.getEntriesByType('resource').forEach(e=>nets.push({m:'GET',u:e.name,s:'•',ms:Math.round(e.duration),type:e.initiatorType,t:''}));badge();drawNet();};
$('#nf').oninput=function(){nfv=this.value;drawNet();};

/* ── Storage ── */
let stype='local';
function cookieList(){return document.cookie.split(';').map(c=>c.trim()).filter(Boolean).map(c=>{const i=c.indexOf('=');return[c.slice(0,i),decodeURIComponent(c.slice(i+1))];});}
function storeList(){if(stype==='cookie')return cookieList();const s=stype==='local'?localStorage:sessionStorage;const r=[];try{for(let i=0;i<s.length;i++){const k=s.key(i);if(!k.startsWith('nbx_'))r.push([k,s.getItem(k)]);}}catch(e){}return r;}
function drawStore(){const o=$('#sOut2');o.innerHTML='';const l=storeList();if(!l.length){o.append(el('div',{class:'muted pad',text:'leer'}));return;}
l.forEach(([k,v])=>o.append(el('div',{class:'kv',onclick:()=>{$('#sk').value=k;$('#sv').value=v;}},el('span',{class:'k',text:k}),el('span',{class:'v',text:v}),el('button',{text:'✕',onclick:e=>{e.stopPropagation();if(stype==='cookie')document.cookie=k+'=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/';else(stype==='local'?localStorage:sessionStorage).removeItem(k);drawStore();}}))));}
sh.querySelectorAll('#sg b').forEach(b=>b.onclick=()=>{sh.querySelectorAll('#sg b').forEach(x=>x.classList.toggle('on',x===b));stype=b.dataset.s;drawStore();});
$('#sSet').onclick=()=>{const k=$('#sk').value.trim(),v=$('#sv').value;if(!k)return;try{if(stype==='cookie')document.cookie=k+'='+encodeURIComponent(v)+';path=/';else(stype==='local'?localStorage:sessionStorage).setItem(k,v);}catch(e){toast('Fehler: '+e.message);}drawStore();};
$('#sCpy').onclick=()=>copy(JSON.stringify(Object.fromEntries(storeList()),null,2));
let sarm=0;$('#sClr').onclick=function(){if(!sarm){sarm=1;this.textContent='Sicher?';_st(()=>{sarm=0;this.textContent='Alles löschen';},2200);return;}sarm=0;this.textContent='Alles löschen';storeList().forEach(([k])=>{if(stype==='cookie')document.cookie=k+'=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/';else(stype==='local'?localStorage:sessionStorage).removeItem(k);});drawStore();};

/* ── DOM ── */
const open=new Set([document.documentElement,document.body]);let sel=null,picking=false;
function drawDom(){const t=$('#dTree');const st=t.scrollTop;t.innerHTML='';walk(document.documentElement,0,t);t.scrollTop=st;}
function walk(n,d,t){
if(n===host||d>60)return;
if(n.nodeType===3){const s=n.textContent.trim();if(s)t.append(el('div',{class:'dn tx',style:'padding-left:'+(d*14+22)+'px',text:'"'+s.slice(0,60)+'"'}));return;}
if(n.nodeType!==1)return;
const kids=[...n.childNodes].filter(c=>c!==host&&(c.nodeType===1||(c.nodeType===3&&c.textContent.trim()))).slice(0,300);
const isO=open.has(n);
const row=el('div',{class:'dn'+(n===sel?' sel':''),style:'padding-left:'+(d*14+4)+'px',onclick:()=>pick(n)},
el('span',{class:'tg',text:kids.length?(isO?'▾':'▸'):'',onclick:e=>{e.stopPropagation();isO?open.delete(n):open.add(n);drawDom();}}),
el('span',{class:'tn',text:'<'+n.tagName.toLowerCase()}),
n.id?el('span',{class:'ai',text:' #'+n.id}):null,
typeof n.className==='string'&&n.className.trim()?el('span',{class:'ac',text:' .'+n.className.trim().split(/\s+/).slice(0,3).join('.')}):null,
el('span',{class:'tn',text:'>'}));
t.append(row);if(isO)kids.forEach(c=>walk(c,d+1,t));}
function selOf(n){const parts=[];while(n&&n.nodeType===1&&n!==document.documentElement){let s=n.tagName.toLowerCase();if(n.id){parts.unshift('#'+CSS.escape(n.id));break;}const p=n.parentElement;if(p){const sib=[...p.children].filter(c=>c.tagName===n.tagName);if(sib.length>1)s+=':nth-of-type('+(sib.indexOf(n)+1)+')';}parts.unshift(s);n=p;}return parts.join(' > ');}
function hl(n){const r=n.getBoundingClientRect(),h=$('#hl'),k=VS(),ox=vv?vv.offsetLeft:0,oy=vv?vv.offsetTop:0;h.style.cssText='top:'+((r.top-oy)*k)+'px;left:'+((r.left-ox)*k)+'px;width:'+(r.width*k)+'px;height:'+(r.height*k)+'px';h.classList.add('on');clearTimeout(hl.t);hl.t=_st(()=>h.classList.remove('on'),2200);}
function pick(n){sel=n;window.$0=n;let p=n.parentNode;while(p&&p!==document){open.add(p);p=p.parentNode;}drawDom();drawProps();hl(n);const r=sh.querySelector('.dn.sel');if(r)r.scrollIntoView({block:'nearest'});}
function xpath(n){const p=[];while(n&&n.nodeType===1){let i=1,s=n.previousElementSibling;while(s){if(s.tagName===n.tagName)i++;s=s.previousElementSibling;}p.unshift(n.tagName.toLowerCase()+'['+i+']');n=n.parentElement;}return '/'+p.join('/');}
function drawProps(){const o=$('#dProps');o.innerHTML='';if(!sel)return;const n=sel,cs=getComputedStyle(n),r=n.getBoundingClientRect();
const row=(k,v)=>el('div',{class:'pr'},el('b',{text:k}),el('span',{text:String(v)}));
const sec=t=>el('div',{class:'ph',text:t});
const bc=el('div',{class:'ca'});let a=[],x=n;while(x&&x.nodeType===1){a.unshift(x);x=x.parentElement;}
a.slice(-5).forEach(y=>bc.append(el('button',{class:'pill'+(y===n?' pri':''),text:y.tagName.toLowerCase()+(y.id?'#'+y.id:''),onclick:()=>pick(y)})));
const nv=(t,y)=>el('button',{class:'pill',text:t,onclick:()=>y&&y.nodeType===1&&y!==host?pick(y):toast('Kein Element')});
o.append(bc,el('div',{class:'ca'},nv('↑ Eltern',n.parentElement),nv('↓ Kind',n.firstElementChild),nv('← Vorher',n.previousElementSibling),nv('→ Nachher',n.nextElementSibling)));
/* Attribute (editierbar) */
o.append(sec('Attribute'));
const arow=(name,val,isNew)=>{let cur=name;const k=el('input',{placeholder:'name'}),v=el('input',{placeholder:'wert'});k.value=name;v.value=val;
k.onchange=()=>{const nn=k.value.trim();try{if(cur)n.removeAttribute(cur);if(nn){n.setAttribute(nn,v.value);cur=nn;}}catch(e){toast('Ungültiger Name');}};
v.oninput=()=>{if(cur||k.value.trim()){cur=cur||k.value.trim();try{n.setAttribute(cur,v.value);}catch(e){}}};
return el('div',{class:'ar'},k,v,el('button',{class:'ib x',text:'✕',onclick:()=>{if(cur)n.removeAttribute(cur);drawProps();}}));};
[...n.attributes].forEach(at=>{if(at.name!=='style')o.append(arow(at.name,at.value));});
o.append(el('div',{class:'ca'},el('button',{class:'pill',text:'＋ Attribut',onclick:e=>{e.target.parentNode.before(arow('','',1));}})));
/* Inline-Style live */
o.append(sec('Style (inline, live)'));
const st=el('textarea',{placeholder:'color: red; font-size: 20px;',spellcheck:'false',autocapitalize:'off',autocorrect:'off'});st.value=n.getAttribute('style')||'';
st.oninput=()=>{n.setAttribute('style',st.value);};o.append(st);
/* Text */
if(!n.firstElementChild){o.append(sec('Text (live)'));const tx=el('textarea',{spellcheck:'false'});tx.value=n.textContent;tx.oninput=()=>{n.textContent=tx.value;};o.append(tx);}
/* HTML */
o.append(sec('HTML'));
const ht=el('textarea',{spellcheck:'false',autocapitalize:'off',autocorrect:'off'});ht.value=n.outerHTML.slice(0,30000);o.append(ht,
el('div',{class:'ca'},el('button',{class:'pill pri',text:'HTML anwenden',onclick:()=>{const p=n.parentElement;try{n.outerHTML=ht.value;}catch(e){toast('Nicht möglich');return;}if(p)pick(p);toast('Ersetzt');}}),
el('button',{class:'pill',text:'Duplizieren',onclick:()=>{const c=n.cloneNode(true);n.after(c);pick(c);}}),
el('button',{class:'pill',text:'Neues Kind',onclick:()=>{const c=document.createElement('div');c.textContent='neu';n.append(c);pick(c);}})));
/* Box-Modell */
const px=p=>parseFloat(cs.getPropertyValue(p))||0;
o.append(sec('Box'),row('Größe',Math.round(r.width)+' × '+Math.round(r.height)),row('Position',Math.round(r.left)+', '+Math.round(r.top)),
row('margin',['top','right','bottom','left'].map(s=>px('margin-'+s)).join(' ')),row('border',['top','right','bottom','left'].map(s=>px('border-'+s+'-width')).join(' ')),row('padding',['top','right','bottom','left'].map(s=>px('padding-'+s)).join(' ')));
/* Computed (durchsuchbar) */
o.append(sec('Computed'));const cq=el('input',{placeholder:'Eigenschaft filtern… (z.B. font)',autocapitalize:'off',autocorrect:'off'}),cl=el('div');
const drawC=()=>{cl.innerHTML='';const f=cq.value.toLowerCase();let k=0;for(let i=0;i<cs.length&&k<80;i++){const p=cs[i];if(!f&&k>=14)break;if(!f||p.includes(f)){cl.append(row(p,cs.getPropertyValue(p)));k++;}}};
cq.oninput=drawC;drawC();o.append(cq,cl);
/* Aktionen */
o.append(sec('Aktionen'),el('div',{class:'ca'},
el('button',{class:'pill',text:'Selektor',onclick:()=>copy(selOf(n))}),el('button',{class:'pill',text:'XPath',onclick:()=>copy(xpath(n))}),el('button',{class:'pill',text:'HTML kopieren',onclick:()=>copy(n.outerHTML)}),
el('button',{class:'pill',text:'Verstecken',onclick:()=>{n.style.display=n.style.display==='none'?'':'none';drawProps();}}),
el('button',{class:'pill',text:'Hinscrollen',onclick:()=>n.scrollIntoView({behavior:'smooth',block:'center'})}),
el('button',{class:'pill',text:'$0 → Konsole',onclick:()=>{show('console');cIn.value='$0';autosize();}}),
el('button',{class:'pill red',text:'Löschen',onclick:()=>{const p=n.parentElement;n.remove();sel=null;p?pick(p):drawDom();}})));}
$('#dRef').onclick=drawDom;
$('#dq').onkeydown=e=>{if(e.key!=='Enter')return;const q=e.target.value.trim();if(!q)return;let l=[];
try{if(q[0]==='/'){const r=document.evaluate(q,document,null,XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,null);for(let i=0;i<r.snapshotLength;i++)l.push(r.snapshotItem(i));}else l=[...document.querySelectorAll(q)];}catch(x){l=[];}
if(!l.length){const f=q.toLowerCase();l=[...document.querySelectorAll('body *')].filter(x=>x!==host&&[...x.childNodes].some(c=>c.nodeType===3&&c.textContent.toLowerCase().includes(f))).slice(0,50);}
if(!l.length){toast('Keine Treffer');return;}toast(l.length+' Treffer');const f0=l[0];pick(f0.nodeType===1?f0:f0.parentElement);};
const mo=new MutationObserver(()=>{clearTimeout(mo.t);mo.t=_st(()=>{if(curTab()==='dom')drawDom();},350);});
mo.observe(document.documentElement,{childList:true,subtree:true});
$('#dPick').onclick=()=>{picking=true;dock.style.display='none';orb.style.display='none';$('#pb').classList.add('on');};
function endPick(){picking=false;$('#pb').classList.remove('on');setVis(true);}
$('#pbX').onclick=endPick;
const onPick=e=>{if(!picking)return;if(e.composedPath().includes(host))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();endPick();show('dom');pick(e.target);};
document.addEventListener('click',onPick,true);

/* ── Userscripts (Tampermonkey-Stil) ── */
const TPL=['// ==UserScript==','// @name         Neues Script','// @namespace    nebula','// @version      1.0','// @description  Beschreibung','// @match        *://*/*','// @grant        GM_addStyle','// @grant        GM_getValue','// @grant        GM_setValue','// @run-at       document-end','// ==/UserScript==','','(function(){','  \'use strict\';','  GM_addStyle("body{outline:3px solid #888!important}");','  GM_log("läuft auf "+location.host);','})();',''].join('\n');
let user=[];try{user=JSON.parse(ls.g('nbx_us')||'[]');}catch(e){}
let bOn={};try{bOn=JSON.parse(ls.g('nbx_bon')||'{}');}catch(e){}
let remote=[];
async function loadRemote(){remote=[];for(let i=0;i<SOURCES.length;i++){try{const t=await (await of(SOURCES[i])).text();remote.push({id:'r'+i,code:t,on:('r'+i) in bOn?bOn['r'+i]:true,b:1,r:1});}catch(e){addLog('wrn','Quelle nicht ladbar: '+SOURCES[i]);}}if(curTab()==='scripts')drawScripts();}
const all=()=>BUILTIN.map((b,i)=>({id:'b'+i,code:b.code,on:('b'+i) in bOn?bOn['b'+i]:!!b.on,b:1})).concat(remote,user);
const saveUser=()=>ls.s('nbx_us',JSON.stringify(user));
function setOn(s,v){s.on=v;if(s.b){bOn[s.id]=v;ls.s('nbx_bon',JSON.stringify(bOn));}else saveUser();}
const newId=()=>'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function parseMeta(c){const m={};const b=c.match(/\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/);if(!b)return m;b[1].split('\n').forEach(l=>{const r=l.match(/^\s*\/\/\s*@([\w:-]+)\s*(.*?)\s*$/);if(r)(m[r[1]]=m[r[1]]||[]).push(r[2]);});return m;}
const esc=p=>p.replace(/[.+?^${}()|[\]\\]/g,'\\$&');
function glob(p){if(p.length>1&&p[0]==='/'&&p.slice(-1)==='/'){try{return new RegExp(p.slice(1,-1));}catch(e){return null;}}return new RegExp('^'+esc(p).replace(/\*/g,'.*')+'$');}
function matchPat(p){if(p==='<all_urls>')return /^https?:\/\//;let s=esc(p).replace(/^\*:/,'https?:').replace('://*\\.','://([^/]+\\.)?').replace(/\*/g,'.*');return new RegExp('^'+s+'$');}
function matches(s){const m=parseMeta(s.code),u=location.href;const inc=[].concat((m.match||[]).map(matchPat),(m.include||[]).map(glob));const exc=[].concat((m.exclude||[]).map(glob),(m['exclude-match']||[]).map(matchPat));if(exc.some(r=>r&&r.test(u)))return false;return !inc.length||inc.some(r=>r&&r.test(u));}
const cmds={},ran=new Set();
function xhr(d){const c=new AbortController();const o={method:d.method||'GET',headers:d.headers||{},signal:c.signal};if(d.data)o.body=d.data;
fetch(d.url,o).then(async r=>{const t=await r.text();const res={status:r.status,statusText:r.statusText,responseText:t,response:t,finalUrl:r.url,responseHeaders:[...r.headers].map(h=>h[0]+': '+h[1]).join('\r\n')};if(d.responseType==='json'){try{res.response=JSON.parse(t);}catch(e){}}d.onload&&d.onload(res);}).catch(e=>d.onerror&&d.onerror({error:String(e)}));return{abort:()=>c.abort()};}
async function runScript(s,manual){
const m=parseMeta(s.code),nm=(m.name&&m.name[0])||'Script';ran.add(s.id);cmds[s.id]=[];
const pf='nbx_gm_'+s.id+'_';
const gv=(x,d)=>{const v=ls.g(pf+x);if(v===null)return d;try{return JSON.parse(v);}catch(e){return d;}};
const sv=(x,v)=>ls.s(pf+x,JSON.stringify(v)),dv=x=>ls.d(pf+x);
const lv=()=>{const r=[];try{for(let i=0;i<localStorage.length;i++){const q=localStorage.key(i);if(q.startsWith(pf))r.push(q.slice(pf.length));}}catch(e){}return r;};
const css=t=>{const e=document.createElement('style');e.textContent=t;e.setAttribute('data-nbx',s.id);(document.head||document.documentElement).appendChild(e);return e;};
const add=(a,b,c)=>{let p=document.head||document.documentElement,t=a,at=b;if(typeof a!=='string'){p=a;t=b;at=c;}const e=document.createElement(t);for(const x in (at||{})){x==='textContent'?e.textContent=at[x]:e.setAttribute(x,at[x]);}p.appendChild(e);return e;};
const clip=t=>copy(String(t));
const note=o=>toast(typeof o==='string'?o:(o.text||o.title||'Benachrichtigung'));
const tab=u=>window.open(u,'_blank');
const reg=(n,f)=>{cmds[s.id].push({n,f});if(curTab()==='scripts')drawScripts();};
const info={script:{name:nm,version:(m.version&&m.version[0])||'',description:(m.description&&m.description[0])||'',namespace:(m.namespace&&m.namespace[0])||''},scriptHandler:'Nebula',version:'7'};
const GM={getValue:async(x,d)=>gv(x,d),setValue:async(x,v)=>sv(x,v),deleteValue:async x=>dv(x),listValues:async()=>lv(),addStyle:async t=>css(t),setClipboard:async t=>clip(t),notification:note,openInTab:tab,registerMenuCommand:reg,info,xmlHttpRequest:d=>new Promise((res,rej)=>xhr(Object.assign({},d,{onload:res,onerror:rej})))};
const api={GM_getValue:gv,GM_setValue:sv,GM_deleteValue:dv,GM_listValues:lv,GM_addStyle:css,GM_addElement:add,GM_setClipboard:clip,GM_log:function(){addLog('inf','['+nm+'] '+[].slice.call(arguments).map(fmt).join(' '));},GM_notification:note,GM_openInTab:tab,GM_registerMenuCommand:reg,GM_xmlhttpRequest:xhr,GM_info:info,GM:GM,unsafeWindow:window,NBX:window.__nbx};
try{
let pre='';for(const u of (m.require||[])){try{pre+=await (await fetch(u)).text()+'\n;';}catch(e){addLog('wrn','@require fehlgeschlagen: '+u);}}
const names=Object.keys(api);
const fn=new Function(...names,pre+s.code+'\n//# sourceURL=nbx-'+s.id+'.user.js');
fn.apply(window,names.map(n=>api[n]));
addLog('inf','▶ '+nm+' ausgeführt');if(manual)toast(nm+' ausgeführt');
}catch(e){addLog('err',nm+': '+(e&&e.message||e));if(manual)toast('Fehler, siehe Konsole');}
}
async function runAuto(){let n=0;for(const s of all()){if(s.on&&matches(s)&&!ran.has(s.id)){n++;await runScript(s);}}return n;}
const btn=(t,f)=>el('button',{class:'pill',text:t,onclick:f});
function copyBuiltin(s){copy('{on:'+!!s.on+',code:`'+s.code.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${')+'`},');}
function card(s){const m=parseMeta(s.code),ok=matches(s),nm=(m.name&&m.name[0])||'Unbenannt';let arm=0;
return el('div',{class:'card'},
el('div',{class:'ch'},el('div',{class:'tgl'+(s.on?' on':''),onclick:()=>{setOn(s,!s.on);drawScripts();}},el('i')),
el('div',{class:'ct'},el('b',{text:nm}),el('span',{class:'muted',text:(m.version?'  v'+m.version[0]:'')+(s.r?'  · Quelle':s.b?'  · built-in':'')})),
el('span',{class:'bdg '+(ok?'ok':'no'),text:ok?'passt':'passt nicht'})),
m.description?el('div',{class:'muted cd',text:m.description[0]}):null,
el('div',{class:'ca'},btn('▶ Run',()=>runScript(s,true)),s.b?null:btn('✎ Edit',()=>edit(s)),btn('⎘ Built-in',()=>copyBuiltin(s)),
s.b?null:el('button',{class:'pill red',text:'🗑',onclick:e=>{if(!arm){arm=1;e.target.textContent='Sicher?';_st(()=>{arm=0;e.target.textContent='🗑';},2000);}else{user=user.filter(x=>x!==s);saveUser();drawScripts();}}})),
(cmds[s.id]||[]).length?el('div',{class:'ca'},cmds[s.id].map(x=>btn('☰ '+x.n,()=>{try{x.f();}catch(e){addLog('err',String(e));}}))):null);}
function drawScripts(){const o=$('#sOut');o.classList.remove('edm');o.innerHTML='';$('#sBar').style.display='';const l=all();
$('#sCnt').textContent=l.filter(s=>s.on&&matches(s)).length+' aktiv auf dieser Seite';
$('#sMin').textContent=ls.g('nbx_min')==='1'?'Start: Orb':'Start: Dock';
l.forEach(s=>o.append(card(s)));
o.append(el('div',{class:'muted pad',text:'Userscripts liegen pro Website im Speicher. Für Scripts auf JEDER Seite: "⎘ Built-in" tippen und den Eintrag oben in BUILTIN einfügen, oder die URL einer .user.js in SOURCES eintragen. GM_xmlhttpRequest nutzt fetch (CORS gilt).'}));}
function edit(s){const o=$('#sOut');o.innerHTML='';o.classList.add('edm');$('#sBar').style.display='none';
const ta=el('textarea',{class:'code',spellcheck:'false',autocapitalize:'off',autocorrect:'off',wrap:'off'});ta.value=s?s.code:TPL;
ta.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();ta.setRangeText('  ',ta.selectionStart,ta.selectionEnd,'end');}};
const save=()=>{if(s)s.code=ta.value;else{s={id:newId(),code:ta.value,on:true};user.push(s);}saveUser();return s;};
o.append(ta,el('div',{class:'ca',style:'margin:0'},el('button',{class:'pill pri',text:'Speichern',onclick:()=>{save();drawScripts();toast('Gespeichert');}}),btn('Speichern & Run',()=>{const x=save();drawScripts();runScript(x,true);}),btn('Abbrechen',drawScripts)));}
async function imp(){let t='';try{t=await navigator.clipboard.readText();}catch(e){}t=(t||'').trim();
if(/^https?:\/\/\S+$/.test(t)){try{t=await (await fetch(t)).text();}catch(e){toast('Download fehlgeschlagen (CORS)');return;}}
if(t[0]==='['){try{JSON.parse(t).forEach(x=>user.push({id:newId(),code:x.code,on:x.on!==false}));saveUser();drawScripts();toast('Importiert');return;}catch(e){}}
if(t.includes('==UserScript==')){user.push({id:newId(),code:t,on:true});saveUser();drawScripts();toast('Script importiert');}else{toast('Kein Userscript in der Zwischenablage');edit(null);}}
$('#sNew').onclick=()=>edit(null);$('#sImp').onclick=imp;
$('#sExp').onclick=()=>copy(JSON.stringify(user.map(u=>({code:u.code,on:u.on})),null,1));
$('#sRunAll').onclick=async()=>{let n=0;for(const s of all()){if(s.on&&matches(s)){n++;await runScript(s);}}toast(n+' Script(s) ausgeführt');};
$('#sMin').onclick=()=>{ls.s('nbx_min',ls.g('nbx_min')==='1'?'0':'1');drawScripts();};

/* ── Game: Speed · Suche · Watch · Patch ── */
const TX=()=>TW.__nbxT;
function installHook(k){if(!TW.__nbxT){if(TW===window)speedHook(k);else GE('('+speedHook.toString()+')('+k+')');}TW.__nbxT.k=k;}
function setSpeed(k){k=Math.min(Math.max(+k||1,.05),50);installHook(k);TX().k=k;}
function setFrames(n){installHook(TX()?TX().k:1);TX().f=Math.max(1,n|0);}
const read=p=>{try{return GE(p);}catch(e){return undefined;}};
const eq=(a,b)=>a===b||(typeof a==='number'&&typeof b==='number'&&Math.abs(a-b)<1e-6);
const parseVal=s=>{s=String(s).trim();if(s==='true')return true;if(s==='false')return false;if(s!==''&&!isNaN(+s))return +s;return s;};
function setPath(p,v,q){try{const m=p.match(/^(.*)\.get\((.*)\)$/);if(m){GE(m[1]+'.set('+m[2]+','+JSON.stringify(v)+')');return true;}GE(p+'='+JSON.stringify(v));return true;}catch(e){if(!q)toast('Schreiben fehlgeschlagen: '+e.message);return false;}}
const shortV=v=>{if(v&&typeof v==='object'){try{return JSON.stringify(v).slice(0,70);}catch(e){return '[Objekt]';}}return String(v);};
function userGlobals(){const ifr=document.createElement('iframe');ifr.style.display='none';document.body.appendChild(ifr);let base=new Set();try{base=new Set(Object.getOwnPropertyNames(ifr.contentWindow));}catch(e){}ifr.remove();
const names=new Set(Object.getOwnPropertyNames(TW).filter(k=>!base.has(k)&&!/^__nbx|^NBX$|^\$0$/.test(k)));
try{[...TW.document.scripts].forEach(sc=>{if(sc.src)return;for(const m of sc.textContent.matchAll(/^(?:let|const|var|function\*?|class)\s+([A-Za-z_$][\w$]*)/gm))names.add(m[1]);});}catch(e){}
return [...names].filter(n=>{try{return GE('typeof '+n)!=='undefined';}catch(e){return false;}});}
function scan(match){
const out=[],seen=new WeakSet();let n=0;const LIM=150000,DEPTH=7,KEYS=5000;
const isP=v=>typeof v==='number'||typeof v==='boolean'||typeof v==='string'||typeof v==='bigint';
const add=(p,v)=>{if(isP(v)&&match(v))out.push({p,v,initial:v,type:typeof v});};
const skip=v=>{try{return !v||v===TW||v===TW.document||v instanceof TW.Node||v instanceof TW.Window;}catch(e){return true;}};
const walk=(o,path,d)=>{
 if(n>=LIM||d>DEPTH||skip(o)||seen.has(o))return;
 if((typeof o==='object'||typeof o==='function')&&o!==null)seen.add(o);
 if(o instanceof Map){
   let i=0;try{o.forEach((v,k)=>{if(++n>LIM)return;const kp=path+'.get('+JSON.stringify(k)+')';add(kp,v);if(v&&typeof v==='object')walk(v,kp,d+1);});}catch(e){}
   return;
 }
 if(o instanceof Set){let i=0;try{o.forEach(v=>{if(++n>LIM)return;add(path+'.values()['+i+++']',v);});}catch(e){}return;}
 if(ArrayBuffer.isView(o)&&!(o instanceof DataView)){
   const lim=Math.min(o.length,KEYS);for(let i=0;i<lim&&n<LIM;i++){n++;add(path+'['+i+']',o[i]);}return;
 }
 let keys;try{keys=Object.keys(o);}catch(e){return;}if(keys.length>KEYS)keys=keys.slice(0,KEYS);
 for(const k of keys){if(++n>LIM)return;let v;try{v=o[k];}catch(e){continue;}
 const p=Array.isArray(o)||ArrayBuffer.isView(o)?path+'['+k+']':/^[A-Za-z_$][\w$]*$/.test(k)?path+'.'+k:path+'['+JSON.stringify(k)+']';
 add(p,v);if(v&&typeof v==='object')walk(v,p,d+1);
 }
};
userGlobals().forEach(g=>{if(n>=LIM)return;const v=read(g);add(g,v);if(v&&((typeof v==='object')||typeof v==='function'))walk(v,g,0);});
return out;
}

let gsub='overview';const SC={res:[]};
sh.querySelectorAll('#gg b').forEach(b=>b.onclick=()=>{sh.querySelectorAll('#gg b').forEach(x=>x.classList.toggle('on',x===b));gsub=b.dataset.g;drawGame();});
function drawGame(){const o=$('#gOut');o.innerHTML='';({overview:gOverview,scan:gScan,vars:gVars,watch:gWatch,scripts:gScripts,profiler:gProfiler,scene:gScene,speed:gSpeed,patch:gPatch})[gsub](o);}
const tgtTxt=()=>TW===window?'Seite':'Spiel-Fenster';

function gCard(label,value,detail){return el('div',{class:'gcard'},el('b',{text:String(value)}),el('span',{text:label+(detail?' · '+detail:'')}));}
function gOverview(o){
 const names=userGlobals();let objects=0,functions=0,primitives=0;
 names.forEach(n=>{const v=read(n);if(typeof v==='function')functions++;else if(v&&typeof v==='object')objects++;else primitives++;});
 const T0=TX(),mem=performance&&performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'n/a';
 o.append(el('div',{class:'ghead',text:'NEBULA Game Inspector'}),el('div',{class:'gmuted',text:'Read-only Übersicht des aktuellen Seiten-/Spielkontexts. Nutze die Module unten, um eigene oder freigegebene Testspiele zu untersuchen.'}),
 el('div',{class:'gstat'},gCard('Ziel',tgtTxt()),gCard('Globale Namen',names.length),gCard('Objekte',objects),gCard('Funktionen',functions),gCard('Primitive',primitives),gCard('JS Heap',mem)),
 el('div',{class:'ghead',text:'Schnellzugriff'}),el('div',{class:'ca',style:'padding:4px 10px 12px'},[['Scanner','scan'],['Variables','vars'],['Profiler','profiler'],['Scene','scene'],['Scripts','scripts']].map(x=>el('button',{class:'pill',text:x[0],onclick:()=>{gsub=x[1];drawGame();}}))),
 el('div',{class:'gmuted',text:'Speed-Hook: '+(T0?'aktiv · ×'+Number(T0.k||1).toFixed(2):'nicht aktiv')+' · Watchlist: '+watches.length+' · Patch-Regeln: '+rules.length}));
}
function gVars(o){
 const q=el('input',{placeholder:'Globale Variable filtern…',autocapitalize:'off',autocorrect:'off'}),list=el('div');
 const render=()=>{list.innerHTML='';let ns=userGlobals().filter(n=>!q.value||n.toLowerCase().includes(q.value.toLowerCase()));
 ns.slice(0,250).forEach(n=>{const v=read(n),type=v===null?'null':Array.isArray(v)?'Array':v instanceof Map?'Map':v instanceof Set?'Set':typeof v;
 list.append(el('div',{class:'gline'},el('span',{class:'grow',text:n}),el('span',{class:'bdg no',text:type}),el('span',{class:'gval',text:shortV(v)}),el('button',{class:'pill',text:'Watch',onclick:()=>{addWatch(n);toast('Zur Watchlist hinzugefügt');}})));});
 if(!ns.length)list.append(el('div',{class:'gmuted',text:'Keine passenden Variablen gefunden.'}));
 if(ns.length>250)list.append(el('div',{class:'gmuted',text:'Anzeige auf 250 Variablen begrenzt.'}));};
 q.oninput=render;o.append(el('div',{class:'sub'},q,el('button',{class:'pill',text:'↻',onclick:render})),list);render();
}
function gScripts(o){
 const items=all();o.append(el('div',{class:'gmuted',text:items.length+' gespeicherte Userscripts · Scripts aus dem Scripts-Haupttab werden hier angezeigt.'}));
 if(!items.length){o.append(el('div',{class:'gmuted',text:'Noch keine Scripts gespeichert. Öffne den Scripts-Haupttab und tippe auf „Neu“.'}));return;}
 items.forEach(s=>o.append(el('div',{class:'gline'},el('span',{class:'grow',text:(s.name||s.code.match(/@name\s+(.+)/)?.[1]||'Untitled Script')}),el('span',{class:'bdg '+(s.on?'ok':'no'),text:s.on?'ON':'OFF'}),el('button',{class:'pill',text:'Run',onclick:()=>runScript(s,true)}))));
 o.append(el('div',{class:'ca',style:'padding:8px 10px'},el('button',{class:'pill pri',text:'Scripts verwalten',onclick:()=>show('scripts')})));
}
let profSamples=[],profLast=0,profFrames=0,profFps=0,profFrameMs=0,profRaf=0,profActive=false,profUiUpdate=null,profUiLast=0;
function profilerTick(t){if(!profActive)return;if(profLast){const dt=t-profLast;profFrames++;if(dt>0){profFrameMs=profFrameMs?profFrameMs*.9+dt*.1:dt;profSamples.push(dt);if(profSamples.length>90)profSamples.shift();profFps=1000/(profSamples.reduce((a,b)=>a+b,0)/profSamples.length);}}profLast=t;if(profUiUpdate&&t-profUiLast>450){profUiLast=t;profUiUpdate();}profRaf=TW.requestAnimationFrame?TW.requestAnimationFrame(profilerTick):requestAnimationFrame(profilerTick);}
function gProfiler(o){
 const fps=el('b',{text:profFps.toFixed(1)}),frame=el('b',{text:profFrameMs.toFixed(1)+' ms'}),heap=el('b',{text:performance&&performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'Nicht verfügbar'}),tasks=el('b',{text:'–'});
 const bars=el('div',{class:'gstat'},el('div',{class:'gcard'},fps,el('span',{text:'FPS (geschätzt)'})),el('div',{class:'gcard'},frame,el('span',{text:'Frame-Time'})),el('div',{class:'gcard'},heap,el('span',{text:'JS Heap'})),el('div',{class:'gcard'},tasks,el('span',{text:'Long Tasks'})));
 let longCount=0,obs=null;try{if(TW.PerformanceObserver){obs=new TW.PerformanceObserver(l=>{longCount+=l.getEntries().length;tasks.textContent=String(longCount);});obs.observe({type:'longtask',buffered:true});}}catch(e){}
 const update=()=>{fps.textContent=profFps.toFixed(1);frame.textContent=profFrameMs.toFixed(1)+' ms';if(TW.performance&&TW.performance.memory)heap.textContent=Math.round(TW.performance.memory.usedJSHeapSize/1048576)+' MB';};
 const btn=el('button',{class:'pill pri',text:profActive?'Messung läuft':'Messung starten',onclick:()=>{profActive=!profActive;if(profActive){profLast=0;profSamples=[];profFrames=0;profilerTick(performance.now());btn.textContent='Messung stoppen';}else{try{(TW.cancelAnimationFrame||cancelAnimationFrame)(profRaf);}catch(e){}btn.textContent='Messung starten';}}});
 profUiUpdate=update;
 o.append(bars,el('div',{class:'sub'},btn,el('button',{class:'pill',text:'Zurücksetzen',onclick:()=>{profSamples=[];profFrames=0;profFps=0;profFrameMs=0;update();}})),el('div',{class:'gmuted',text:'Die Messung ist eine Näherung im Browser-Tab. Heap-Daten und Long Tasks sind abhängig vom Browser. Messung stoppen, wenn du den Profiler nicht brauchst.'}));
}
function gScene(o){
 const d=TW.document||document,allEls=[...d.querySelectorAll('*')],canv=[...d.querySelectorAll('canvas')],imgs=[...d.images],scripts=[...d.scripts],iframes=[...d.querySelectorAll('iframe')];
 const rows=[['DOM-Elemente',allEls.length],['Canvas',canv.length],['Bilder',imgs.length],['Scripts',scripts.length],['iFrames',iframes.length],['Stylesheets',d.styleSheets.length],['Event Listener','Browserabhängig']];
 o.append(el('div',{class:'gstat'},...rows.slice(0,6).map(x=>gCard(x[0],x[1]))),el('div',{class:'ghead',text:'Canvas-Übersicht'}));
 canv.slice(0,40).forEach((c,i)=>o.append(el('div',{class:'gline'},el('span',{class:'grow',text:'#'+i+' '+(c.id||'canvas')}),el('span',{class:'gval',text:(c.width||0)+' × '+(c.height||0)}))));
 if(!canv.length)o.append(el('div',{class:'gmuted',text:'Keine Canvas-Elemente gefunden.'}));
 o.append(el('div',{class:'ghead',text:'Ressourcen'}));
 [...scripts].slice(0,40).forEach((sc,i)=>o.append(el('div',{class:'gline'},el('span',{class:'grow',text:sc.src||'Inline Script '+(i+1)}),el('span',{class:'bdg no',text:sc.src?'extern':'inline'}))));
}

function gSpeed(o){const T0=TX(),k=T0?T0.k:1,f=T0&&T0.f||1;
const lab=el('div',{style:'font-size:24px;font-weight:700;color:#fff;margin:4px 0 8px',text:'× '+(+k.toFixed(2))});
const sl=el('input',{type:'range',min:'-1.3',max:'1.3',step:'0.01'});sl.value=Math.log10(k);
sl.oninput=()=>{const v=Math.round(Math.pow(10,+sl.value)*100)/100;setSpeed(v);lab.textContent='× '+v;};
const chips=(arr,fn,cur)=>el('div',{class:'ca'},arr.map(x=>el('button',{class:'pill'+(x===cur?' pri':''),text:'×'+x,onclick:()=>{fn(x);drawGame();}})));
o.append(el('div',{style:'padding:0 12px'},el('div',{class:'muted',text:'Spielgeschwindigkeit · Ziel: '+tgtTxt()}),lab,sl,chips([.25,.5,1,2,3,5,10,20],setSpeed,k),
el('div',{class:'ph',text:'Extra-Frames pro Frame (für Spiele ohne Delta-Zeit)'}),chips([1,2,3,4,6,8],setFrames,f),
el('div',{class:'muted',style:'margin-top:12px;line-height:1.5',text:'Skaliert performance.now, Date.now, requestAnimationFrame, setTimeout und setInterval. Timer, die schon vor dem Start liefen, behalten ihre alte Verzögerung. Dann im Tab Patch „Neustart“ nutzen, da gilt der Speed ab dem ersten Frame.'})));}

function gScan(o){
const vi=el('input',{placeholder:'Suchwert (z.B. 450)',inputmode:'decimal',autocapitalize:'off'});
const mode=el('div',{class:'seg'},el('b',{class:'on',text:'Exakt'}),el('b',{text:'Zahl'}),el('b',{text:'Text'}));
let kind='exact';mode.querySelectorAll('b').forEach((b,i)=>b.onclick=()=>{kind=['exact','number','text'][i];mode.querySelectorAll('b').forEach(x=>x.classList.toggle('on',x===b));});
const inf=el('div',{class:'muted pad'});
const stats=el('div',{class:'muted pad'});
const val=()=>parseVal(vi.value);
const busy=fn=>{inf.textContent='Suche läuft…';_st(()=>{try{fn();}catch(e){addLog('err','Suche: '+String(e));inf.textContent='Fehler – Details in der Konsole.';}drawGame();},30);};
const nar=fn=>busy(()=>{let kept=0;SC.res=SC.res.filter(r=>{const c=read(r.p);const ok=c!==undefined&&fn(c,r.v);if(ok){r.prev=r.v;r.v=c;kept++;}return ok;});});
const B=[
 ['Suchen',()=>busy(()=>{const v=val();if(kind==='exact'&&vi.value.trim()==='')return toast('Bitte Suchwert eingeben');SC.res=scan(x=>kind==='number'?typeof x==='number'&&Number.isFinite(x):kind==='text'?typeof x==='string'&&x.toLowerCase().includes(String(vi.value).toLowerCase()):eq(x,v));}),1],
 ['Alle Zahlen',()=>busy(()=>{SC.res=scan(x=>typeof x==='number'&&Number.isFinite(x));})],
 ['Geändert',()=>nar((c,p)=>!eq(c,p))],['Unverändert',()=>nar((c,p)=>eq(c,p))],
 ['Gestiegen',()=>nar((c,p)=>typeof c==='number'&&typeof p==='number'&&c>p)],
 ['Gesunken',()=>nar((c,p)=>typeof c==='number'&&typeof p==='number'&&c<p)],
 ['Reset',()=>{SC.res=[];drawGame();}]
];
const refresh=el('button',{class:'pill',text:'↻ Werte aktualisieren',onclick:()=>drawGame()});
stats.textContent=SC.res.length+' Treffer · Ziel: '+tgtTxt()+(SC.res.length>100?' · Anzeige auf 100 begrenzt':'');
o.append(el('div',{class:'sub'},vi,mode),el('div',{class:'ca',style:'padding:0 10px;margin:0 0 6px'},B.map(b=>el('button',{class:'pill'+(b[2]?' pri':''),text:b[0],onclick:b[1]})),refresh),inf,stats);
SC.res.slice(0,100).forEach(r=>{
 const current=read(r.p),type=typeof current;
 const value=el('span',{style:'color:#fff;font-weight:700;min-width:76px;max-width:38%;overflow-wrap:anywhere',text:shortV(current)});
 const path=el('span',{class:'nu',style:'flex:1;min-width:0;font-size:11px;overflow-wrap:anywhere',text:r.p});
 const inp=el('input',{style:'flex:0 0 88px',placeholder:'Neuer Wert'});inp.value=shortV(current);
 inp.onchange=()=>{const v=parseVal(inp.value);if(setPath(r.p,v)){r.v=v;value.textContent=shortV(v);toast('Wert gesetzt');}};
 o.append(el('div',{class:'ar',style:'padding:5px 10px;border-bottom:1px solid rgba(255,255,255,.06);flex-wrap:wrap'},
   path,el('span',{class:'bdg no',text:type}),value,inp,
   el('button',{class:'pill',text:'👁',onclick:()=>{addWatch(r.p);toast('In Watch-Liste');}}),
   el('button',{class:'pill',text:'🔒',onclick:()=>{addWatch(r.p,true);toast('Wert gesperrt');}})
 ));
});
if(!SC.res.length)inf.textContent='Suchwert eingeben und Suchen tippen. Danach den Wert im Spiel verändern und mit „Geändert“, „Gestiegen“ oder „Gesunken“ eingrenzen. Unterstützt globale Variablen, Objekte, Arrays, Maps und typisierte Zahlen-Arrays.';
}

let watches=[];try{watches=JSON.parse(ls.g('nbx_w')||'[]');}catch(e){}
let wRefs=[];
const saveW=()=>ls.s('nbx_w',JSON.stringify(watches));
function addWatch(e,lock){let w=watches.find(x=>x.e===e);if(!w){w={e};watches.push(w);}if(lock){w.lock=true;w.lv=read(e);}saveW();if(curTab()==='game'&&gsub==='watch')drawGame();}
const wT=_si(()=>{watches.forEach(w=>{if(w.lock&&w.lv!==undefined&&!eq(read(w.e),w.lv))setPath(w.e,w.lv,1);});},60);
const gT=_si(()=>{if(curTab()!=='game'||gsub!=='watch')return;wRefs.forEach(r=>{if(sh.activeElement!==r[1])r[1].value=shortV(read(r[0].e));});},300);
function gWatch(o){wRefs=[];
const ei=el('input',{placeholder:'Ausdruck, z.B. game.gold oder units[0].hp',autocapitalize:'off',autocorrect:'off',spellcheck:'false'});
const add=()=>{const e=ei.value.trim();if(e)addWatch(e);};ei.onkeydown=e=>{if(e.key==='Enter')add();};
o.append(el('div',{class:'sub'},ei,el('button',{class:'pill pri',text:'＋ Watch',onclick:add})));
if(!watches.length)o.append(el('div',{class:'muted pad',text:'Leer. Ausdrücke werden live gelesen. Wert ändern schreibt ins Spiel, 🔒 hält den Wert fest.'}));
watches.forEach(w=>{const inp=el('input',{style:'flex:0 0 110px'});inp.value=shortV(read(w.e));
inp.onchange=()=>{const v=parseVal(inp.value);if(setPath(w.e,v)&&w.lock){w.lv=v;saveW();}};wRefs.push([w,inp]);
o.append(el('div',{class:'ar',style:'padding:0 10px'},el('span',{class:'nu',style:'flex:1;min-width:0;color:#d1d1d6',text:w.e}),inp,
el('button',{class:'pill'+(w.lock?' pri':''),text:'🔒',onclick:()=>{w.lock=!w.lock;w.lv=w.lock?read(w.e):undefined;saveW();drawGame();}}),
el('button',{class:'ib x',text:'✕',onclick:()=>{watches=watches.filter(x=>x!==w);saveW();drawGame();}})));});}

let rules=[];try{rules=JSON.parse(ls.g('nbx_pr')||'[]');}catch(e){}
const saveR=()=>ls.s('nbx_pr',JSON.stringify(rules));
let srcC=null,gframe=null;
async function getSource(force){if(srcC&&!force)return srcC;let t='';try{t=await (await of(location.href)).text();}catch(e){}
if(!t||t.length<50){const c=document.documentElement.cloneNode(true);c.querySelectorAll('#__nbx__,style[data-nbx],#nbx-ol').forEach(x=>x.remove());t='<!DOCTYPE html>\n'+c.outerHTML;toast('Datei nicht ladbar, nutze DOM-Kopie');}
srcC=t;return t;}
async function patchRun(){toast('Lade Quelltext…');let html=await getSource(true),n=0;
rules.forEach(r=>{if(r.on!==false&&r.a&&html.includes(r.a)){html=html.split(r.a).join(r.b||'');n++;}});
const T0=window.__nbxT,k=T0?T0.k:1,f=T0?T0.f:1;
const pre='<base href="'+location.href.replace(/"/g,'&quot;')+'"><script>'+('('+speedHook.toString()+')('+k+');window.__nbxT.f='+f+';').replace(/<\/script/gi,'<\\/script')+'<\/script>';
html=/<head[^>]*>/i.test(html)?html.replace(/<head[^>]*>/i,m=>m+pre):pre+html;
if(TW===window){installHook(k);window.__nbxT.halt=true;}
if(gframe)gframe.remove();
const ifr=document.createElement('iframe');ifr.className='gfr';gframe=ifr;
ifr.onload=()=>{try{TW=ifr.contentWindow;hookCon(TW);TW.addEventListener('error',onErr);TW.addEventListener('unhandledrejection',onRej);TW.NBX=window.__nbx;}catch(e){addLog('wrn','Spiel-Fenster nicht zugreifbar (Origin): '+e.message);}
addLog('inf','Patch-Modus aktiv, '+n+' Regel(n) angewendet. Konsole/Suche/Watch zielen jetzt auf das Spiel-Fenster.');drawGame();};
ifr.srcdoc=html;sh.insertBefore(ifr,$('#inv'));}
function gPatch(o){
const mk=p=>el('input',{placeholder:p,autocapitalize:'off',autocorrect:'off',spellcheck:'false'});
const q=mk('Quelltext durchsuchen + Enter (z.B. speed, gold, hp)'),fa=mk('Suchen (exakter Text, z.B. speed: 1.5)'),fb=mk('Ersetzen durch (z.B. speed: 6)'),res=el('div');
q.onkeydown=async e=>{if(e.key!=='Enter')return;const src=await getSource(),f=q.value.toLowerCase();res.innerHTML='';if(!f)return;let n=0;
src.split('\n').forEach((ln,i)=>{if(n<60&&ln.toLowerCase().includes(f)){n++;res.append(el('div',{class:'ln inf',onclick:()=>{fa.value=ln.trim();toast('In „Suchen“ übernommen');}},el('span',{class:'tm',text:'L'+(i+1)}),el('span',{class:'ms',text:ln.trim().slice(0,220)})));}});
if(!n)res.append(el('div',{class:'muted pad',text:'Nichts gefunden'}));};
o.append(el('div',{class:'sub'},q),res,el('div',{class:'sub'},fa),el('div',{class:'sub'},fb,el('button',{class:'pill pri',text:'＋ Regel',onclick:()=>{if(!fa.value)return;rules.push({a:fa.value,b:fb.value,on:true});saveR();drawGame();}})));
rules.forEach(r=>o.append(el('div',{class:'ar',style:'padding:0 10px'},el('div',{class:'tgl'+(r.on!==false?' on':''),onclick:()=>{r.on=r.on===false;saveR();drawGame();}},el('i')),
el('span',{class:'nu',style:'flex:1;min-width:0;white-space:normal;color:#d1d1d6',text:r.a+'  →  '+(r.b||'(leer)')}),el('button',{class:'ib x',text:'✕',onclick:()=>{rules=rules.filter(x=>x!==r);saveR();drawGame();}}))));
o.append(el('div',{class:'ca',style:'padding:0 10px'},el('button',{class:'pill pri',text:'▶ Patch & Neustart',onclick:patchRun}),
el('button',{class:'pill',text:'Ziel: '+tgtTxt(),onclick:()=>{if(!gframe)return toast('Erst Neustart');TW=TW===window?gframe.contentWindow:window;drawGame();}}),
el('button',{class:'pill red',text:'Original neu laden',onclick:()=>location.reload()})),
el('div',{class:'muted pad',style:'line-height:1.5',text:'Neustart startet das Spiel frisch in einem Fenster über der Seite: deine Regeln sind im Quelltext ersetzt, Speed gilt ab Frame 1. Konsole, Suche und Watch greifen dann ins Spiel (Ziel umschaltbar). Von außen: NBX.speed(3), NBX.get("game.gold"), NBX.set("game.gold",9999). Bei file:// kann das Nachladen von Dateien blockiert sein, dann das Spiel über http:// öffnen. Erzeugt das Spiel Elemente per JS und die Datei ist nicht ladbar, können Elemente doppelt entstehen.'}));}

/* ── Lifecycle ── */
function destroy(){
if(gframe){location.reload();return;}
clearInterval(wT);clearInterval(gT);profActive=false;profUiUpdate=null;try{(TW.cancelAnimationFrame||cancelAnimationFrame)(profRaf);}catch(e){}
clearInterval(fitT);removeEventListener('scroll',fit);removeEventListener('resize',fit);removeEventListener('orientationchange',fit);if(vv){vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit);}removeEventListener('error',onErr);removeEventListener('unhandledrejection',onRej);document.removeEventListener('click',onPick,true);
for(const k in oc)console[k]=oc[k];window.fetch=of;XMLHttpRequest.prototype.open=xo;XMLHttpRequest.prototype.send=xs;
mo.disconnect();host.remove();delete window.__nbx;delete window.NBX;}
$('#bX').onclick=destroy;
window.__nbx={toggle:()=>setVis(!vis),destroy,logs,nets,speed:setSpeed,frames:setFrames,get:read,set:setPath,watch:addWatch,find:(v)=>scan(x=>eq(x,v)),eval:GE,target:()=>TW,patch:patchRun};window.NBX=window.__nbx;

addLog('inf','NEBULA v8 bereit · '+location.host);
drawLog();badge();
loadRemote().then(runAuto).then(n=>{if(n)toast(n+' Userscript(s) gestartet');});
if(ls.g('nbx_min')==='1')setVis(false);
if(typeof completion==="function")completion(null);
})();