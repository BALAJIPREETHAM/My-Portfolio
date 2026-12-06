let DOT='rgba(238,237,248,.6)';
const readDot=()=>{DOT=getComputedStyle(document.documentElement).getPropertyValue('--dot').trim()||DOT};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P={msft:'https://learn.microsoft.com/en-us/users/danthamalabalajipreetham/',credly:'https://www.credly.com/users/danthamala-balaji-preetham/badges/credly',gskills:'https://www.skills.google/public_profiles/21367486-2cab-4f42-9a11-34d364fd7f3b',x:'https://x.com/PREETHAM_X_/',bold:'https://in.bold.pro/my/balajipreetham-dbold-250120231808',insta:'https://www.instagram.com/preetham_x_/',location:'Hyderabad, India',email:'balajipreethamdbp@gmail.com',phone:'+918919442842',phoneShow:'+91 89194 42842',
 linkedin:'https://linkedin.com/in/danthamala-balaji-preetham-2502a7234',github:'https://github.com/BALAJIPREETHAM'};
const IC={
 linkedin:'<path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.700V21h-4z"/>',
 github:'<path d="M12 .5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.200.7-3.900-1.500-3.900-1.500-.5-1.300-1.300-1.700-1.300-1.700-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.800 1.300 3.400 1 .1-.8.4-1.300.8-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 015.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.8.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.400.8 1.100.8 2.200v3.200c0 .3.2.7.8.6A11.500 11.500 0 0012 .5z"/>',
 mail:'<path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 8L4.500 7.500v1.200L12 14.200l7.500-5.500V7.500z"/>',
 phone:'<path d="M6.600 10.800a15 15 0 006.600 6.600l2.200-2.200a1 1 0 011-.25 11.400 11.400 0 003.600.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.500a1 1 0 011 1c0 1.300.2 2.500.6 3.600a1 1 0 01-.25 1z"/>',
 whatsapp:'<path d="M12 2a10 10 0 00-8.600 15L2 22l5.200-1.400A10 10 0 1012 2zm5.200 14c-.2.600-1.300 1.200-1.800 1.200-.5.100-1.100.1-3.500-.9a11.800 11.800 0 01-4.800-4.200c-.4-.6-1.200-1.700-1.200-3s.7-1.900 1-2.200.6-.3.800-.3h.6c.2 0 .4 0 .6.500l.8 2c.1.200 0 .4-.1.600l-.4.600c-.2.200-.3.400-.1.700a7 7 0 002.800 2.500c.3.200.5.100.700-.1l.8-1c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.400.1.200.1.800-.1 1.400z"/>',
 download:'<path d="M12 3v11.200l4-4 1.400 1.400L12 17l-5.400-5.400L8 10.200l3 3V3zM5 19h14v2H5z"/>',
 x:'<path d="M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z"/>',
 instagram:'<path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.500a4.500 4.500 0 110 9 4.500 4.500 0 010-9zm0 2a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM17.500 5.500a1 1 0 110 2 1 1 0 010-2z"/>',
 bold:'<path fill-rule="evenodd" d="M5 3h8a5 5 0 013.600 8.500A5.500 5.500 0 0114.500 21H5zm4 4v3.500h4a1.750 1.750 0 000-3.500zm0 7.500V18h5a1.750 1.750 0 000-3.500z"/>',
 cloud:'<path d="M19.400 10.100A7.500 7.500 0 005 8.500 5.500 5.500 0 005.500 19.500h13a4.500 4.500 0 00.900-9.400z"/>',
 copy:'<path d="M8 3h11a2 2 0 012 2v11h-2V5H8zM5 7h11a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2zm0 2v11h11V9z"/>',
 microsoft:'<path d="M3 3h8.500v8.500H3zM12.500 3H21v8.500h-8.500zM3 12.500h8.500V21H3zM12.500 12.500H21V21h-8.500z"/>',
 badge:'<path d="M12 2l2.400 2 3.100-.3.9 3 2.700 1.600-1 2.900 1 2.900-2.700 1.600-.9 3-3.100-.3L12 22l-2.400-2-3.100.3-.9-3-2.600-1.600 1-2.900-1-2.900 2.600-1.600.9-3 3.100.3zm-1.200 12.600l5-5-1.400-1.400-3.600 3.600-1.600-1.600-1.400 1.400z"/>',
 arrow:'<path d="M5 11h11.200l-4.600-4.600L13 5l7 7-7 7-1.400-1.400 4.600-4.600H5z"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const social=()=>[['linkedin',P.linkedin,'LinkedIn'],['github',P.github,'GitHub'],['cloud',P.gskills,'Google Skills'],['bold',P.bold,'Bold profile'],['x',P.x,'X (Twitter)'],['instagram',P.insta,'Instagram'],['mail','mailto:'+P.email,'Email'],['whatsapp','https://wa.me/'+P.phone.slice(1),'WhatsApp']]
 .map(([i,h,l])=>`<a href="${h}" ${h.startsWith('http')?'target="_blank" rel="noopener"':''} aria-label="${l}" title="${l}">${svg(i)}</a>`).join('');
const pages=[['index.html','Home'],['about.html','About'],['projects.html','Projects'],['skills.html','Skills'],['certifications.html','Certifications'],['contact.html','Contact']];
const cur=location.pathname.split('/').pop()||'index.html';
document.body.insertAdjacentHTML('afterbegin',`<div class="curtain"></div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="cur" id="cur"></div><div class="progress" id="bar"></div><div class="glow" id="glow"></div>
<nav id="nav"><div class="wrap"><a href="index.html" class="logo"><img src="profile.jpg" alt="Balaji Preetham">Balaji Preetham</a>
<ul id="menu">${pages.map(([h,l])=>`<li><a href="${h}" class="${h===cur?'on':''}">${l}</a></li>`).join('')}<li class="navcta"><a class="btn pri" href="Balaji_Preetham_Resume.pdf" download="Balaji_Preetham_Resume.pdf" data-ic="download">Resume</a></li></ul>
<button class="kbtn" id="kbtn" type="button" aria-label="Open command menu">Ctrl K</button><button class="theme" id="theme" type="button"></button><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">☰</button></div></nav>`);
document.body.insertAdjacentHTML('beforeend',`<div class="toast" id="toast" role="status" aria-live="polite"></div><footer><div class="wrap"><div class="fgrid"><a href="index.html" class="logo"><img src="profile.jpg" alt="">Balaji Preetham Danthamala</a>
<ul>${pages.map(([h,l])=>`<li><a href="${h}">${l}</a></li>`).join('')}</ul><div class="social">${social()}</div></div>
<p class="copy">© ${new Date().getFullYear()} Balaji Preetham Danthamala · ${P.location}</p></div></footer><button class="totop" id="top" aria-label="Back to top">↑</button>`);
$$('[data-social]').forEach(e=>e.innerHTML=social());
$$('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',svg(e.dataset.ic)));
/* menu */
$('#burger').onclick=e=>{const o=$('#menu').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
/* scroll */
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.transform=`scaleX(${scrollY/(h.scrollHeight-innerHeight||1)})`;
 $('#nav').classList.toggle('sc',scrollY>20);$('#top').classList.toggle('show',scrollY>600)},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
