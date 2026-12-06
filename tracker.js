/* Consent-based visitor counter: live viewers, total visits, optional name + device info (owner-only details). */
(()=>{
const CFG=window.VISITOR_CONFIG||{},FB=CFG.firebase&&CFG.firebase.databaseURL?CFG.firebase:null;
const G='https://www.gstatic.com/firebasejs/10.12.2/';
const Q=s=>document.querySelector(s);
const L={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const S={g:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const J=(k,d)=>{try{return JSON.parse(L.g(k))||d}catch(e){return d}};
if(/visitors\.html$/.test(location.pathname)||L.g('bp-owner')==='1')return;   /* never track the owner or the dashboard */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clean=s=>(s||'').replace(/[<>]/g,'').trim().slice(0,40);
const say=m=>typeof toast==='function'?toast(m):0;

function detect(){const u=navigator.userAgent,ipad=/Macintosh/.test(u)&&navigator.maxTouchPoints>1;
 const type=ipad||/iPad|Tablet|PlayBook|Silk/i.test(u)||(/Android/i.test(u)&&!/Mobile/i.test(u))?'Tablet':/Mobi|iPhone|iPod|Android/i.test(u)?'Mobile':'Desktop';
 const os=ipad||/iPhone|iPad|iPod/i.test(u)?'iOS':/Windows/i.test(u)?'Windows':/Android/i.test(u)?'Android':/Mac OS X|Macintosh/i.test(u)?'macOS':/CrOS/i.test(u)?'ChromeOS':/Linux/i.test(u)?'Linux':'Other';
 const browser=/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung Internet':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'Other';
 return{type,os,browser,screen:screen.width+'×'+screen.height,lang:navigator.language||''}}
const dev=detect(),sid=S.g('bp-sid')||(()=>{const v=Math.random().toString(36).slice(2,10)+Date.now().toString(36);S.s('bp-sid',v);return v})();
const joined=+S.g('bp-j')||(()=>{const v=Date.now();S.s('bp-j',v);return v})();
const info=()=>{let r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
 return{...dev,name:clean(L.g('bp-name')),page:location.pathname.split('/').pop()||'index.html',ref:r,j:joined}};

/* ---------- storage back-ends ---------- */
const Local={ /* demo mode: this browser only */
 async join(id,get){const beat=()=>{const m=J('bp-live',{});m[id]={...get(),t:Date.now()};for(const k in m)if(Date.now()-m[k].t>25000)delete m[k];L.s('bp-live',JSON.stringify(m))};
  beat();setInterval(beat,8000);addEventListener('pagehide',()=>{const m=J('bp-live',{});delete m[id];L.s('bp-live',JSON.stringify(m))});return beat},
 async visit(i){const a=J('bp-visits',[]);a.push({...i,ts:Date.now()});L.s('bp-visits',JSON.stringify(a.slice(-200)))},
 async bump(){L.s('bp-total',(+L.g('bp-total')||0)+1)},
 async onLive(cb){const f=()=>cb(Object.values(J('bp-live',{})).filter(x=>Date.now()-x.t<25000).length);f();setInterval(f,3000);addEventListener('storage',f)},
 async onTotal(cb){const f=()=>cb(+L.g('bp-total')||0);f();setInterval(f,3000);addEventListener('storage',f)}};
const Fire=(()=>{let m,d;const init=async()=>{if(m)return;const [a,db]=await Promise.all([import(G+'firebase-app.js'),import(G+'firebase-database.js')]);m=db;d=db.getDatabase(a.initializeApp(FB))};
 return{
 async join(id,get){await init();const pr=m.ref(d,'presence/'+id),lv=m.ref(d,'live/'+id);m.onDisconnect(pr).remove();m.onDisconnect(lv).remove();
  const beat=()=>{m.set(pr,{...get(),t:Date.now()});m.set(lv,true)};beat();setInterval(beat,15000);return beat},
 async visit(i){await init();m.push(m.ref(d,'visits'),{...i,ts:m.serverTimestamp()})},
 async bump(){await init();m.runTransaction(m.ref(d,'stats/total'),v=>(v||0)+1)},
 async onLive(cb){await init();m.onValue(m.ref(d,'live'),s=>cb(Object.keys(s.val()||{}).length))},
 async onTotal(cb){await init();m.onValue(m.ref(d,'stats/total'),s=>cb(s.val()||0))}}})();
const store=FB?Fire:Local;

/* ---------- UI ---------- */
let consent=L.g('bp-consent');if(!consent&&navigator.doNotTrack==='1')consent='no';   /* honour Do Not Track */
const icon={Desktop:'🖥️',Mobile:'📱',Tablet:'📟'}[dev.type]||'🖥️';
document.body.insertAdjacentHTML('beforeend',`
<div class="vw" id="vw" hidden>
 <button class="vw-b" id="vwb" type="button" aria-expanded="false" aria-controls="vwp"><i class="vw-dot"></i><span><b id="vwl">–</b> viewing now</span><em></em><span><b id="vwt">–</b> visits</span></button>
 <div class="vw-p" id="vwp" hidden role="dialog" aria-label="Visitor insights">
  <h4>Visitor insights ${FB?'':'<small>demo mode</small>'}</h4>
  <p class="vw-n">Counts are public. If you allow it, the site owner can also see your device type, browser and the optional name below. No IP address or location is stored.</p>
  <p class="vw-you">${icon} You: <b>${dev.type}</b> · ${dev.os} · ${dev.browser}</p>
  <div id="vwon"><label for="vwname">Your name (optional)</label><div class="vw-row"><input id="vwname" maxlength="40" placeholder="e.g. Priya from Infosys" autocomplete="name"><button class="btn sm pri" id="vwsave" type="button">Save</button></div>
  <button class="vw-link" id="vwoff" type="button">Stop tracking me</button></div>
  <div id="vwoffbox" hidden><button class="btn sm pri" id="vwallow" type="button">Allow visitor stats</button></div>
 </div></div>
<div class="vc" id="vc" hidden role="dialog" aria-label="Visitor statistics consent"><p><b>Visitor statistics.</b> May I count your visit and let the site owner see your device type, browser and an optional name? No IP address or location is stored.</p><div><button class="btn sm pri" id="vcy" type="button">Allow</button><button class="btn sm" id="vcn" type="button">No thanks</button></div></div>`);
const vw=Q('#vw'),vwp=Q('#vwp'),vc=Q('#vc');
Q('#vwname').value=clean(L.g('bp-name'));
Q('#vwb').addEventListener('click',()=>{const o=vwp.hidden;vwp.hidden=!o;Q('#vwb').setAttribute('aria-expanded',o)});
document.addEventListener('click',e=>{if(!vwp.hidden&&!e.target.closest('#vw'))vwp.hidden=true});
const setConsent=v=>{L.s('bp-consent',v);location.reload()};
Q('#vcy').onclick=()=>{L.s('bp-consent','yes');L.s('bp-welcome','1');location.reload()};Q('#vcn').onclick=()=>setConsent('no');
Q('#vwoff').onclick=()=>setConsent('no');Q('#vwallow').onclick=()=>{L.s('bp-welcome','1');setConsent('yes')};

function setNum(sel,n){const el=Q(sel);if(!el)return;const from=+el.dataset.v||0;el.dataset.v=n;if(reduce||from===n){el.textContent=n;return}
 const t0=performance.now();(function f(t){const p=Math.min((t-t0)/600,1);el.textContent=Math.round(from+(n-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0);
 el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}

let beat=null;
async function start(){
 try{beat=await store.join(sid,info);await store.visit(info());
  if(!S.g('bp-counted')){S.s('bp-counted','1');store.bump()}
  store.onLive(n=>setNum('#vwl',n));store.onTotal(n=>setNum('#vwt',n))}
 catch(e){console.warn('Visitor stats unavailable:',e&&e.message||e)}}
Q('#vwsave').onclick=async()=>{const n=clean(Q('#vwname').value);L.s('bp-name',n);Q('#vwname').value=n;
 if(beat)beat();try{await store.visit({...info(),intro:true})}catch(e){}say(n?`Thanks, ${n}!`:'Name removed')};
Q('#vwname').addEventListener('keydown',e=>{if(e.key==='Enter')Q('#vwsave').click()});

if(consent==='yes'){vw.hidden=false;start();if(L.g('bp-welcome')==='1'){L.s('bp-welcome','0');setTimeout(()=>{vwp.hidden=false;Q('#vwb').setAttribute('aria-expanded','true');Q('#vwname').focus()},900)}}
else if(consent==='no'){vw.hidden=false;Q('#vwon').hidden=true;Q('#vwoffbox').hidden=false;Q('#vwb').innerHTML='<i class="vw-dot off"></i><span>Visitor stats off</span>'}
else{setTimeout(()=>{vc.hidden=false;requestAnimationFrame(()=>vc.classList.add('show'))},1800)}
})();
