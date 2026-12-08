/* Credential data: edit here to add or change certificates */
const CATS={cloud:'Cloud & DevOps',ai:'AI & ML',analytics:'Analytics & Marketing',edge:'Edge AI & Simulation',sim:'Job Simulations',pro:'Professional & Community'};
const CERTS=[
{c:'cloud',iss:'AWS',m:'A',col:'#ff9900',t:'AWS Developer Associate: AWS CloudFormation',d:'Infrastructure as code (IaC) and cloud deployment workflows.',lk:'https://skillsoft.digitalbadges.skillsoft.com/24010a5a-aa73-42b5-ac4e-2b70dc13733c#acc.X8VTWGCj',tag:'Digital badge'},
{c:'cloud',cl:'Cloud & IT Admin',iss:'Google Skillshop',m:'G',col:'#4285f4',t:'Advanced Premium IT Admin Features',d:'Advanced administration features.',lk:'https://skillshop.exceedlms.com/student/award/HiX18JptcN8JFsopRX8tkJaJ',tag:'Skillshop award'},
{c:'ai',iss:'Microsoft & LinkedIn',m:'M',col:'#00a4ef',t:'Career Essentials in Generative AI',d:'Generative AI foundations, prompt engineering and productivity skills.',lk:'https://www.linkedin.com/learning/certificates/652bcc9a10b8fb4947776d61a2e04d5b764367ae3afe389cb23a39ff757212ad?contentTrackingId=bD5oncaIQhiBakwCL6ZynQ%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product',tag:'LinkedIn Learning'},
{c:'ai',iss:'Google Cloud Skills Boost',m:'G',col:'#4285f4',t:'Introduction to Large Language Models',d:'LLM fundamentals, use cases and prompt tuning.',id:'9235800',lk:'https://www.skills.google/public_profiles/21367486-2cab-4f42-9a11-34d364fd7f3b/badges/9235800?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share',tag:'Skill badge'},
{c:'ai',iss:'Google Cloud Skills Boost',m:'G',col:'#4285f4',t:'Responsible AI: Applying AI Principles with Google Cloud',d:'Applying responsible AI principles in practice.',lk:'https://www.skills.google/public_profiles/21367486-2cab-4f42-9a11-34d364fd7f3b/badges/9235970?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share',tag:'Skill badge'},
{c:'analytics',iss:'Google Analytics Academy',m:'G',col:'#f57c00',t:'Advanced Google Analytics',d:'Certificate of Completion.',date:'Expires May 30, 2027',img:'certs/ga-advanced.jpg'},
{c:'analytics',iss:'Google Analytics Academy',m:'G',col:'#8bc34a',t:'Google Analytics for Power Users',d:'Certificate of Completion.',date:'Expires May 30, 2027',img:'certs/ga-power-users.jpg'},
{c:'analytics',iss:'Google Analytics Academy',m:'G',col:'#616161',t:'Getting Started with Google Analytics 360',d:'Certificate of Completion.',date:'Expires May 30, 2027',img:'certs/ga-360.jpg'},
{c:'analytics',iss:'Google Analytics Academy',m:'G',col:'#42a5f5',t:'Google Tag Manager Fundamentals',d:'Certificate of Completion.',date:'Expires May 30, 2027',img:'certs/gtm-fundamentals.jpg'},
{c:'analytics',iss:'Google Skillshop',m:'G',col:'#4285f4',t:'Google Ads: Measurement Certification',d:'Conversion tracking and campaign measurement.',date:'May 27, 2024 – May 27, 2025',lk:'https://skillshop.credential.net/d4b1073e-c62a-4a75-a124-5596e98ebd1b#acc.zvYIfGmn',tag:'Credential'},
{c:'analytics',iss:'Google Play Academy',m:'G',col:'#34a853',t:'Google Play Academy: Store Listing Certificate',d:'App store listing optimisation on Google Play.',date:'May 30, 2024 – May 30, 2027',id:'105083542',lk:'https://www.credential.net/d16030cd-44a5-4fac-8c16-f6cf1409d875#acc.Z4SEfy2V',tag:'Credential'},
{c:'edge',iss:'NVIDIA',m:'N',col:'#76b900',t:'Building Video AI Applications at the Edge on Jetson Nano',d:'Edge inference and video analytics pipelines.',id:'dFOUzTQ8RwumMCqknex6Lg',lk:'https://learn.nvidia.com/certificates?id=dFOUzTQ8RwumMCqknex6Lg',tag:'Workshop'},
{c:'edge',iss:'NVIDIA',m:'N',col:'#76b900',t:'Develop, Customize, and Publish in Omniverse with Extensions',d:'Omniverse extensions for simulation and visualisation.',id:'xlMAvBO1TuejgvCPmxfjZQ',lk:'https://learn.nvidia.com/certificates?id=xlMAvBO1TuejgvCPmxfjZQ',tag:'Workshop'},
{c:'sim',iss:'Walmart USA · Forage',m:'W',col:'#0071ce',t:'Advanced Software Engineering Job Simulation',d:'Practical software engineering tasks completed on Forage.',id:'aQCMsCJjFbLnAQSER',lk:'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Walmart%20USA/oX6f9BbCL9kJDJzfg_Walmart%20USA_KAunyMDATCPdxP3M8_1717078757199_completion_certificate.pdf',lkl:'Open certificate',tag:'Job simulation'},
{c:'sim',iss:'Accenture North America · Forage',m:'A',col:'#a100ff',t:'Project Management Job Simulation',d:'Project management tasks completed on Forage.',id:'6QA5CFuzrX5WR7GdH',lk:'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/tHFz7Bfjmh35DXQv6_Accenture%20North%20America_KAunyMDATCPdxP3M8_1717077824773_completion_certificate.pdf',lkl:'Open certificate',tag:'Job simulation'},
{c:'sim',iss:'J.P. Morgan · Forage',m:'J',col:'#8d6e63',t:'Software Engineering Job Simulation',d:'Software engineering tasks completed on Forage.',id:'nuWbJvykJBuWPost2',lk:'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_KAunyMDATCPdxP3M8_1717076275619_completion_certificate.pdf',lkl:'Open certificate',tag:'Job simulation'},
{c:'sim',iss:'Cognizant · Forage',m:'C',col:'#1a4cd1',t:'Artificial Intelligence Job Simulation',d:'Exploratory data analysis, data modelling, model building and interpretation, ML production and quality assurance.',date:'May 26, 2024',id:'GswxWw8H47LcwC34u',img:'certs/cognizant-ai.jpg',tag:'Job simulation'},
{c:'pro',iss:'TCS iON',m:'T',col:'#e91e8c',t:'Communication Skills',d:'Verbal and non-verbal communication, barriers and effective communication.',date:'May 29, 2024',id:'91306-26374975-1016',img:'certs/tcs-ion-communication.jpg',tag:'Certificate of Achievement'},
{c:'pro',iss:'Infosys Springboard',m:'I',col:'#007cc3',t:'Infosys Springboard Young Industry Enthusiast: Capital Markets',d:'Program completion certificate.',date:'May 27, 2024',img:'certs/infosys-capital-markets.jpg',tag:'Program completion'},
{c:'pro',iss:'CSI Chapter · VIT-AP',m:'C',col:'#7c4dff',t:'CSI SPM: CSI Chapter VIT-AP',d:'Participation with the CSI Chapter at VIT-AP University.',lk:'https://certificate.givemycertificate.com/c/def10c25-547a-468d-b3e1-c33159e24dcc',tag:'Certificate'},
{c:'pro',iss:'CSI Chapter · VIT-AP',m:'C',col:'#7c4dff',t:'Certificate of Appreciation for SPM: CSI Chapter VIT-AP',d:'Recognition from the CSI Chapter at VIT-AP University.',lk:'https://credsverse.com/credentials/d1e5e1dd-2de6-427a-a624-eeceabd0546a?preview=1',tag:'Appreciation'}
];
(function(){
const grid=$('#cgrid');if(!grid)return;
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const esc=s=>s.replace(/&/g,'&amp;');
grid.innerHTML=CERTS.map((x,i)=>`<article class="card cert2 rv" data-k="${x.c}" data-q="${(x.t+' '+x.iss+' '+(x.id||'')+' '+CATS[x.c]).toLowerCase()}" style="--dl:${(i%3)*.07}s">
 <div class="ch"><span class="mono" style="--c:${x.col}">${x.m}</span><div><small class="iss">${esc(x.iss)}</small><span class="cat">${x.cl||CATS[x.c]}</span></div>${x.tag?`<em class="tg">${x.tag}</em>`:''}</div>
 <h3>${esc(x.t)}</h3><p>${x.d}</p>${x.date?`<span class="date">${x.date}</span>`:''}
 ${x.id?`<div class="cid"><span>ID</span><code>${x.id}</code><button type="button" data-copy="${x.id}" data-msg="Credential ID copied" aria-label="Copy credential ID">${ic('copy')}</button></div>`:''}
 <div class="cb">${x.img?`<button class="btn sm pri" type="button" data-view="${i}" data-ic="arrow">View certificate</button>`:''}${x.lk?`<a class="btn sm${x.img?'':' pri'}" href="${x.lk}" target="_blank" rel="noopener" data-ic="arrow">${x.lkl||'Verify credential'}</a>`:''}</div></article>`).join('');
$$('[data-ic]',grid).forEach(e=>e.insertAdjacentHTML('beforeend',' '+svgI(e.dataset.ic)));
function svgI(n){return `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px;fill:currentColor;margin-left:6px">${IC[n]}</svg>`}
const cards=$$('.cert2',grid);cards.forEach(c=>{io.observe(c);c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
/* filters + search */
let cat='all',q='';const cnt=$('#ccount');
const counts={all:CERTS.length};CERTS.forEach(x=>counts[x.c]=(counts[x.c]||0)+1);
$('#cfilters').innerHTML=[['all','All'],...Object.entries(CATS)].map(([k,l],i)=>`<button type="button" class="cfilt${i?'':' on'}" data-f="${k}">${l} <span>${counts[k]||0}</span></button>`).join('');
function apply(){let n=0;cards.forEach(c=>{const ok=(cat==='all'||c.dataset.k===cat)&&(!q||c.dataset.q.includes(q));c.hidden=!ok;if(ok){n++;c.classList.remove('refresh');void c.offsetWidth;c.classList.add('refresh')}});
 cnt.textContent=`Showing ${n} of ${CERTS.length} credentials`;$('#cnone').hidden=n>0}
$('#cfilters').addEventListener('click',e=>{const b=e.target.closest('.cfilt');if(!b)return;$$('.cfilt').forEach(x=>x.classList.toggle('on',x===b));cat=b.dataset.f;apply()});
$('#cq').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();apply()});apply();
/* lightbox */
const withImg=CERTS.map((x,i)=>x.img?i:-1).filter(i=>i>=0);let cur=0;
document.body.insertAdjacentHTML('beforeend',`<div class="lb" id="lb" hidden><div class="lb-bg" data-x></div><figure class="lb-box"><button class="lb-x" data-x aria-label="Close">✕</button><button class="lb-n lb-p" id="lbp" aria-label="Previous">‹</button><img id="lbi" alt=""><button class="lb-n lb-nx" id="lbn" aria-label="Next">›</button><figcaption><b id="lbt"></b><span id="lbs"></span><a class="btn sm" id="lbo" target="_blank" rel="noopener">Open full size</a></figcaption></figure></div>`);
const lb=$('#lb');
function show(i){cur=i;const x=CERTS[i];$('#lbi').src=x.img;$('#lbi').alt=x.t+' certificate';$('#lbt').textContent=x.t;$('#lbs').textContent=x.iss+(x.date?' · '+x.date:'');$('#lbo').href=x.img}
const open=i=>{show(i);lb.hidden=false;requestAnimationFrame(()=>lb.classList.add('show'))};
const close=()=>{lb.classList.remove('show');setTimeout(()=>lb.hidden=true,260)};
const step=d=>{const p=withImg.indexOf(cur);show(withImg[(p+d+withImg.length)%withImg.length])};
grid.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)open(+b.dataset.view)});
lb.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});$('#lbp').onclick=()=>step(-1);$('#lbn').onclick=()=>step(1);
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
})();