/* page transitions */
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;
 const u=new URL(a.href,location);if(u.origin===location.origin&&/\.html$/.test(u.pathname)&&!u.hash&&u.pathname!==location.pathname){e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location.href=a.href,520)}});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leave')});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
 if(e.target.dataset.count)count(e.target)}}),{threshold:.15});
$$('.rv,[data-count]').forEach(el=>io.observe(el));
function count(el){const n=+el.dataset.count,s=el.dataset.suffix||'';if(reduce){el.textContent=n+s;return}
 const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}
/* glow, card spotlight + tilt, magnetic buttons */
const gl=$('#glow');if(matchMedia('(pointer:fine)').matches&&!reduce){
 addEventListener('pointermove',e=>{gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
 $$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  if(!c.classList.contains('proj'))c.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*5}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-4px)`});
  c.addEventListener('pointerleave',()=>c.style.transform='')});
 $$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
  b.addEventListener('pointerleave',()=>b.style.transform='')})}
/* typing */
const t=$('#typed');if(t){const w=['deep learning models.','CNN-based image classifiers.','BiLSTM sequence models.','NLP-driven retrieval systems.'];
 if(reduce)t.textContent=w[0];else{let i=0,c=0,d=false;(function k(){const s=w[i];t.textContent=s.slice(0,c);
  if(!d&&c===s.length){d=true;return setTimeout(k,1500)}if(d&&c===0){d=false;i=(i+1)%w.length}c+=d?-1:1;setTimeout(k,d?35:65)})()}}
/* neural net canvas */
const cv=$('#net');if(cv){const cx=cv.getContext('2d');let W,H,pts=[],m={x:-999,y:-999},vis=true;
 const size=()=>{const r=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
  pts=Array.from({length:Math.min(80,W*H/16000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))};
 size();addEventListener('resize',size);const hero=cv.parentElement;
 hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
 hero.addEventListener('pointerleave',()=>m.x=m.y=-999);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 (function draw(){requestAnimationFrame(draw);if(!vis)return;cx.clearRect(0,0,W,H);
  for(const p of pts){if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
   const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*1.2;p.y+=dy/d*1.2}}}
  for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<130){cx.strokeStyle=`rgba(139,124,255,${(1-d/130)*.35})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
   const n=Math.hypot(a.x-m.x,a.y-m.y)<160;cx.fillStyle=n?'#ffb86b':DOT;cx.beginPath();cx.arc(a.x,a.y,n?3:2,0,7);cx.fill()}})()}
