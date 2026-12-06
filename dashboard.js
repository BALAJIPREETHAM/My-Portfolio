/* Owner-only visitor dashboard. Real mode: Firebase Auth (owner login). Demo mode: data from this browser. */
(()=>{
const CFG=window.VISITOR_CONFIG||{},FB=CFG.firebase&&CFG.firebase.databaseURL?CFG.firebase:null;
const G='https://www.gstatic.com/firebasejs/10.12.2/';
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const J=(k,d)=>{try{return JSON.parse(L.g(k))||d}catch(e){return d}};
const IC={Desktop:'🖥️',Mobile:'📱',Tablet:'📟'};
let live=[],visits=[],total=0,q='',dv='all',timer=null;
const ago=ms=>{const s=Math.max(0,Math.round((Date.now()-ms)/1000));if(s<60)return s+'s';const m=Math.floor(s/60);if(m<60)return m+'m '+(s%60)+'s';const h=Math.floor(m/60);return h+'h '+(m%60)+'m'};
const when=t=>t?new Date(t).toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const who=x=>x.name?`<b>${esc(x.name)}</b>`:'<span class="anon">Anonymous</span>';
const dev=x=>`<span class="dv">${IC[x.type]||'🖥️'} ${esc(x.type)}</span> <small>${esc(x.os)} · ${esc(x.browser)}</small>`;

function stats(){
 const named=new Set(visits.filter(v=>v.name).map(v=>v.name.toLowerCase())).size;
 const set=(id,n)=>{const e=Q(id);if(e&&e.textContent!==String(n)){e.textContent=n;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}};
 set('#sLive',live.length);set('#sTotal',total);set('#sViews',visits.length);set('#sNamed',named)}
function liveTable(){
 const rows=[...live].sort((a,b)=>b.j-a.j).map(x=>`<tr><td>${who(x)}</td><td>${dev(x)}</td><td>${esc(x.screen)}</td><td><code>${esc(x.page)}</code></td><td>${x.ref?esc(x.ref):'<span class="anon">direct</span>'}</td><td><span class="pill2">${ago(x.j)}</span></td></tr>`).join('');
 Q('#liveBody').innerHTML=rows||'<tr><td colspan="6" class="none">Nobody is viewing right now.</td></tr>'}
let bsig='';
function breakdown(){
 const sig=JSON.stringify(visits.map(v=>[v.type,v.browser,v.page]));if(sig===bsig)return;bsig=sig;
 const by=(f)=>{const m={};visits.forEach(v=>{const k=v[f]||'Unknown';m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6)};
 const draw=(id,arr)=>{const mx=Math.max(1,...arr.map(a=>a[1]));Q(id).innerHTML=arr.length?arr.map(([k,n])=>`<div class="bk"><span>${esc(k)}</span><div class="bar"><i style="--w:${Math.round(n/mx*100)}%"></i></div><em>${n}</em></div>`).join(''):'<p class="none">No data yet.</p>';
  requestAnimationFrame(()=>QA(id+' .bar i').forEach(i=>i.style.width=getComputedStyle(i).getPropertyValue('--w')))};
 draw('#bType',by('type'));draw('#bBrowser',by('browser'));draw('#bPage',by('page'))}
function history(){
 const f=visits.filter(v=>(dv==='all'||v.type===dv)&&(!q||(`${v.name||'anonymous'} ${v.type} ${v.os} ${v.browser} ${v.page} ${v.ref||''}`).toLowerCase().includes(q)));
 Q('#hCount').textContent=`${f.length} of ${visits.length} page views`;
 Q('#histBody').innerHTML=f.slice(0,300).map(x=>`<tr><td>${who(x)}${x.intro?' <span class="tag2">introduced</span>':''}</td><td>${dev(x)}</td><td>${esc(x.screen)}</td><td><code>${esc(x.page)}</code></td><td>${x.ref?esc(x.ref):'<span class="anon">direct</span>'}</td><td>${when(x.ts)}</td></tr>`).join('')||'<tr><td colspan="6" class="none">No matching visits.</td></tr>'}
const render=()=>{stats();liveTable();breakdown();history()};
function csv(){const h=['Time','Name','Device','OS','Browser','Screen','Page','Referrer','Language'];
 const r=visits.map(v=>[v.ts?new Date(v.ts).toISOString():'',v.name||'',v.type,v.os,v.browser,v.screen,v.page,v.ref||'',v.lang||'']);
 const t=[h,...r].map(a=>a.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='portfolio-visitors.csv';document.body.append(a);a.click();a.remove()}
function show(){Q('#login').hidden=true;Q('#dash').hidden=false;clearInterval(timer);timer=setInterval(()=>{liveTable()},1000)}

Q('#hq').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();history()});
QA('.dfilt').forEach(b=>b.addEventListener('click',()=>{QA('.dfilt').forEach(x=>x.classList.toggle('on',x===b));dv=b.dataset.f;history()}));
Q('#csv').onclick=csv;

if(!FB){ /* ---------- demo mode ---------- */
 Q('#mode').innerHTML='<b>Demo mode.</b> Showing data recorded in <em>this browser only</em>. Add your Firebase config in <code>visitors-config.js</code> to see real visitors from every device. See <code>FIREBASE_SETUP.md</code>.';
 Q('#out').textContent='Clear demo data';
 Q('#out').onclick=()=>{['bp-live','bp-visits','bp-total'].forEach(L.d);poll()};
 const poll=()=>{live=Object.values(J('bp-live',{})).filter(x=>Date.now()-x.t<25000);visits=J('bp-visits',[]).slice().reverse();total=+L.g('bp-total')||0;render()};
 show();poll();setInterval(poll,2500);addEventListener('storage',poll);
}else{ /* ---------- real mode ---------- */
 Q('#mode').innerHTML='<b>Live mode.</b> Connected to Firebase. Only the signed-in owner can read visitor details.';
 (async()=>{
  const [app,db,auth]=await Promise.all([import(G+'firebase-app.js'),import(G+'firebase-database.js'),import(G+'firebase-auth.js')]);
  const a=app.initializeApp(FB),d=db.getDatabase(a),au=auth.getAuth(a);let subbed=false;
  Q('#lf').addEventListener('submit',async e=>{e.preventDefault();Q('#lerr').textContent='';
   try{await auth.signInWithEmailAndPassword(au,Q('#lem').value.trim(),Q('#lpw').value)}catch(err){Q('#lerr').textContent='Sign-in failed. Check your email and password.'}});
  Q('#out').onclick=async()=>{L.d('bp-owner');await auth.signOut(au);location.reload()};
  auth.onAuthStateChanged(au,u=>{
   if(!u){Q('#login').hidden=false;Q('#dash').hidden=true;return}
   L.s('bp-owner','1');show();if(subbed)return;subbed=true;
   db.onValue(db.ref(d,'presence'),s=>{live=Object.values(s.val()||{}).filter(x=>Date.now()-x.t<60000);render()},e=>Q('#mode').insertAdjacentHTML('beforeend',' <span class="bad">Permission denied: check your database rules and owner UID.</span>'));
   db.onValue(db.query(db.ref(d,'visits'),db.orderByChild('ts'),db.limitToLast(500)),s=>{const a=[];s.forEach(c=>{a.push(c.val())});visits=a.reverse();render()},()=>{});
   db.onValue(db.ref(d,'stats/total'),s=>{total=s.val()||0;render()})})
 })().catch(e=>{Q('#mode').innerHTML='<span class="bad">Could not load Firebase: '+esc(e.message||e)+'</span>'})}
})();
