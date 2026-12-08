/* Portfolio assistant: English-only, high-intelligence feel, live fuzzy autocomplete while typing,
   strong typo correction, respectful greetings, basic-to-hard Q&A, and actionable tasks. */
(()=>{
const EP=(window.CHATBOT_CONFIG||{}).endpoint||"",EMAIL="balajipreethamdbp@gmail.com",PHONE="+91 89194 42842",GITHUB="https://github.com/BALAJIPREETHAM",LINKEDIN="https://linkedin.com/in/danthamala-balaji-preetham-2502a7234";
const $=s=>document.querySelector(s),LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

const KB=`Balaji Preetham Danthamala: Integrated M.Tech in Software Engineering graduate, VIT-AP University, Amaravati (Sept 2026). Intermediate (MPC) from Narayana Junior College, Hyderabad (March 2021); 10th class in Andhra Pradesh. Core stack: Python, Java, SQL, HTML5, CSS3, JavaScript (ES6+). AI/ML focus: applied ML, NLP, CNN, BiLSTM, Pandas, NumPy, data preprocessing, feature engineering, model evaluation. Cloud & DevOps: Firebase (Hosting, Realtime Database, Auth), AWS CloudFormation, CI/CD basics. CS Fundamentals: OOP, Data Structures & Algorithms, DBMS, Operating Systems. Internship: AI with Python Intern at Coincent.ai (May–July 2024, hybrid)—built supervised classification and unsupervised clustering models, handled preprocessing, feature engineering, and iterative release-cycle updates. Projects: (1) File Query GPT — NLP intent detection & semantic search over files; (2) Visual Integrity Checker — CNN model to detect AI-generated images; (3) MEDMATE — BiLSTM session-based medical recommender; (4) Developer Portfolio — framework-free dynamic web app on Firebase Hosting with Realtime Database, Firebase Auth, 30-day visitor analytics, Canvas particle network, and interactive chatbot. Credentials: 21 verified certifications incl. Google Analytics 360, Google Analytics Advanced, GTM Fundamentals, Cognizant AI, Infosys Capital Markets, TCS iON Communication, plus Google Skills, Microsoft Learn, and Cisco badges. Communities: CSI Club, Google Developers Group (GDG), Google Cloud Skills Boost. Open to full-time roles in Software Engineering, Machine Learning, and AI Engineering. Contact: ${EMAIL}, Phone/WhatsApp: ${PHONE}, GitHub: ${GITHUB}, LinkedIn: ${LINKEDIN}.`;

const SYS=`You are Balaji Preetham's respectful, intelligent, and warm portfolio assistant. Reply in clear, polite English only. Use ONLY these verified facts about Balaji: ${KB} Never invent facts; if something isn't listed, say so respectfully and offer to draft an email to Balaji.`;

const PAGES={skills:"skills.html",project:"projects.html",about:"about.html",cert:"certifications.html",contact:"contact.html",home:"index.html",visitor:"visitors.html",edu:"about.html",exp:"about.html",strengths:"about.html",resume:"contact.html",methodology:"projects.html",filequery:"projects.html",visual:"projects.html",medmate:"projects.html",portfolio:"projects.html",clubs:"about.html",personal:"about.html"};

/* ---------- UI ---------- */
const css=`
.cbot{position:fixed;right:calc(max(18px,env(safe-area-inset-right)) - 8px);bottom:calc(max(18px,env(safe-area-inset-bottom)) + 62px);z-index:60;font-family:var(--b,system-ui)}
.cbot *{box-sizing:border-box}.cbot[hidden]{display:none}
.cb-f{width:64px;height:64px;border:0;border-radius:50%;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--g,linear-gradient(120deg,#8b7cff,#ffb86b));box-shadow:0 10px 30px rgba(139,124,255,.45);display:grid;place-items:center;animation:cbfloat 3.2s ease-in-out infinite;position:relative;transition:transform .25s;will-change:transform}
.cb-f:hover{transform:scale(1.1) rotate(-4deg)}.cb-f:focus-visible{outline:3px solid var(--w,#ffb86b);outline-offset:3px}
.cb-f::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--a,#8b7cff);opacity:0;animation:cbping 2.8s ease-out infinite}
.cb-f svg{width:42px;height:42px}.cb-eye{transform-origin:center;transform-box:fill-box;animation:cbblink 4s infinite}.cb-ant{transform-origin:21px 8px;animation:cbwag 2.4s ease-in-out infinite}
.cbot.min{right:calc(max(18px,env(safe-area-inset-right)) + 7px)}.cbot.min .cb-f{width:34px;height:34px;opacity:.75;animation:none}.cbot.min .cb-f svg{width:22px;height:22px}.cbot.min .cb-f::after{display:none}
.cb-hint{position:absolute;right:4px;bottom:76px;width:max-content;max-width:230px;padding:11px 32px 11px 14px;border-radius:16px 16px 4px 16px;background:var(--s1,#0d0f1c);color:var(--text,#eee);border:1px solid var(--line,#23284a);box-shadow:0 12px 30px rgba(0,0,0,.35);font-size:14px;opacity:0;transform:translateY(10px) scale(.95);pointer-events:none;transition:.4s}
.cb-hint.show{opacity:1;transform:none;pointer-events:auto}.cb-hint b{cursor:pointer}
.cb-x{position:absolute;top:4px;right:6px;border:0;background:none;color:var(--muted,#9a9fc4);font-size:18px;cursor:pointer;line-height:1;padding:4px}
.cb-p{position:absolute;right:0;bottom:78px;width:min(395px,calc(100vw - 28px));height:min(590px,calc(100vh - 185px));display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:var(--s1,#0d0f1c);color:var(--text,#eee);border:1px solid var(--line,#23284a);box-shadow:0 24px 70px rgba(0,0,0,.5);transform-origin:bottom right;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),opacity .25s,visibility .35s;contain:layout paint}
.cb-p[hidden]{display:flex;opacity:0;transform:scale(.6) translateY(30px);pointer-events:none;visibility:hidden}
.cb-h{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;align-items:center;gap:10px;padding:14px 14px 14px 16px;background:var(--g,linear-gradient(120deg,#8b7cff,#ffb86b));color:#10112a}
.cb-h b{font:700 15px var(--d,system-ui);display:block}.cb-h small{font-size:12px;opacity:.85}.cb-h span{flex:1}
.cb-h button{border:0;background:rgba(255,255,255,.35);color:#10112a;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:16px;transition:.2s}.cb-h button:hover{background:rgba(255,255,255,.65)}
.cb-m{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;contain:layout style}
.cb-b{max-width:88%;padding:10px 14px;border-radius:16px;font-size:14px;line-height:1.5;animation:cbpop .35s cubic-bezier(.2,.9,.3,1.3);word-wrap:break-word}
.cb-b.bot{align-self:flex-start;background:var(--s2,#141830);border-bottom-left-radius:4px}.cb-b.me{align-self:flex-end;background:var(--a,#8b7cff);color:#fff;border-bottom-right-radius:4px}
.cb-b a{color:var(--w,#ffb86b)}.cb-b pre{white-space:pre-wrap;font:inherit;margin:6px 0 0;padding:10px;border-radius:10px;background:rgba(0,0,0,.25)}
.cb-a{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
.cb-ty{display:flex;gap:4px;padding:12px 14px}.cb-ty i{width:7px;height:7px;border-radius:50%;background:var(--muted,#9a9fc4);animation:cbdot 1s infinite}.cb-ty i:nth-child(2){animation-delay:.15s}.cb-ty i:nth-child(3){animation-delay:.3s}
.cb-q{display:flex;gap:6px;padding:0 12px 8px;overflow-x:auto;scrollbar-width:none}.cb-q::-webkit-scrollbar{display:none}
.cb-c{flex:none;padding:7px 12px;border-radius:999px;border:1px solid var(--line,#23284a);background:transparent;color:var(--text,#eee);font:inherit;font-size:12.5px;cursor:pointer;transition:.2s}.cb-c:hover{border-color:var(--a,#8b7cff);background:var(--s2,#141830);transform:translateY(-2px)}
.cb-ac{margin:0 12px 6px;border:1px solid var(--line,#23284a);border-radius:14px;background:var(--bg,#05060b);overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.cb-ac[hidden]{display:none}
.cb-ac button{display:flex;align-items:center;gap:8px;width:100%;padding:9px 12px;border:0;border-bottom:1px solid var(--line,#23284a);background:transparent;color:var(--text,#eee);font:inherit;font-size:13px;text-align:left;cursor:pointer;transition:.15s}
.cb-ac button:last-child{border-bottom:0}
.cb-ac button:hover,.cb-ac button.act{background:var(--s2,#141830);color:var(--w,#ffb86b)}
.cb-ac small{margin-left:auto;opacity:.55;font-size:11px}
.cb-i{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line,#23284a)}
.cb-i input{flex:1;min-width:0;padding:11px 14px;border-radius:999px;border:1px solid var(--line,#23284a);background:var(--bg,#05060b);color:var(--text,#eee);font:inherit;font-size:14.5px}.cb-i input:focus{outline:2px solid var(--a,#8b7cff);border-color:transparent}
.cb-i button{width:42px;height:42px;border:0;border-radius:50%;background:var(--a,#8b7cff);color:#fff;cursor:pointer;font-size:18px;transition:.2s}.cb-i button:hover{transform:scale(1.08) rotate(-12deg)}
@keyframes cbfloat{50%{transform:translateY(-7px)}}@keyframes cbping{0%{transform:scale(.9);opacity:.7}100%{transform:scale(1.5);opacity:0}}
@keyframes cbblink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}@keyframes cbwag{50%{transform:rotate(14deg)}}
@keyframes cbpop{from{opacity:0;transform:translateY(10px) scale(.92)}}@keyframes cbdot{50%{transform:translateY(-5px);opacity:.4}}
.cbot.l .cb-p{right:auto;left:0;transform-origin:bottom left}.cbot.t .cb-p{bottom:auto;top:78px;transform-origin:top right}.cbot.t.l .cb-p{transform-origin:top left}.cbot.t .cb-hint{bottom:auto;top:76px}.cbot.l .cb-hint{right:auto;left:4px}.cbot.dragging .cb-f{animation:none;cursor:grabbing;transform:scale(1.1)}.cbot.dragging .cb-f::after{display:none}.cb-p{translate:0 0}.cbot.open .cb-f{animation:none}.cbot.open .cb-f::after{display:none}.cbot.pz *,.cbot.pz *::after{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.cbot *,.cb-f::after{animation:none!important;transition:none!important}}
@media(max-width:700px){.cb-p{bottom:74px}}`;

const bot=`<svg viewBox="0 0 42 42" aria-hidden="true"><g class="cb-ant"><line x1="21" y1="8" x2="21" y2="3" stroke="#10112a" stroke-width="2" stroke-linecap="round"/><circle cx="21" cy="3" r="2.4" fill="#fff"/></g><rect x="6" y="9" width="30" height="25" rx="11" fill="#fff"/><rect x="2" y="18" width="4" height="8" rx="2" fill="#10112a"/><rect x="36" y="18" width="4" height="8" rx="2" fill="#10112a"/><ellipse class="cb-eye" cx="15" cy="21" rx="3" ry="3.6" fill="#10112a"/><ellipse class="cb-eye" cx="27" cy="21" rx="3" ry="3.6" fill="#10112a"/><circle cx="10.5" cy="27" r="2.3" fill="#ff9db8" opacity=".8"/><circle cx="31.5" cy="27" r="2.3" fill="#ff9db8" opacity=".8"/><path d="M17 28q4 3.5 8 0" stroke="#10112a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;

document.head.insertAdjacentHTML("beforeend",`<style>${css}</style>`);
document.body.insertAdjacentHTML("beforeend",`<div class="cbot${LS.g("bp-cb-min")==="1"?" min":""}" id="cb">
<div class="cb-hint" id="cbh" role="status"><button class="cb-x" id="cbhx" aria-label="Dismiss">×</button><span id="cbht">👋 Hello! Need help? <b id="cbhgo">Ask me</b></span></div>
<div class="cb-p" id="cbp" hidden role="dialog" aria-label="Portfolio assistant"><div class="cb-h"><div style="width:34px">${bot}</div><span><b>Preetham's Assistant</b><small>Smart Search · Instant Answers</small></span><button id="cbrs" aria-label="Reset position" title="Reset position">↺</button><button id="cbmin" aria-label="Hide helper" title="Minimise (you can drag me anywhere)">–</button><button id="cbcl" aria-label="Close chat">×</button></div>
<div class="cb-m" id="cbm" aria-live="polite"></div>
<div class="cb-ac" id="cbac" hidden role="listbox" aria-label="Suggestions"></div>
<div class="cb-q" id="cbq"></div>
<form class="cb-i" id="cbf"><input id="cbin" placeholder="Start typing to see smart suggestions…" autocomplete="off" aria-label="Message"><button aria-label="Send">➤</button></form></div>
<button class="cb-f" id="cbfab" aria-label="Open chat assistant" aria-expanded="false">${bot}</button></div>`);

const root=$("#cb"),P=$("#cbp"),M=$("#cbm"),IN=$("#cbin"),H=$("#cbh"),AC=$("#cbac");
let hist=[],busy=false,greeted=false,flow=null,who=LS.g("bp-cb-name")||(LS.g("bp-name")||"").trim().split(/\s+/)[0]||"",askName=false,last="",acIdx=-1,acList=[];
const nm=()=>who?`, ${who}`:"";
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const sc=()=>requestAnimationFrame(()=>{M.scrollTop=M.scrollHeight});
const timeGreet=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"};

function say(h,sender="bot",acts){
  const d=document.createElement("div");d.className="cb-b "+sender;d.innerHTML=sender==="me"?esc(h):h;
  if(acts&&acts.length){const a=document.createElement("div");a.className="cb-a";acts.forEach(([t,f])=>{const b=document.createElement("button");b.className="cb-c";b.type="button";b.textContent=t;b.onclick=f;a.append(b)});d.append(a)}
  M.append(d);sc();return d;
}
const typing=()=>{const d=document.createElement("div");d.className="cb-b bot cb-ty";d.innerHTML="<i></i><i></i><i></i>";M.append(d);sc();return d};
const go=k=>{const u=PAGES[k];if(!u)return;say(`Certainly! Opening <a href="${u}">${u.replace(".html","")}</a> for you…`);setTimeout(()=>location.href=u,800)};
const copyText=(val,label)=>navigator.clipboard.writeText(val).then(()=>say(`${label} has been copied to your clipboard ✅`),()=>say(`Here is the ${label}: <b>${esc(val)}</b>`));

/* ---------- Rich Search Catalog (32+ prompts for live autocomplete) ---------- */
const CATALOG=[
  ["⭐ Why should we hire Balaji?","why hire strengths standout value", "Career"],
  ["🛠 What are Balaji's technical skills?","skills tech stack python java sql web firebase aws", "Skills"],
  ["📁 Tell me about his featured projects","projects built work portfolio", "Projects"],
  ["🔍 How does File Query GPT work?","file query gpt nlp semantic search intent", "Project"],
  ["🖼️ Tell me about Visual Integrity Checker","visual integrity checker cnn ai generated fake image", "Project"],
  ["🩺 How does MEDMATE work?","medmate bilstm medical recommender healthcare", "Project"],
  ["🌐 How was this portfolio website built?","portfolio website firebase dynamic analytics chatbot", "Project"],
  ["🏢 Tell me about his Coincent.ai internship","internship experience coincent ai python work", "Experience"],
  ["🎓 What is his education background?","education degree vit ap mtech narayana intermediate college", "Education"],
  ["🏆 What certifications does he hold?","certifications credentials badges 21 google analytics cognizant infosys cisco", "Credentials"],
  ["⚙️ What is his ML engineering methodology?","methodology pipeline workflow model training approach", "Technical"],
  ["👥 What clubs and communities is he part of?","clubs community csi gdg google developer skills boost", "Community"],
  ["👤 Tell me about his personal background & work style","personal background hobbies hometown work style andhra telangana", "Personal"],
  ["📄 Download Balaji's résumé (PDF)","resume cv download pdf", "Action"],
  ["✉️ Draft a professional email to Balaji","write draft compose email message", "Action"],
  ["📋 Copy Balaji's email address","copy email mail address", "Action"],
  ["📋 Copy Balaji's phone number","copy phone number whatsapp", "Action"],
  ["📞 How can I contact Balaji?","contact phone email linkedin github reach", "Contact"],
  ["📅 Is Balaji available for interviews?","availability interview schedule meeting free week", "Hiring"],
  ["💼 Discuss a full-time job opportunity","job opportunity hire hiring role position", "Hiring"],
  ["🤝 Propose a project collaboration","project collaboration partner freelance", "Hiring"],
  ["💰 Salary, notice period & relocation","salary ctc compensation notice period relocation remote", "HR"],
  ["🚀 Is he a fresher or experienced?","fresher entry level years experience", "HR"],
  ["🤝 How does he handle teamwork & leadership?","teamwork team player leadership collaborate", "HR"],
  ["⚡ How does he handle pressure & learning?","pressure deadline fast learner adapt", "HR"],
  ["🎯 What are his career goals?","career goals future 5 years target role", "HR"],
  ["💻 Can he do full-stack or data science roles?","full stack backend frontend web dev data science", "Roles"],
  ["🔗 Open Balaji's GitHub profile","github source code repo", "Links"],
  ["🔗 Open Balaji's LinkedIn profile","linkedin social profile", "Links"],
  ["🧭 Open Projects page","open projects page navigate", "Navigate"],
  ["🧭 Open Skills page","open skills page navigate", "Navigate"],
  ["🧭 Open Certifications page","open certifications page navigate", "Navigate"],
  ["🧭 Open Contact page","open contact page navigate", "Navigate"]
];

const C={
  JOB:["💼 Hire / Job Role","I'd like to discuss a job opportunity"],
  COL:["🤝 Collaborate","I'd like to propose a project collaboration"],
  SK:["🛠 Core Tech Stack","What are Balaji's technical skills?"],
  PR:["📁 All Projects","Tell me about his featured projects"],
  FQ:["🔍 File Query GPT","How does File Query GPT work?"],
  VI:["🖼️ Visual Integrity Checker","Tell me about Visual Integrity Checker"],
  MM:["🩺 MEDMATE","How does MEDMATE work?"],
  PF:["🌐 This Portfolio","How was this portfolio website built?"],
  EX:["🏢 Coincent.ai Internship","Tell me about his Coincent.ai internship"],
  ED:["🎓 Education & VIT-AP","What is his education background?"],
  CT:["🏆 21 Certifications","What certifications does he hold?"],
  WH:["⭐ Why Hire Balaji?","Why should we hire Balaji?"],
  ME:["⚙️ ML Methodology","What is his ML engineering methodology?"],
  CL:["👥 Clubs & Community","What clubs and communities is he part of?"],
  PS:["👤 Personal & Work Style","Tell me about his personal background & work style"],
  RS:["📄 Download Résumé","Download Balaji's résumé (PDF)"],
  EM:["✉️ Draft an Email","Draft a professional email to Balaji"],
  CN:["📞 Contact Info","How can I contact Balaji?"],
  AV:["📅 Availability","Is Balaji available for interviews?"]
};

const DEF=[C.WH,C.SK,C.PR,C.EX,C.ED,C.CT,C.RS,C.JOB,C.EM,C.CN,C.FQ,C.MM,C.VI,C.PF,C.PS];
const CTX={
  skills:[C.PR,C.ME,C.WH,C.RS],
  project:[C.FQ,C.VI,C.MM,C.PF,C.ME],
  filequery:[C.VI,C.MM,C.SK,C.JOB],
  visual:[C.FQ,C.MM,C.ME,C.JOB],
  medmate:[C.FQ,C.VI,C.EX,C.JOB],
  portfolio:[C.SK,C.PR,C.EM,C.CN],
  about:[C.ED,C.EX,C.CL,C.PS,C.WH],
  edu:[C.EX,C.SK,C.CT,C.RS],
  exp:[C.PR,C.SK,C.WH,C.JOB],
  cert:[C.SK,C.PR,C.RS,C.JOB],
  contact:[C.EM,C.AV,C.RS],
  resume:[C.JOB,C.EM,C.CN],
  strengths:[C.PR,C.EX,C.JOB,C.EM],
  methodology:[C.FQ,C.VI,C.MM,C.SK],
  clubs:[C.EX,C.CT,C.PS,C.WH],
  personal:[C.WH,C.CL,C.JOB,C.EM]
};
const PUR=[["💼 Job opportunity","Job opportunity"],["🤝 Project collaboration","Project collaboration"],["🗓 Interview","Interview"],["🧩 Freelance / contract","Freelance or contract work"],["💬 General enquiry","General enquiry"]];

function sug(list){
  const q=$("#cbq"),f=document.createDocumentFragment();
  (list||DEF).forEach(([t,m])=>{const b=document.createElement("button");b.className="cb-c";b.type="button";b.textContent=t;b.onclick=()=>send(m);f.append(b)});
  q.replaceChildren(f);q.scrollLeft=0;
}
const chips=()=>sug();

const open=o=>{
  P.hidden=!o;if(o)fit();root.classList.toggle('open',o);$("#cbfab").setAttribute("aria-expanded",o);
  H.classList.remove("show");root.classList.remove("min");LS.s("bp-cb-min","0");
  if(o){
    if(!greeted){
      greeted=true;
      if(who){say(`${timeGreet()}, ${esc(who)}! It is wonderful to see you again. Start typing anything—even with typos—and I will suggest and answer right away.`);chips()}
      else{askName=true;say(`${timeGreet()} and welcome to Balaji's portfolio! May I kindly know your name so I can address you properly? <small>(Optional)</small>`);sug([["Skip for now","skip"],C.SK,C.PR,C.RS])}
    }
    setTimeout(()=>IN.focus(),300);
  }
};