/* contact form -> opens email app */
const f=$('#cform');if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
 location.href=`mailto:${P.email}?subject=${encodeURIComponent(d.get('subject')||'Portfolio enquiry')}&body=${encodeURIComponent(d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')')}`});

/* split headings into words */
function split(el){let k=0;(function walk(n,g){[...n.childNodes].forEach(c=>{if(c.nodeType===3){if(!c.textContent.trim())return;
 const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(' ');
  const o=document.createElement('span');o.className='w';const i=document.createElement('i');i.textContent=w;i.style.setProperty('--i',k++);o.append(i);f.append(o)});c.replaceWith(f)}
 else if(c.nodeType===1)walk(c)})})(el)}
$$('h2,.phead h1').forEach(h=>{if(!h.closest('#hero')&&!reduce){h.setAttribute('aria-label',h.textContent);split(h);if(!h.closest('.rv')){h.classList.add('rv','nomv')}}});
/* stagger chips */
$$('.tags').forEach(t=>[...t.children].forEach((s,i)=>s.style.setProperty('--k',i)));
/* timeline progress */
const tls=$$('.tl');if(tls.length)addEventListener('scroll',()=>tls.forEach(t=>{const r=t.getBoundingClientRect();
 t.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.65-r.top)/r.height)))}),{passive:true});
