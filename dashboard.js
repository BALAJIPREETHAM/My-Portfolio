/* Owner-only visitor dashboard (advanced). Real mode: Firebase Auth owner login. Demo mode: data from this browser. */
(()=>{
const CFG=window.VISITOR_CONFIG||{},FB=CFG.firebase&&CFG.firebase.databaseURL?CFG.firebase:null;
const G='https://www.gstatic.com/firebasejs/10.12.2/';
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const J=(k,d)=>{try{return JSON.parse(L.g(k))||d}catch(e){return d}};
const IC={Desktop:'🖥️',Mobile:'📱',Tablet:'📟'};
const flag=c=>c&&/^[A-Za-z]{2}$/.test(c)?String.fromCodePoint(...[...c.toUpperCase()].map(x=>127397+x.charCodeAt(0))):'🌐';
const ago=ms=>{const s=Math.max(0,Math.round((Date.now()-ms)/1000));if(s<60)return s+'s';const m=Math.floor(s/60);if(m<60)return m+'m '+(s%60)+'s';const h=Math.floor(m/60);return h<24?h+'h '+(m%60)+'m':Math.floor(h/24)+'d'};
const when=t=>t?new Date(t).toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const loc=x=>x.city||x.country?`${flag(x.cc)} ${esc([x.city,x.country].filter(Boolean).join(', '))}`:'<span class="anon">unknown</span>';
const who=x=>x.name?`<b>${esc(x.name)}</b>`:'<span class="anon">Anonymous</span>';
const dev=x=>`<span class="dv">${IC[x.type]||'🖥️'} ${esc(x.type)}</span> <small>${esc(x.os)} · ${esc(x.browser)}</small>`;
const ip=x=>x.ip?`<code>${esc(x.ip)}</code>`:'<span class="anon">n/a</span>';
const key=x=>x.vid||x.sid||(x.ip||'')+x.type+x.browser;
let live=[],visits=[],total=0,q='',dv='all',tab='visitors',V=[],VM=new Map(),sig='',known=null,seenTs=new Set();

/* ---------- derive per-visitor aggregates ---------- */
function derive(){VM=new Map();[...visits].reverse().forEach(v=>{const k=key(v);let o=VM.get(k);
 if(!o){o={k,sess:new Set(),views:0,first:v.ts,pages:[]};VM.set(k,o)}
 Object.assign(o,Object.fromEntries(Object.entries(v).filter(([a,b])=>b!==undefined&&b!==''&&!['ts','j','page','first','intro','t'].includes(a))));
 o.sess.add(v.sid||v.ts);o.views++;o.last=v.ts;o.pages.push({page:v.page,ts:v.ts})});
 live.forEach(l=>{const o=VM.get(key(l));if(o)o.live=true});V=[...VM.values()].sort((a,b)=>b.last-a.last)}

/* ---------- stats ---------- */
const flash=(id,n)=>{const e=Q(id);if(e&&e.textContent!==String(n)){e.textContent=n;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}};
function stats(){const sess=new Set(visits.map(v=>v.sid||v.ts)).size;
 flash('#sLive',live.length);flash('#sUniq',V.length);flash('#sTotal',Math.max(total,sess));flash('#sViews',visits.length);
 flash('#sNamed',V.filter(v=>v.name).length);flash('#sCountries',new Set(V.map(v=>v.cc||v.country).filter(Boolean)).size)}

/* ---------- live table + feed ---------- */
function liveTable(){const rows=[...live].sort((a,b)=>b.j-a.j).map(x=>`<tr data-k="${esc(key(x))}"><td>${who(x)}</td><td>${dev(x)}</td><td>${loc(x)}</td><td>${ip(x)}</td><td><code>${esc(x.page)}</code></td><td><span class="pill2">${ago(x.j)}</span></td></tr>`).join('');
 Q('#liveBody').innerHTML=rows||'<tr><td colspan="6" class="none">Nobody is viewing right now.</td></tr>'}
function feed(){const items=visits.slice(0,10);Q('#feed').innerHTML=items.length?items.map(v=>{const id=v.sid+v.ts+v.page,fresh=!seenTs.has(id);seenTs.add(id);
 return `<li class="${fresh&&known?'new':''}" data-k="${esc(key(v))}"><span class="fi">${IC[v.type]||'🖥️'}</span><div><b>${v.name?esc(v.name):'Visitor'}</b> ${v.intro?'introduced themselves':'opened <code>'+esc(v.page)+'</code>'}<small>${flag(v.cc)} ${esc([v.city,v.country].filter(Boolean).join(', ')||'unknown location')} · ${when(v.ts)}</small></div></li>`}).join(''):'<li class="none">No activity yet.</li>'}
function notify(){const ids=new Set(live.map(l=>l.sid||key(l)));if(known===null){known=ids;return}
 live.forEach(l=>{const id=l.sid||key(l);if(!known.has(id)&&typeof toast==='function')toast(`👋 ${l.name||'New visitor'} · ${l.type}${l.city?' · '+l.city:''}`)});known=ids}

/* ---------- breakdowns ---------- */
function breakdown(){const s=visits.length+':'+(visits[0]&&visits[0].ts);if(s===sig)return;sig=s;
 const by=f=>{const m={};V.forEach(v=>{const k=f(v)||'Unknown';m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6)};
 const pg={};visits.forEach(v=>pg[v.page]=(pg[v.page]||0)+1);
 const draw=(id,arr)=>{const mx=Math.max(1,...arr.map(a=>a[1]));Q(id).innerHTML=arr.length?arr.map(([k,n])=>`<div class="bk"><span>${esc(k)}</span><div class="bar"><i style="--w:${Math.round(n/mx*100)}%"></i></div><em>${n}</em></div>`).join(''):'<p class="none">No data yet.</p>';
  requestAnimationFrame(()=>QA(id+' .bar i').forEach(i=>i.style.width=i.style.getPropertyValue('--w')))};
 draw('#bType',by(v=>v.type));draw('#bOS',by(v=>v.os));draw('#bBrowser',by(v=>v.browser));
 draw('#bCountry',by(v=>v.country?flag(v.cc)+' '+v.country:''));draw('#bPage',Object.entries(pg).sort((a,b)=>b[1]-a[1]).slice(0,6));
 draw('#bRef',by(v=>v.ref||'direct'))}

/* ---------- 30-day chart ---------- */
let csig='';
function chart(){const days=[...Array(30)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-29+i);return d});
 const cnt=days.map(d=>{const a=+d,b=a+864e5,s=new Set();visits.forEach(v=>{if(v.ts>=a&&v.ts<b)s.add(v.sid||v.ts)});return s.size});
 const s=cnt.join(',');if(s===csig)return;csig=s;
 const W=700,H=210,P=28,mx=Math.max(3,...cnt),x=i=>P+i*(W-2*P)/29,y=n=>H-P-(n/mx)*(H-2*P-10);
 const pts=cnt.map((n,i)=>[x(i),y(n)]);let d=`M${pts[0][0]},${pts[0][1]}`;
 for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],cx=(a[0]+b[0])/2;d+=` C${cx},${a[1]} ${cx},${b[1]} ${b[0]},${b[1]}`}
 const area=d+` L${x(29)},${H-P} L${x(0)},${H-P} Z`;
 Q('#chart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Visits per day, last 30 days"><defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--a)" stop-opacity=".5"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient><linearGradient id="cl" x1="0" x2="1"><stop offset="0" stop-color="var(--a)"/><stop offset="1" stop-color="var(--w)"/></linearGradient></defs>
 ${[0,.5,1].map(f=>`<line x1="${P}" x2="${W-P}" y1="${H-P-f*(H-2*P-10)}" y2="${H-P-f*(H-2*P-10)}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="${P-8}" y="${H-P-f*(H-2*P-10)+4}" text-anchor="end" fill="var(--muted)" font-size="11">${Math.round(mx*f)}</text>`).join('')}
 <path class="ch-a" d="${area}" fill="url(#cg)"/><path class="ch-l" d="${d}" pathLength="1" fill="none" stroke="url(#cl)" stroke-width="3" stroke-linecap="round"/>
 ${pts.map((p,i)=>`<circle class="ch-d" style="--i:${i}" cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--bg)" stroke="var(--w)" stroke-width="2"><title>${days[i].toLocaleDateString([], {day:'numeric',month:'short'})}: ${cnt[i]} visit${cnt[i]===1?'':'s'}</title></circle>`).join('')}
 ${days.map((dd,i)=>i%5===0||i===29?`<text x="${x(i)}" y="${H-8}" text-anchor="middle" fill="var(--muted)" font-size="11">${dd.getDate()}/${dd.getMonth()+1}</text>`:'').join('')}</svg>`}

/* ---------- tables ---------- */
const match=x=>(`${x.name||'anonymous'} ${x.ip||''} ${x.city||''} ${x.country||''} ${x.type} ${x.os} ${x.browser} ${x.page||''} ${x.isp||''}`).toLowerCase().includes(q);
function tables(){
 if(tab==='visitors'){const f=V.filter(v=>(dv==='all'||v.type===dv)&&(!q||match(v)));Q('#hCount').textContent=`${f.length} of ${V.length} visitors (last 30 days)`;
  Q('#thead').innerHTML='<th>Visitor</th><th>Device</th><th>Location</th><th>IP address</th><th>Visits</th><th>Last seen</th>';
  Q('#histBody').innerHTML=f.slice(0,200).map(v=>`<tr data-k="${esc(v.k)}"><td>${who(v)}${v.live?' <span class="tag2 on">live</span>':''}${v.sess.size>1?` <span class="tag2">returning</span>`:''}</td><td>${dev(v)}</td><td>${loc(v)}</td><td>${ip(v)}</td><td>${v.sess.size}</td><td>${when(v.last)}</td></tr>`).join('')||'<tr><td colspan="6" class="none">No matching visitors.</td></tr>'}
 else{const f=visits.filter(v=>(dv==='all'||v.type===dv)&&(!q||match(v)));Q('#hCount').textContent=`${f.length} of ${visits.length} page views (last 30 days)`;
  Q('#thead').innerHTML='<th>When</th><th>Visitor</th><th>Page</th><th>Device</th><th>Location</th><th>IP address</th>';
  Q('#histBody').innerHTML=f.slice(0,300).map(x=>`<tr data-k="${esc(key(x))}"><td>${when(x.ts)}</td><td>${who(x)}${x.intro?' <span class="tag2">introduced</span>':''}</td><td><code>${esc(x.page)}</code></td><td>${dev(x)}</td><td>${loc(x)}</td><td>${ip(x)}</td></tr>`).join('')||'<tr><td colspan="6" class="none">No matching page views.</td></tr>'}}

/* ---------- visitor drawer ---------- */
function drawer(k){const v=VM.get(k)||live.find(l=>key(l)===k);if(!v)return;const dr=Q('#dr');
 const rows=[['IP address',v.ip?`<code>${esc(v.ip)}</code> <button class="cp" data-c="${esc(v.ip)}" type="button">copy</button>`:'n/a'],['Location',esc([v.city,v.region,v.country].filter(Boolean).join(', ')||'unknown')],['Network',esc(v.isp||'n/a')],['Approx. coordinates',v.lat!=null?esc(v.lat+', '+v.lon):'n/a'],
  ['Device',`${IC[v.type]||''} ${esc(v.type)}`],['System',esc(v.os+' · '+v.browser)],['Screen',esc(v.screen)],['Language',esc(v.lang||'n/a')],['Time zone',esc(v.tz||'n/a')],['Visits',v.sess?v.sess.size:1],['Page views',v.views||1],['First seen',when(v.first||v.last)],['Last seen',when(v.last)]];
 Q('#drBody').innerHTML=`<div class="dr-h"><span class="dr-av">${v.name?esc(v.name[0].toUpperCase()):'?'}</span><div><h3>${v.name?esc(v.name):'Anonymous visitor'}</h3><div>${v.live?'<span class="tag2 on">live now</span>':''}${v.sess&&v.sess.size>1?'<span class="tag2">returning visitor</span>':'<span class="tag2">first-time</span>'}</div></div></div>
 <dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
 <h4>Pages visited</h4><ol class="pages">${(v.pages||[]).slice().reverse().slice(0,30).map(p=>`<li><code>${esc(p.page)}</code><small>${when(p.ts)}</small></li>`).join('')||'<li>n/a</li>'}</ol>`;
 dr.hidden=false;requestAnimationFrame(()=>dr.classList.add('show'))}
const closeDr=()=>{const d=Q('#dr');d.classList.remove('show');setTimeout(()=>d.hidden=true,300)};
Q('#drx').onclick=closeDr;Q('#drbg').onclick=closeDr;addEventListener('keydown',e=>{if(e.key==='Escape')closeDr()});
document.addEventListener('click',e=>{const c=e.target.closest('.cp');if(c){navigator.clipboard&&navigator.clipboard.writeText(c.dataset.c);if(typeof toast==='function')toast('IP copied');return}
 const r=e.target.closest('tr[data-k],li[data-k]');if(r)drawer(r.dataset.k)});

/* ---------- dot-matrix world map with live pulses ---------- */
const MASK="0000000000000000000000000000000000000000000000000000000000000000000000000000000000f801fc00000000000000000000000000003fffffffc0000010000600000000000000137fffffff800fc0000003c0000000000001fdff0fffff00000001e00ff801c000000003e5ff807fff0000000600ffff60800080e003feeff03ffe000030061fffffffff0083fffffeff7c3ffc0003ff0ffffffffffffff7fffffffe7e3fc1c007ffffffffffffffff03ffffffff7c1f01c01fffffffffffffffff07ffffffe0f00e00003efffffffffffffffc01e0ffffe07e0000023e7ffffffffffffdc001801ffff87f0000061efffffffffffe038000001ffffeffc0000f3fffffffffffff8300000007ffffffc00003ffffffffffffffc000000007fffffce00003ffffffffffffffc000000003ffffff000001fffff7ffffffff0000000003fffff800000ffff1effffffffcc000000003fffff000000f97fff7fffffff08000000003ffffc000000f06fff7ffffff308000000001ffffc0000007f81fffffffffb38000000000ffff80000007f803ffffffff0e00000000007fff0000000fffffffffffff8800000000003fd10000001fffffffffffff8000000000003f810000003fffffffffffff00000000000017810000007fffffff1ffffe8000000000000388c000007fffffff0ff7f800000000000003f83000007ffffefe07c7f080000000000000fc0000007fffff7c0783f0800000000000001e0000007ffffff00301f0c0000000000000063800007ffffff80301704000000000000003ff00003ffffff003810060000000000000007fe0001ffffff000808260000000000000007ff000001fffe00003c60000000000000000fff000000fffc00001dfd000000000000001fffc00001fff800000cf8c00000000000001ffff80000fff0000006787c8000000000001ffffc00007ff0000003801e8000000000000ffffc00007ff0000000d81f00000000000007fff800007ff0000000004000000000000007fff800007ff900000002ec00000000000003fff80000fff300000007ec00000000000000fff000007fe70000000ffe00000000000000fff000007fc70000003fff02000000000000ffc000007fc60000007fff80000000000001ff8000003f800000007fff80000000000001ff8000003f800000003fffc0000000000001ff0000001f000000003fff80000000000001fe0000001e000000003c3f80000000000001f80000000000000000001f00400000000003f80000000000000000000e00600000000003e00000000000000000000200600000000003c00000000000000000000201800000000003c00000000000000000000001000000000003c00000000000000000000000000000000003800000000000000000000000000000000003800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000080000000000000000000000000000000000600000000000e0010fe7fc00000000000000e0000000006fff1fffffffe0000000001003f00001ffffffffffffffffff000003fe1ffff00007ffffffffffffffffff00007fffffffc000fffffffffffffffffffc0017fffffffc00e3fffffffffffffffffffc0003fffffffff1fffffffffffffffffffff80103ffffffffffffffffffffffffffffffff8000000000000000000000000000000000000000000000000000000000000000000000000",CW=144,CH=72;
const land=(()=>{const b=[];for(const c of MASK){const n=parseInt(c,16);b.push(n>>3&1,n>>2&1,n>>1&1,n&1)}return b})();
const cv=Q('#map'),cx=cv.getContext('2d'),tip=Q('#mtip');let W=0,H=0,mv=true,hover=null,pts=[];
const fit=()=>{const r=devicePixelRatio||1;W=cv.clientWidth;H=Math.round(W/2);cv.style.height=H+'px';cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)};
fit();addEventListener('resize',fit);new IntersectionObserver(e=>mv=e[0].isIntersecting).observe(cv);
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 hover=pts.map(p=>({p,d:Math.hypot(p.x-x,p.y-y)})).filter(o=>o.d<14).sort((a,b)=>a.d-b.d)[0];
 if(hover){tip.hidden=false;tip.style.left=Math.min(x+14,W-190)+'px';tip.style.top=(y+14)+'px';tip.textContent=`${flag(hover.p.v.cc)} ${hover.p.v.name||'Visitor'} · ${[hover.p.v.city,hover.p.v.country].filter(Boolean).join(', ')}`}else tip.hidden=true});
cv.addEventListener('pointerleave',()=>{hover=null;tip.hidden=true});
cv.addEventListener('click',()=>{if(hover)drawer(hover.p.v.k)});
function paint(t){requestAnimationFrame(paint);if(!mv)return;if(cv.clientWidth!==W||!W)fit();if(!W)return;const dark=document.documentElement.dataset.theme!=='light';
 cx.clearRect(0,0,W,H);const cs=W/CW,sw=reduce?-999:((t/7000)%1)*(W+160)-80;
 for(let i=0;i<land.length;i++)if(land[i]){const x=(i%CW+.5)*cs,y=(Math.floor(i/CW)+.5)*cs,near=Math.max(0,1-Math.abs(x-sw)/90);
  cx.fillStyle=dark?`rgba(154,160,196,${.28+near*.5})`:`rgba(60,66,110,${.25+near*.45})`;cx.beginPath();cx.arc(x,y,cs*(.26+near*.12),0,7);cx.fill()}
 if(!reduce){const g=cx.createLinearGradient(sw-90,0,sw,0);g.addColorStop(0,'rgba(139,124,255,0)');g.addColorStop(1,'rgba(139,124,255,.22)');cx.fillStyle=g;cx.fillRect(sw-90,0,90,H)}
 pts=[];const liveK=new Set(live.map(key));
 V.forEach(v=>{if(v.lat==null||v.lon==null)return;const x=(v.lon+180)/360*W,y=(90-v.lat)/180*H,on=liveK.has(v.k);pts.push({x,y,v});
  if(on&&!reduce){const p=((t+x*3)%1800)/1800;cx.strokeStyle=`rgba(255,184,107,${.8*(1-p)})`;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,5+p*22,0,7);cx.stroke()}
  cx.fillStyle=on?'#ffb86b':'#8b7cff';cx.shadowColor=on?'#ffb86b':'#8b7cff';cx.shadowBlur=12;cx.beginPath();cx.arc(x,y,on?5:3.6,0,7);cx.fill();cx.shadowBlur=0});
 Q('#mEmpty').hidden=pts.length>0}
requestAnimationFrame(paint);

/* ---------- render + wiring ---------- */
function render(){derive();stats();liveTable();feed();breakdown();chart();tables();notify()}
Q('#hq').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();tables()});
QA('.dfilt').forEach(b=>b.addEventListener('click',()=>{QA('.dfilt').forEach(x=>x.classList.toggle('on',x===b));dv=b.dataset.f;tables()}));
QA('.dtab').forEach(b=>b.addEventListener('click',()=>{QA('.dtab').forEach(x=>x.classList.toggle('on',x===b));tab=b.dataset.t;tables()}));
Q('#csv').onclick=()=>{const h=['Time','Name','IP address','City','Region','Country','Network','Device','OS','Browser','Screen','Language','Time zone','Page','Referrer'];
 const r=visits.map(v=>[v.ts?new Date(v.ts).toISOString():'',v.name||'',v.ip||'',v.city||'',v.region||'',v.country||'',v.isp||'',v.type,v.os,v.browser,v.screen,v.lang||'',v.tz||'',v.page,v.ref||'']);
 const t=[h,...r].map(a=>a.map(c=>'"'+String(c).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='portfolio-visitors.csv';document.body.append(a);a.click();a.remove()};
let timer=null;function show(){Q('#login').hidden=true;Q('#dash').hidden=false;clearInterval(timer);timer=setInterval(()=>{liveTable();QA('.pill2').length},1000)}

if(!FB){ /* ---------- demo mode ---------- */
 Q('#mode').innerHTML='<b>Demo mode.</b> Showing data recorded in <em>this browser only</em>. Add your Firebase config in <code>visitors-config.js</code> to see real visitors from every device (see <code>FIREBASE_SETUP.md</code>). Use <b>Load sample data</b> to preview every feature.';
 Q('#out').textContent='Clear demo data';Q('#seed').hidden=false;
 const sample=()=>J('bp-sample',null);
 Q('#seed').onclick=()=>{L.s('bp-sample',JSON.stringify(seed()));poll();if(typeof toast==='function')toast('Sample visitors loaded')};
 Q('#out').onclick=()=>{['bp-live','bp-visits','bp-total','bp-sample'].forEach(L.d);poll()};
 const poll=()=>{const s=sample(),cut=Date.now()-30*864e5;live=Object.values(J('bp-live',{})).filter(x=>Date.now()-x.t<25000).concat(s?s.live.map(x=>({...x,j:Date.now()-x.age})):[]);
  visits=J('bp-visits',[]).concat(s?s.visits:[]).filter(v=>v.ts>=cut).sort((a,b)=>b.ts-a.ts);total=+L.g('bp-total')||0;render()};
 show();poll();setInterval(poll,2500);addEventListener('storage',poll);
}else{ /* ---------- real mode ---------- */
 Q('#mode').innerHTML='<b>Live mode.</b> Connected to Firebase (showing past 30 days). Only the signed-in owner can read visitor data.';
 (async()=>{
  const [app,db,auth]=await Promise.all([import(G+'firebase-app.js'),import(G+'firebase-database.js'),import(G+'firebase-auth.js')]);
  const a=app.initializeApp(FB),d=db.getDatabase(a),au=auth.getAuth(a);let subbed=false;
  Q('#lf').addEventListener('submit',async e=>{e.preventDefault();Q('#lerr').textContent='';
   try{await auth.signInWithEmailAndPassword(au,Q('#lem').value.trim(),Q('#lpw').value)}catch(err){Q('#lerr').textContent='Sign-in failed. Check your email and password.'}});
  Q('#out').onclick=async()=>{L.d('bp-owner');await auth.signOut(au);location.reload()};
  auth.onAuthStateChanged(au,u=>{
   if(!u){Q('#login').hidden=false;Q('#dash').hidden=true;return}
   L.s('bp-owner','1');show();if(subbed)return;subbed=true;
   db.onValue(db.ref(d,'presence'),s=>{live=Object.values(s.val()||{}).filter(x=>Date.now()-x.t<60000);render()},()=>Q('#mode').insertAdjacentHTML('beforeend',' <span class="bad">Permission denied: check your database rules and owner UID.</span>'));
   const thirtyDaysAgo=Date.now()-30*864e5;
   db.onValue(db.query(db.ref(d,'visits'),db.orderByChild('ts'),db.startAt(thirtyDaysAgo)),s=>{const r=[];s.forEach(c=>{r.push(c.val())});visits=r.reverse();render()},()=>{});
   db.onValue(db.ref(d,'stats/total'),s=>{total=s.val()||0;render()},()=>{})})
 })().catch(e=>{Q('#mode').innerHTML='<span class="bad">Could not load Firebase: '+esc(e.message||e)+'</span>'})}

/* ---------- sample data (demo only; documentation IP ranges, fictional people) ---------- */
function seed(){const C=[['Hyderabad','Telangana','India','IN',17.4,78.5],['Bengaluru','Karnataka','India','IN',12.9,77.6],['Mumbai','Maharashtra','India','IN',19.1,72.9],['London','England','United Kingdom','GB',51.5,-0.1],['Berlin','Berlin','Germany','DE',52.5,13.4],['New York','New York','United States','US',40.7,-74],['San Francisco','California','United States','US',37.8,-122.4],['Singapore','','Singapore','SG',1.3,103.8],['Sydney','New South Wales','Australia','AU',-33.9,151.2],['Toronto','Ontario','Canada','CA',43.7,-79.4],['São Paulo','São Paulo','Brazil','BR',-23.6,-46.6],['Dubai','Dubai','United Arab Emirates','AE',25.2,55.3]];
 const N=['Priya','Rahul','Ananya','Kiran','Meera','Arjun','Sofia','Liam','Aiko','Chen','Fatima','Noah','Isha','Omar','Lucia','Ravi'],P=['index.html','projects.html','certifications.html','about.html','contact.html','skills.html'];
 const D=[['Desktop','Windows','Chrome','1920×1080'],['Desktop','macOS','Safari','1440×900'],['Mobile','Android','Chrome','412×915'],['Mobile','iOS','Safari','390×844'],['Tablet','iOS','Safari','820×1180'],['Desktop','Linux','Firefox','1366×768']];
 const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],now=Date.now(),vs=[],people=[];
 for(let i=0;i<16;i++){const c=pick(C),d=pick(D);people.push({vid:'s'+i,name:Math.random()<.65?N[i]:'',type:d[0],os:d[1],browser:d[2],screen:d[3],lang:'en',tz:'UTC',ip:`${pick(['203.0.113','198.51.100','192.0.2'])}.${1+R(250)}`,city:c[0],region:c[1],country:c[2],cc:c[3],isp:pick(['Example Telecom','Sample Broadband','Demo Networks']),lat:c[4]+(Math.random()-.5),lon:c[5]+(Math.random()-.5)})}
 people.forEach((p,i)=>{const n=1+(Math.random()<.4?R(3):0);for(let s=0;s<n;s++){const t0=now-R(29*864e5)-R(36e5),sid='s'+i+'_'+s,pgs=1+R(3);for(let k=0;k<pgs;k++)vs.push({...p,sid,page:pick(P),ref:Math.random()<.5?pick(['linkedin.com','github.com','google.com']):'',j:t0,ts:t0+k*45e3})}});
 const lv=people.slice(0,3).map((p,i)=>({...p,sid:'live'+i,page:pick(P),ref:'linkedin.com',age:(1+R(6))*6e4,t:now}));
 return{visits:vs,live:lv}}
})();