/* ---------- Email Drafting Flow ---------- */
const PU={
  job:["Job opportunity discussion","I am writing to discuss a job opportunity that aligns well with your background in software engineering and machine learning."],
  project:["Project collaboration proposal","I am writing to propose a project collaboration and would greatly value your expertise."],
  interview:["Interview scheduling request","I would like to arrange an interview with you and would appreciate your availability."],
  freelance:["Freelance / contract work enquiry","I am interested in engaging you for freelance or contract work."],
  general:["General enquiry","I am getting in touch with you regarding the matter below."]
};
const pk0=t=>!t?null:/job|offer|opportun|hir(e|ing)|recruit|role|position/i.test(t)?"job":/project|collab|partner/i.test(t)?"project":/interview/i.test(t)?"interview":/freelance|contract|gig/i.test(t)?"freelance":/general|enquiry|inquiry/i.test(t)?"general":null;
const pk=t=>pk0(t)||"general";
const EMR=/e-?mail|\bmail\b|draft|compose|reach out|get in touch|message (him|balaji)|discuss|propose|opportunit|collaborat|job offer|hire him|hiring/i;
const AVR=/availab|free (this|next)|are you free|is (he|balaji) free|this week|next week|schedule|book a|meeting|catch up|\bcall\b/i;

function startFlow(c){flow={p:pk0(c)};if(flow.p)ask("subject");else ask("purpose")}
function ask(s){
  flow.step=s;
  if(s==="purpose"){say("Certainly! I would be glad to prepare a professional email to Balaji. First, what is the <b>purpose</b> of your message?");sug(PUR)}
  else if(s==="subject"){say(`Thank you. What <b>subject</b> would you prefer? I suggest: <i>${esc(PU[flow.p][0])}</i>`);sug([["✅ Use suggested","Use suggested"],["Cancel","cancel"]])}
  else if(s==="name"){say("May I have your <b>name</b> (and organisation, if relevant) so Balaji knows who is writing?");sug([["Skip","skip"],["Cancel","cancel"]])}
  else{say("Lastly, would you like to add any <b>details</b> (such as the role, timeline, or a link)? (Optional)");sug([["Skip","skip"],["Cancel","cancel"]])}
}
function step(t){
  const c=fix(t),sk=/^(skip|no|none|nothing)$/i.test(c);
  if(/^(cancel|stop|exit|quit)$/i.test(c)){flow=null;say("Of course, I have cancelled the email draft. Please let me know how else I may assist you.");sug();return}
  const f=flow;
  if(f.step==="purpose"){f.p=pk(c);ask("subject")}
  else if(f.step==="subject"){f.s=/^use suggested$/i.test(c)?PU[f.p][0]:t.slice(0,120);ask("name")}
  else if(f.step==="name"){f.n=sk?"":t.slice(0,80);who=f.n.split(/[ ,]/)[0]||who;ask("details")}
  else{f.d=sk?"":t.slice(0,600);flow=null;build(f)}
}
function build(f){
  const nmx=f.n||"[Your name]";
  const b=`Dear Balaji,\n\nI hope this message finds you well. ${PU[f.p][1]}\n\n${f.d?f.d+"\n\n":""}Would you be available for a brief conversation this week or next to discuss this further? Please suggest a time that suits you.\n\nThank you for your time and consideration.\n\nKind regards,\n${nmx}`;
  say(`Your email is ready${nm()}:<pre><b>To:</b> ${EMAIL}\n<b>Subject:</b> ${esc(f.s)}\n\n${esc(b)}</pre>`,"bot",[
    ["✉️ Open in Mail",()=>location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.s)}&body=${encodeURIComponent(b)}`],
    ["📋 Copy Email",()=>copyText(`To: ${EMAIL}\nSubject: ${f.s}\n\n${b}`,"Email draft")],
    ["Start over",()=>startFlow("")]
  ]);
  say("Simply click <b>Open in Mail</b> to send it to Balaji. Is there anything else I may help you with?");sug();
}

/* ---------- Deep Knowledge Base ---------- */
const A={
  skills:"<b>Core Stack:</b> Python, Java, SQL, HTML5, CSS3, and JavaScript (ES6+).<br><b>AI &amp; ML:</b> Applied Machine Learning, NLP, CNNs, BiLSTMs, Pandas, NumPy, data preprocessing, feature engineering, and model evaluation.<br><b>Cloud &amp; CS:</b> Firebase (Hosting, RTDB, Auth), AWS CloudFormation, CI/CD basics, OOP, Data Structures, DBMS, and OS.",
  project:"Balaji has built 4 featured projects:<br>• <b>File Query GPT</b> — NLP intent detection &amp; semantic search<br>• <b>Visual Integrity Checker</b> — CNN detector for AI-generated images<br>• <b>MEDMATE</b> — BiLSTM session-based medical recommender<br>• <b>Developer Portfolio</b> — Firebase-powered dynamic web app with 30-day visitor analytics &amp; chatbot.<br>Ask about any project for a technical breakdown!",
  filequery:"<b>File Query GPT</b> is an NLP-powered system that lets users query files in natural language. It combines <b>intent detection</b> with <b>semantic search</b> to retrieve relevant information accurately rather than relying on rigid keyword matching.",
  visual:"<b>Visual Integrity Checker</b> uses a <b>Convolutional Neural Network (CNN)</b> architecture trained to inspect spatial image features and distinguish real photographs from AI-generated images.",
  medmate:"<b>MEDMATE</b> is a session-based medical recommendation system powered by a <b>Bidirectional LSTM (BiLSTM)</b> network, capturing sequential dependencies in user sessions to provide context-aware recommendations.",
  portfolio:"This <b>Developer Portfolio</b> is a framework-free dynamic web app built with HTML5, CSS3, and modular ES6+ JavaScript. It runs on <b>Firebase Hosting</b> and integrates <b>Firebase Realtime Database</b> + <b>Firebase Auth</b> for an owner-only 30-day visitor analytics dashboard, a Canvas particle network, command palette (Ctrl/Cmd+K), and this assistant.",
  cert:"Balaji holds <b>21 verified credentials</b>, including Google Analytics 360, Google Analytics Advanced, Google Tag Manager (GTM) Fundamentals, Cognizant AI, Infosys Capital Markets, and TCS iON Communication, plus badges from Google Skills, Microsoft Learn, and Cisco.",
  about:"Balaji Preetham Danthamala is an <b>Integrated M.Tech in Software Engineering</b> graduate from VIT-AP University (Sept 2026). He combines strong software engineering fundamentals (Python, Java, SQL, web) with applied AI/ML experience from his Coincent.ai internship and deep learning projects.",
  edu:"<b>Degree:</b> Integrated M.Tech in Software Engineering, VIT-AP University, Amaravati (Graduated Sept 2026).<br><b>Intermediate:</b> MPC stream at Narayana Junior College, Hyderabad (March 2021).<br><b>Schooling:</b> Completed 10th class in Andhra Pradesh.",
  exp:"Balaji interned as an <b>AI with Python Intern at Coincent.ai</b> (May–July 2024, hybrid). He built supervised classification and unsupervised clustering models using Python, Pandas, and NumPy, handling end-to-end preprocessing, feature engineering, and iterative release-cycle updates.",
  contact:`<b>Email:</b> ${EMAIL}<br><b>Phone / WhatsApp:</b> ${PHONE}<br><b>GitHub:</b> <a href="${GITHUB}" target="_blank" rel="noopener">BALAJIPREETHAM</a><br><b>LinkedIn:</b> <a href="${LINKEDIN}" target="_blank" rel="noopener">Danthamala Balaji Preetham</a>`,
  resume:'Certainly! <a href="Balaji_Preetham_Resume.pdf" download><b>Download Balaji_Preetham_Resume.pdf</b></a>. It covers his M.Tech degree, Coincent.ai internship, projects, and certifications.',
  strengths:"<b>Why hire Balaji?</b><br>1. <b>Full-spectrum foundation:</b> Integrated M.Tech in Software Engineering (Python, Java, SQL, OOP, DBMS, OS).<br>2. <b>Proven AI/ML delivery:</b> Real internship at Coincent.ai plus hands-on CNN, BiLSTM, and NLP projects.<br>3. <b>Production mindset:</b> Builds clean, dependency-free web apps with Firebase, AWS CloudFormation, and CI/CD basics.<br>4. <b>Verified learner:</b> 21 industry credentials from Google, Microsoft, Cisco, Cognizant, and Infosys.",
  methodology:"Balaji follows a structured 3-stage engineering workflow:<br><b>1. Data Analysis &amp; Preprocessing:</b> Exploratory analysis, cleaning, normalization, and pipeline setup.<br><b>2. Feature Engineering &amp; Architecture:</b> Selecting the right model—CNNs for spatial image tasks, BiLSTMs for sequences, NLP pipelines for text.<br><b>3. Training, Validation &amp; Iteration:</b> Metric-driven evaluation and iterative release-style model improvements.",
  clubs:"Balaji is an active member of the <b>Computer Society of India (CSI) Club</b>, <b>Google Developers Group (GDG)</b>, and continuously upskills through <b>Google Cloud Skills Boost</b>.",
  personal:"Balaji is based in India (with academic roots in Andhra Pradesh and Telangana). He has a methodical, problem-solving mindset—he enjoys building practical software from scratch without unnecessary bloat, continuously upskilling across AI/ML and cloud, and collaborating in tech communities like GDG and CSI."
};

const MORE={
  skills:"He also works with Pandas, NumPy, IntersectionObserver, Canvas API, and responsive CSS Grid/Flexbox design systems.",
  project:"All projects follow metric-driven evaluation and clean architecture. You are welcome to inspect his code on <a href='"+GITHUB+"' target='_blank' rel='noopener'>GitHub</a>.",
  filequery:"It focuses on reducing friction when searching unstructured documents by matching user intent rather than exact strings.",
  visual:"It addresses synthetic media verification by analyzing subtle pixel-level artifacts that human eyes often miss.",
  medmate:"Using a BiLSTM lets the model read context in both forward and backward directions across a session for stronger predictions.",
  portfolio:"It also respects <code>prefers-reduced-motion</code>, persists light/dark themes, and exports visitor analytics to CSV.",
  about:"He is currently open to full-time roles in Software Engineering, Machine Learning, and AI Engineering.",
  edu:"Core university coursework covered Data Structures & Algorithms, Operating Systems, DBMS, Web Development, and AI/ML.",
  exp:"His internship emphasized writing maintainable Python pipelines and shipping iterative improvements based on evaluation metrics.",
  cert:"Every credential is verifiable on the issuer's platform—you can search and filter all 21 records on the Certifications page.",
  contact:"You can also click 'Draft an Email' below and I will prepare a ready-to-send message for you.",
  resume:"Would you also like me to draft an interview or outreach email to Balaji?",
  strengths:"If you have a specific role or tech stack in mind, I would be happy to draft a quick email to Balaji so he can share tailored examples.",
  methodology:"This discipline ensures models aren't just accurate in notebooks, but reliable and maintainable in real applications.",
  clubs:"Being active in GDG and CSI keeps him connected with developer best practices and emerging cloud/AI tools.",
  personal:"For personal details such as hobbies, relocation preferences, or notice period, it is best to ask Balaji directly—I can draft a quick email for you."
};

/* ---------- Greetings, Common Questions & Hard HR/Behavioral Q&A ---------- */
const ST=[
  [/^(good morning)\b/i,()=>`Good morning${nm()}! I hope your day is off to a wonderful start. How may I assist you today?`],
  [/^(good afternoon)\b/i,()=>`Good afternoon${nm()}! Thank you for stopping by Balaji's portfolio. How may I help you?`],
  [/^(good evening)\b/i,()=>`Good evening${nm()}! It is a pleasure to welcome you here. What would you like to explore?`],
  [/^(good night)\b/i,()=>`Good night${nm()}! Thank you for visiting Balaji's portfolio. Wishing you a restful evening—feel free to return anytime.`],
  [/^(hi+|hii+|hey+|hello+|yo|greetings|heya|hlo)(\s+(there|balaji|bot|assistant|preetham|sir|friend))?[\s!.,]*$/i,()=>`${timeGreet()}${nm()}! Welcome to Balaji's portfolio. It is a pleasure to assist you—start typing anything or pick a topic below.`],
  [/nice to meet you|pleasure to meet|glad to meet/i,()=>`The pleasure is entirely mine${nm()}! Please let me know how I can help you learn about Balaji's work.`],
  [/how are (you|u)|how'?s it going|how do you do|how is your day|how'?s your day|hope you'?re well|you doing (ok|good|well)/i,()=>`I am doing wonderfully, thank you so much for asking${nm()}! I hope you are having a great day as well. How may I assist you?`],
  [/what'?s up|wassup|sup\b/i,()=>`All is well here${nm()}, thank you! I am ready to help you explore Balaji's skills, projects, or experience. What can I show you?`],
  [/what time is it|current time|tell me the time/i,()=>`According to your device, the current time is <b>${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</b>. How else may I help you?`],
  [/what('?s| is) (the )?(date|day)|today'?s date/i,()=>`Today is <b>${new Date().toLocaleDateString([],{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</b>. What would you like to explore on the portfolio?`],
  [/who (made|built|created|coded|developed) you/i,()=>`I was built by <b>Balaji Preetham</b> as part of his framework-free, Firebase-powered Developer Portfolio! Would you like to know how the site was engineered?`],
  [/who are you|your name|are you (a )?(bot|ai|human|real|balaji)/i,()=>"I am Preetham's virtual assistant—an automated helper built right into this portfolio. I know Balaji's background thoroughly and would be honoured to help you connect with him."],
  [/what are you doing|what'?re you up to|what do you do/i,()=>"I am here at your service on Balaji's behalf—answering questions about his work, opening pages, copying contact details, and drafting professional emails."],
  [/you are (awesome|great|smart|cool|helpful|nice|good|cute)|good job|well done|love this (site|portfolio|bot)/i,()=>`Thank you so much for the kind words${nm()}! Balaji will be delighted to hear that. Is there anything else I can assist you with?`],
  [/tell me a joke|make me laugh|joke/i,()=>"Why do programmers prefer dark mode? Because light attracts bugs! 😄 Now, shall we take a look at Balaji's bug-free projects?"],
  [/^(thanks?|thank you|thx|ty|tq|appreciate it)\b|thank you/i,()=>`You are most welcome${nm()}! It is my pleasure to help. Please let me know if there is anything else you need.`],
  [/^(bye|goodbye|see you|cya|take care|have a (good|great|nice) day)/i,()=>`Thank you very much for visiting${nm()}! Wishing you a wonderful day ahead, and please feel free to reach out to Balaji anytime.`],
  [/^(ok(ay)?|cool|nice|great|awesome|good|fine|wow|sure|alright|got it|understood)[\s!.]*$/i,()=>`I am glad to hear that${nm()}! Would you like to explore his projects, download his résumé, or send him a quick email?`],
  [/^(sorry|my bad|apologies)/i,()=>"No apologies needed at all! Take your time—how may I assist you?"],
  [/^(help|what can you do|menu|options|recommend|search)/i,()=>"I would be glad to help! Here is what I can do:<br>• <b>Smart suggestions as you type</b> (even with spelling mistakes)<br>• Answer <b>basic to hard</b> questions about Balaji's skills, projects, ML methodology, and experience<br>• <b>Open any page</b>, <b>download résumé</b>, <b>copy email/phone</b>, or <b>draft an email</b> to Balaji."],
  [/fresher|entry.?level|years of experience|how much experience/i,()=>"Balaji is a recent <b>Integrated M.Tech in Software Engineering (Sept 2026)</b> graduate with hands-on industry experience from his <b>AI with Python Internship at Coincent.ai</b>, 4 end-to-end engineering projects, and 21 verified credentials—making him well-prepared to contribute immediately in full-time roles.",1],
  [/teamwork|team player|collaborat|work with others|leadership/i,()=>"Balaji thrives in collaborative environments—he worked in a hybrid engineering setting at Coincent.ai and actively participates in developer communities like <b>Google Developers Group (GDG)</b> and the <b>CSI Club</b>."],
  [/pressure|deadline|fast learner|adapt|learn new/i,()=>"Balaji is a methodical and fast learner—evidenced by his 21 verified credentials across Google, Microsoft, Cisco, Cognizant, and Infosys, as well as his ability to build full applications from scratch (like this Firebase-powered portfolio) without relying on heavy frameworks."],
  [/salary|ctc|compensation|expected pay|notice period|relocat|remote|work from home|rate|budget/i,()=>"Details such as compensation, notice period, and relocation or remote flexibility are best discussed directly with Balaji. I would be happy to draft a brief email to him for you.",1],
  [/weakness|challenge|difficult|mistake|fail|conflict/i,()=>"Balaji approaches difficult challenges systematically—breaking them down into data analysis, architecture selection, and metric-driven iteration. For a detailed behavioral example, I recommend speaking with him directly—shall I prepare an email?",1],
  [/goal|future|5 years|five years|career plan|looking for|target role/i,()=>"Balaji is actively seeking <b>full-time roles in Software Engineering, Machine Learning, and AI Engineering</b> where he can build scalable systems and applied AI products.",1],
  [/full.?stack|backend|frontend|web dev|data scien/i,()=>"Yes! Balaji is versatile across <b>Software Engineering</b> (Python, Java, SQL, HTML/CSS/JS, Firebase) and <b>AI/ML</b> (NLP, CNN, BiLSTM, Pandas, NumPy). He engineered this entire dynamic portfolio from scratch without frameworks."],
  [/github|source code|repo/i,()=>`You are welcome to explore Balaji's repositories on GitHub: <a href="${GITHUB}" target="_blank" rel="noopener">github.com/BALAJIPREETHAM</a>.`],
  [/linkedin|social/i,()=>`You can connect with Balaji on LinkedIn here: <a href="${LINKEDIN}" target="_blank" rel="noopener">Danthamala Balaji Preetham</a>.`]
];

/* ---------- NLU: Typo correction, fuzzy autocomplete, weighted intent scoring ---------- */
const SLANG=new Map(Object.entries({u:"you",ur:"your",r:"are",pls:"please",plz:"please",wat:"what",wht:"what",abt:"about",thx:"thanks",tnx:"thanks",gud:"good",mrng:"morning",wanna:"want to",hw:"how",bro:"",sir:"",mam:"",kindly:"",cn:"can",cud:"could",wud:"would",wen:"when",wer:"where",hlo:"hello",exp:"experience",edu:"education",info:"information",tym:"time",cv:"resume",ml:"machine learning",dl:"deep learning",ai:"artificial intelligence",skilz:"skills",proj:"projects",intrn:"internship",resme:"resume",contct:"contact",salry:"salary"}));
const VOC="skills skill projects project experience education certificates certificate certifications certification contact resume email availability available opportunity opportunities collaboration collaborate interview freelance internship intern python java sql hello thanks thank goodbye morning afternoon evening night discuss schedule meeting salary hire hiring technical expertise university college graduate graduation machine learning deep intelligence portfolio github linkedin phone number whatsapp location notice period relocation remote write draft compose message week offer recruiter company details detail subject purpose background about cancel skip strengths strength cloud database frameworks languages tools training course degree mail reach profile website working position role elaborate explain continue information please technologies qualification qualifications achievements methodology pipeline medmate visual integrity checker file query gpt firebase clubs community personal hobbies fresher teamwork leadership pressure".split(" ");
const COMMON=new Set("the and for you your are was were what who why how can could would should his her him this that with have has had from they them their when where which will just like want need tell give show know more also than then into only some any all but not out our its is am be do does did to of in on at as an or if so me my we us up no yes hi hey hello good thanks bye name here there now next last time year work make made built".split(" "));
const KNOWN=new Set([...VOC,...COMMON]);

const dl=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[];for(let i=0;i<=m;i++)d[i]=[i];for(let j=1;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]};

const fixCache=new Map();
function fix(t){
  if(fixCache.has(t))return fixCache.get(t);
  const r=t.toLowerCase().replace(/(\p{L})\1{2,}/gu,"$1$1").replace(/[a-z']+/g,w=>{
    if(SLANG.has(w))return SLANG.get(w);if(w.length<3||KNOWN.has(w))return w;
    const lim=w.length>=6?2:1;let best=w,bd=9;
    for(const v of VOC){if(Math.abs(v.length-w.length)>lim)continue;const d=dl(w,v);if(d<=lim&&d<bd&&(d<2||v[0]===w[0])){bd=d;best=v}}
    return best
  }).replace(/\s+/g," ").trim();
  if(fixCache.size>250)fixCache.clear();fixCache.set(t,r);return r;
}

/* ---------- Live Type-Ahead Fuzzy Autocomplete ---------- */
function hideAC(){AC.hidden=true;acIdx=-1;acList=[]}
function renderAC(raw){
  const q=raw.trim();
  if(flow||askName||q.length<2){hideAC();return}
  const fixed=fix(q),words=fixed.split(/\s+/).filter(w=>w.length>=2);
  if(!words.length){hideAC();return}
  const scored=CATALOG.map(item=>{
    const hay=(item[0]+" "+item[1]).toLowerCase(),hayWords=hay.split(/[^a-z0-9]+/);
    let score=0;
    for(const w of words){
      if(hay.includes(w))score+=4;
      else{
        for(const hw of hayWords){
          if(hw.startsWith(w)){score+=3;break}
          if(w.length>=3&&Math.abs(hw.length-w.length)<=2&&dl(w,hw)<=(w.length>=6?2:1)){score+=2;break}
        }
      }
    }
    return{item,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
  if(!scored.length){hideAC();return}
  acList=scored.map(x=>x.item);acIdx=-1;
  AC.innerHTML=acList.map((it,i)=>`<button type="button" data-i="${i}"><span>${esc(it[0])}</span><small>${esc(it[2])}</small></button>`).join("");
  AC.hidden=false;
}
IN.addEventListener("input",e=>renderAC(e.target.value));
IN.addEventListener("keydown",e=>{
  if(AC.hidden||!acList.length)return;
  if(e.key==="ArrowDown"){e.preventDefault();acIdx=(acIdx+1)%acList.length;updateAC()}
  else if(e.key==="ArrowUp"){e.preventDefault();acIdx=(acIdx-1+acList.length)%acList.length;updateAC()}
  else if(e.key==="Enter"&&acIdx>=0){e.preventDefault();const chosen=acList[acIdx][0].replace(/^[^\w]+/,"");hideAC();send(chosen)}
  else if(e.key==="Escape"){hideAC()}
});
function updateAC(){[...AC.children].forEach((b,i)=>b.classList.toggle("act",i===acIdx))}
AC.addEventListener("click",e=>{const b=e.target.closest("button[data-i]");if(!b)return;const chosen=acList[+b.dataset.i][0].replace(/^[^\w]+/,"");hideAC();send(chosen)});

const TOP={
  filequery:"file query|query gpt|semantic search|intent detection",
  visual:"visual integrity|ai-generated|fake image|deepfake|cnn project",
  medmate:"medmate|medical recommend|bilstm|healthcare",
  portfolio:"this portfolio|this website|how.*built.*site|firebase.*portfolio|visitor analytics",
  methodology:"methodolog|workflow|approach|pipeline|how.*train|model selection",
  clubs:"club|csi\\b|gdg\\b|google developer|community|extracurricular|skills boost",
  personal:"personal|hobby|hobbies|interest|work style|personality|where.*from|hometown|andhra|telangana|hyderabad",
  skills:"skill|tech|stack|python|java\\b|sql|language|framework|tool|expertise|capabilit|proficien|programming|cloud|aws|firebase",
  project:"project|built|build|develop|system|created|portfolio",
  cert:"cert|credential|badge|course|training|qualif|google analytics|cognizant|infosys|cisco|microsoft",
  about:"who is|about balaji|background|profile|introduc|summar",
  edu:"educat|colleg|univers|degree|graduat|studi|vit\\b|school|marks|cgpa|mtech|m\\.tech|narayana|intermediate",
  exp:"experienc|intern|coincent|career|worked|employ|industry",
  contact:"contact|phone|number|whatsapp|reach|address",
  resume:"resume|curriculum"
};
const WT={filequery:4,visual:4,medmate:4,portfolio:4,methodology:3,clubs:3,personal:3,edu:2,exp:2,resume:2,contact:2};
const FUR=/^(please )?(more|tell me more|more details?|more information|elaborate|explain( more| further)?|go on|continue|what else|anything else|and|details?)( please)?( about (it|that|this))?[?.!]*$/;
const WHY=/\bwhy\b.*(hire|choose|him|balaji)|strength|stand out|what makes (him|balaji)|best (quality|skill)|why should/;

async function ai(t){
  const r=await fetch(EP,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({system:SYS,messages:hist})});
  if(!r.ok)throw 0;const d=await r.json();if(!d.reply)throw 0;return d.reply;
}

function local(c){
  const s=Object.entries(TOP).map(([k,r])=>[k,(c.match(new RegExp("(?:^|\\b)(?:"+r+")","g"))||[]).length*(WT[k]||1)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  if(s.length){
    const top=s.slice(0,s[1]&&s[1][1]>=s[0][1]*.75?2:1);
    return{k:top[0][0],a:top.map(x=>A[x[0]]).join("<br><br>")};
  }
  return null;
}

function actionsFor(k){
  if(k==="contact")return[["📋 Copy Email",()=>copyText(EMAIL,"Email")],["📋 Copy Phone",()=>copyText(PHONE,"Phone")],["✉️ Draft Email",()=>startFlow("")]];
  if(k==="resume")return[["📄 Download PDF",()=>{const a=document.createElement("a");a.href="Balaji_Preetham_Resume.pdf";a.download="Balaji_Preetham_Resume.pdf";a.click()}],["✉️ Draft Email",()=>startFlow("")]];
  if(k==="skills"||k==="project"||k==="cert"||k==="about"||k==="edu"||k==="exp")return[["Open "+k+" page",()=>go(k)],["Tell me more",()=>send("tell me more")]];
  return PAGES[k]?[["Open page",()=>go(k)]]:null;
}

function parseName(t){
  const s=t.trim(),f=fix(s);
  if(/^(skip|no|nope|not now|later|no thanks|nothing|cancel)\W*$/.test(f))return 0;
  if(/\?/.test(s)||/\b(skills?|projects?|email|resume|contact|hire|job|what|who|how|why|when|can you|open)\b/.test(f)||/^(hi+|hey+|hello+|ok|okay|yes|thanks?|good morning|good afternoon|good evening)\W*$/i.test(s))return null;
  const m=s.replace(/^(my name is|my name's|i am|i'm|im|this is|call me|it's|its|name is|name)\s+/i,"").replace(/[.!,]+$/,"").trim();
  if(!/^[A-Za-z][A-Za-z\s.'-]{0,38}$/.test(m)||m.split(/\s+/).length>4)return null;
  return m.split(/\s+/).map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");
}

async function send(t){
  t=t.trim();hideAC();if(!t||busy)return;busy=true;IN.value="";say(t,"me");
  if(askName){
    askName=false;const nv=parseName(t);
    if(nv===0){say("Certainly, no problem at all! Start typing any question—I will suggest topics as you type.");sug();busy=false;return}
    if(nv){who=nv;LS.s("bp-cb-name",who);if(LS.g("bp-consent")==="yes")LS.s("bp-name",who);say(`It is a pleasure to meet you, ${esc(who)}! Ask me anything about Balaji or choose a topic below.`);sug();busy=false;return}
  }
  const c=fix(t);
  hist.push({role:"user",content:t});
  const ty=typing();let out=null;
  const av=!flow&&AVR.test(c);
  const em=!flow&&!av&&EMR.test(c)&&!WHY.test(c);
  const sm=!flow&&!av&&!em&&ST.find(([r])=>r.test(c));
  const nav=!flow&&!av&&!em&&!sm&&c.match(/(?:go to|open|take me|show|navigate|visit)\s*(?:to\s*)?(?:the\s*)?(skills?|projects?|about|certif\w*|contact|home|visitors?)\s*(page|section)?\s*$/i);
  const copyCmd=!flow&&c.match(/copy\s*(his\s*|balaji'?s?\s*)?(email|mail|phone|number)/i);

  if(EP&&!flow&&!av&&!em&&!sm&&!nav&&!copyCmd){try{out=await ai(t)}catch(e){}}
  await new Promise(r=>setTimeout(r,out?100:280));ty.remove();

  const fu=!flow&&!av&&last&&FUR.test(c);
  const why=!flow&&!av&&!fu&&WHY.test(c);
  const offer=[["✉️ Write the email",()=>startFlow(c)]];

  if(flow)step(t);
  else if(copyCmd){if(/phone|number/i.test(copyCmd[2]))copyText(PHONE,"Phone number");else copyText(EMAIL,"Email");sug()}
  else if(out){hist.push({role:"assistant",content:out});say(esc(out).replace(/\n/g,"<br>"));sug()}
  else if(av){say(`Thank you for your interest${nm()}. Balaji is open to full-time roles and interviews. Since I cannot view his live calendar, the quickest approach is a brief email proposing a time. Shall I draft it for you?`,"bot",[["✉️ Yes, draft it",()=>startFlow("interview")],["Not now",()=>{say("Of course—I am here whenever you are ready.");sug()}]]);sug([C.JOB,C.COL,C.CN])}
  else if(fu){say(MORE[last],"bot",actionsFor(last));sug(CTX[last]||DEF)}
  else if(why){last="strengths";say(A.strengths,"bot",[["✉️ Write to Balaji",()=>startFlow("job")],["📄 Download Résumé",()=>send("resume")]]);sug(CTX.strengths)}
  else if(em)startFlow(c);
  else if(sm){say(sm[1](),"bot",sm[2]?offer:null);sug()}
  else if(nav){const k=nav[1].toLowerCase().replace(/s$/,"").replace(/^certif.*/,"cert");go(PAGES[k]?k:"home")}
  else{
    const r=local(c);
    if(r){
      last=r.k;hist.push({role:"assistant",content:r.a});
      const corrected=c.replace(/[?.!,]/g,"")!==t.toLowerCase().replace(/[?.!,]/g,"").replace(/\s+/g," ").trim();
      say((corrected?`<small style="opacity:.65">Understood as: “${esc(c)}”</small><br>`:"")+r.a,"bot",actionsFor(r.k));
      sug(CTX[r.k]||DEF);
    }else{
      say("I apologise—I did not find an exact match for that, though I would be glad to help! Try typing a keyword like <b>skills, projects, internship, resume, or salary</b> to see live suggestions, or pick a topic below:","bot",[["✉️ Ask Balaji via Email",()=>startFlow("")]]);
      sug(DEF);
    }
  }
  busy=false;
}

/* ---------- Drag anywhere, remember position, keep chat on-screen ---------- */
const POS="bp-cb-pos";let drag=null,dmoved=false;
function place(x,y){const w=root.offsetWidth,h=root.offsetHeight;x=Math.min(Math.max(x,6),innerWidth-w-6);y=Math.min(Math.max(y,6),innerHeight-h-6);
 const st=root.style;st.left=x+"px";st.top=y+"px";st.right="auto";st.bottom="auto";
 root.classList.toggle("l",x+w/2<innerWidth/2);root.classList.toggle("t",y+h/2<innerHeight/2)}
function fit(){const r=root.getBoundingClientRect(),w=P.offsetWidth,h=P.offsetHeight,l=root.classList.contains("l"),t=root.classList.contains("t");
 const left=l?r.left:r.right-w,top=t?r.top+78:r.bottom-78-h,dx=Math.min(Math.max(left,8),innerWidth-w-8)-left,dy=Math.min(Math.max(top,8),innerHeight-h-8)-top;P.style.translate=dx+"px "+dy+"px"}
const down=e=>{if(e.button>0||(e.target.closest&&e.target.closest(".cb-h button")))return;const r=root.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,ox:r.left,oy:r.top};dmoved=false;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(x){}};
const move=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!dmoved&&Math.hypot(dx,dy)<6)return;dmoved=true;root.classList.add("dragging");H.classList.remove("show");place(drag.ox+dx,drag.oy+dy)};
const up=()=>{if(!drag)return;drag=null;root.classList.remove("dragging");if(dmoved){const r=root.getBoundingClientRect();LS.s(POS,JSON.stringify([r.left/innerWidth,r.top/innerHeight]));fit()}};
[$("#cbfab"),$(".cb-h")].forEach(el=>{el.addEventListener("pointerdown",down);el.addEventListener("pointermove",move);el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up)});
$("#cbrs").onclick=()=>{LS.s(POS,"");const st=root.style;st.left=st.top=st.right=st.bottom="";root.classList.remove("l","t");P.style.translate="";say("Position reset. You can drag me anywhere you like! 🙂")};
const restore=()=>{try{const p=JSON.parse(LS.g(POS));if(p&&p.length===2){place(p[0]*innerWidth,p[1]*innerHeight);if(!P.hidden)fit()}}catch(e){}};restore();
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{restore();if(!P.hidden)fit()},120)});
$("#cbf").onsubmit=e=>{e.preventDefault();send(IN.value)};
$("#cbfab").onclick=()=>{if(dmoved){dmoved=false;return}open(P.hidden)};$("#cbcl").onclick=()=>open(false);
$("#cbmin").onclick=()=>{open(false);root.classList.add("min");LS.s("bp-cb-min","1")};
$("#cbhx").onclick=()=>{H.classList.remove("show");LS.s("bp-cb-hint","1")};$("#cbhgo").onclick=()=>open(true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!P.hidden&&AC.hidden)open(false)});
if(!who&&!LS.g("bp-cb-asked")&&!(document.querySelector("#vc")&&!LS.g("bp-consent"))){LS.s("bp-cb-asked","1");setTimeout(()=>{if(!P.hidden)return;if(innerWidth>700)open(true);else{$("#cbht").innerHTML='👋 Welcome! May I know your name? <b id="cbhgo2">Say hello</b>';H.classList.add("show");$("#cbhgo2").onclick=()=>open(true)}},2200)}
else if(LS.g("bp-cb-min")!=="1"&&LS.g("bp-cb-hint")!=="1")setTimeout(()=>{if(P.hidden)H.classList.add("show");setTimeout(()=>H.classList.remove("show"),9000)},3500);
document.addEventListener("visibilitychange",()=>root.classList.toggle("pz",document.hidden));
})();