/* cursor ring + photo tilt */
if(matchMedia('(pointer:fine)').matches&&!reduce){const c=$('#cur');let x=0,y=0,tx=0,ty=0;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.classList.add('on');
  c.classList.toggle('big',!!e.target.closest('a,button,.card,input,textarea'))});
 (function l(){x+=(tx-x)*.16;y+=(ty-y)*.16;c.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(l)})();
 $$('.photo').forEach(p=>{const f=$('.frame',p);p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();
  f.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`});
  p.addEventListener('pointerleave',()=>f.style.transform='')})}

/* mobile menu: close on outside tap, Esc, or link click */
{const m=$('#menu'),b=$('#burger'),close=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰'};
 b.addEventListener('click',()=>{b.textContent=m.classList.contains('open')?'✕':'☰'});
 document.addEventListener('click',e=>{if(m.classList.contains('open')&&!e.target.closest('#menu,#burger'))close()});
 addEventListener('keydown',e=>{if(e.key==='Escape')close()});m.addEventListener('click',e=>{if(e.target.closest('a'))close()})}

/* toast, resume download, copy email, cert filters, magnetic social */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2400)};
document.addEventListener('click',async e=>{
 const d=e.target.closest('a[href$=".pdf"][download]');
 if(d){e.preventDefault();toast('Downloading resume…');const name=d.getAttribute('download')||'resume.pdf';
  try{const r=await fetch(d.href);if(!r.ok)throw 0;const u=URL.createObjectURL(await r.blob());const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
  catch(_){const a=document.createElement('a');a.href=d.href;a.download=name;a.target='_blank';document.body.append(a);a.click();a.remove()}return}
 const c=e.target.closest('[data-copy]');
 if(c){try{await navigator.clipboard.writeText(c.dataset.copy);toast(c.dataset.msg||'Email address copied')}catch(_){toast(c.dataset.copy)}return}
 const f=e.target.closest('.filt');
 if(f){$$('.filt').forEach(b=>b.classList.toggle('on',b===f));$$('[data-cat]').forEach(k=>{const show=f.dataset.f==='all'||k.dataset.cat===f.dataset.f;
  k.hidden=!show;if(show){k.classList.remove('refresh');void k.offsetWidth;k.classList.add('refresh')}})}});
if(matchMedia('(pointer:fine)').matches&&!reduce)$$('.social a').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
 b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.3-4}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});

/* ===== theme toggle ===== */
function setTheme(t,save){document.documentElement.dataset.theme=t;try{if(save)localStorage.setItem('bp-theme',t)}catch(e){}readDot();
 const b=$('#theme');b.textContent=t==='light'?'☾':'☀';b.setAttribute('aria-label','Switch to '+(t==='light'?'dark':'light')+' theme')}
const curTheme=()=>document.documentElement.dataset.theme==='light'?'light':'dark';
setTheme(curTheme(),false);
$('#theme').addEventListener('click',()=>{document.documentElement.classList.add('tfade');setTheme(curTheme()==='light'?'dark':'light',true);setTimeout(()=>document.documentElement.classList.remove('tfade'),500)});

/* ===== orbit ring around hero photo ===== */
const hp=$('.hgrid .photo');if(hp)hp.insertAdjacentHTML('afterbegin','<div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div>');

/* ===== parallax ===== */
if(!reduce){let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{document.documentElement.style.setProperty('--sy',Math.min(scrollY,1400));tk=false})},{passive:true})}

/* ===== code terminal ===== */
const codeEl=$('#code');if(codeEl){
 const src=['# engineer.py','class Engineer:','    name = "Balaji Preetham Danthamala"','    degree = "Integrated M.Tech, Software Engineering"','    languages = ["Python", "Java", "JavaScript", "SQL"]','    focus = ["Deep Learning", "NLP", "ML pipelines"]','    projects = {','        "CNN": "Visual Integrity Checker",','        "BiLSTM": "MEDMATE",','        "NLP": "File Query GPT",','    }','    cloud = "AWS CloudFormation (IaC)"','','    def open_to(self):','        return "full-time roles in software and AI engineering"'];
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const hl=s=>s.trim().startsWith('#')?'<tc>'+esc(s)+'</tc>':esc(s).replace(/("[^"]*")/g,'<ts>$1</ts>').replace(/\b(class|def|return)\b/g,'<tk>$1</tk>').replace(/\bself\b/g,'<tv>self</tv>');
 codeEl.innerHTML=src.map(l=>'<span class="cl">'+hl(l)+'</span>').join('');
 const cl=$$('.cl',codeEl);let started=false;
 const play=()=>{if(started)return;started=true;cl.forEach((l,i)=>setTimeout(()=>l.classList.add('on'),reduce?0:i*130))};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){play();o.disconnect()}},{threshold:.35}).observe(codeEl);
 $('#run').addEventListener('click',()=>{const o=$('#out');play();o.innerHTML='';
  const L=['<span class="pr">&gt;&gt;&gt;</span> Engineer().open_to()','<span class="rs">\'full-time roles in software and AI engineering\'</span>','<span class="ok">✔ Executed in 0.01s · let\'s build something together</span>'];
  L.forEach((t,i)=>setTimeout(()=>{o.insertAdjacentHTML('beforeend','<div class="ol">'+t+'</div>')},(reduce?0:cl.length*130+300)+i*550));toast('Running engineer.py…')})}

/* ===== command palette (Ctrl/Cmd + K) ===== */
document.body.insertAdjacentHTML('beforeend','<div class="pal" id="pal" hidden><div class="pal-bg" id="palbg"></div><div class="pal-box" role="dialog" aria-modal="true" aria-label="Command menu"><input id="pq" placeholder="Type a command or page…" autocomplete="off" spellcheck="false"><ul id="pl" role="listbox"></ul><p class="pal-h">↑ ↓ navigate · Enter select · Esc close</p></div></div>');
{const pal=$('#pal'),q=$('#pq'),list=$('#pl');let items=[],sel=0;
 const go=h=>{document.body.classList.add('leave');setTimeout(()=>location.href=h,520)};
 const fire=(h,dl)=>{const a=document.createElement('a');a.href=h;if(dl)a.download=dl;document.body.append(a);a.click();a.remove()};
 const acts=[...pages.map(([h,l])=>({t:'Go to '+l,k:'page navigate',i:'→',r:()=>h===cur?null:go(h)})),
  {t:'Download resume (PDF)',k:'cv pdf download',i:'⬇',r:()=>fire('Balaji_Preetham_Resume.pdf','Balaji_Preetham_Resume.pdf')},
  {t:'Copy email address',k:'mail contact',i:'✉',r:async()=>{try{await navigator.clipboard.writeText(P.email);toast('Email address copied')}catch(_){toast(P.email)}}},
  {t:'Toggle light / dark theme',k:'theme appearance',i:'◐',r:()=>$('#theme').click()},
  ...[['Google Skills',P.gskills],['GitHub',P.github],['LinkedIn',P.linkedin],['Bold profile',P.bold],['X (Twitter)',P.x],['Instagram',P.insta],['Microsoft Learn',P.msft],['Cisco (Credly)',P.credly]].map(([n,u])=>({t:'Open '+n,k:'profile social link',i:'↗',r:()=>window.open(u,'_blank','noopener')}))];
 const draw=()=>{const v=q.value.trim().toLowerCase();items=acts.filter(a=>!v||(a.t+' '+a.k).toLowerCase().includes(v));sel=Math.min(sel,Math.max(items.length-1,0));
  list.innerHTML=items.length?items.map((a,i)=>`<li role="option" class="${i===sel?'on':''}" data-i="${i}"><b>${a.i}</b><span>${a.t}</span></li>`).join(''):'<li class="none">No matching command</li>'};
 const open=()=>{pal.hidden=false;q.value='';sel=0;draw();requestAnimationFrame(()=>{pal.classList.add('show');q.focus()})};
 const close=()=>{pal.classList.remove('show');setTimeout(()=>pal.hidden=true,250)};
 const run=i=>{const a=items[i];if(!a)return;close();setTimeout(a.r,120)};
 $('#kbtn').addEventListener('click',open);$('#palbg').addEventListener('click',close);
 q.addEventListener('input',()=>{sel=0;draw()});
 list.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li)run(+li.dataset.i)});
 list.addEventListener('pointermove',e=>{const li=e.target.closest('li[data-i]');if(li&&+li.dataset.i!==sel){sel=+li.dataset.i;draw()}});
 addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?open():close();return}
  if(pal.hidden)return;
  if(e.key==='Escape')close();
  else if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%items.length;draw()}
  else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+items.length)%items.length;draw()}
  else if(e.key==='Enter'){e.preventDefault();run(sel)}})}

/* ===== intro loader (first visit per session, home page only) ===== */
{let seen=false;try{seen=sessionStorage.getItem('bp-intro')==='1'}catch(e){}
 if(!reduce&&!seen&&cur==='index.html'){document.documentElement.classList.add('pre-on');
  document.body.insertAdjacentHTML('afterbegin','<div class="pre" id="pre"><div class="pre-in"><b>BP<span>.</span></b><div class="pre-bar"><i id="prb"></i></div><small id="prp">0%</small></div></div>');
  const t0=performance.now(),D=1150;(function f(t){const p=Math.min((t-t0)/D,1),e=1-Math.pow(1-p,2.2),n=Math.round(e*100);
   $('#prb').style.width=n+'%';$('#prp').textContent=n+'%';
   if(p<1)requestAnimationFrame(f);else{$('#pre').classList.add('done');document.documentElement.classList.remove('pre-on');try{sessionStorage.setItem('bp-intro','1')}catch(e){}setTimeout(()=>$('#pre')&&$('#pre').remove(),900)}})(t0)}}
