/* Portfolio assistant: cute floating helper. Works offline (built-in knowledge) and optionally with an AI endpoint. */
(()=>{
const EP=(window.CHATBOT_CONFIG||{}).endpoint||"",EMAIL="balajipreethamdbp@gmail.com";
const $=s=>document.querySelector(s),LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const KB=`Balaji Preetham Danthamala: Integrated M.Tech Software Engineering graduate, VIT-AP University (Sept 2026). Core stack Python, Java, SQL, web. Focus: applied ML and NLP, CNN, BiLSTM, AWS CloudFormation, CI/CD. Intern: AI with Python at Coincent.ai (May-Jul 2024). Projects: File Query GPT (NLP intent detection, semantic search), Visual Integrity Checker (CNN detects AI-generated images), MEDMATE (BiLSTM session-based medical recommender), Developer Portfolio (JS, HTML5/CSS3). 21 credentials incl. Google Analytics, GTM, Cognizant AI, Infosys Capital Markets, TCS iON. Clubs: CSI, Google Developers Group, Google Cloud Skills Boost. Open to full-time roles in software, ML and AI engineering. Email ${EMAIL}, phone +91 89194 42842. Pages: index, about, skills, projects, certifications, contact.`;
const SYS=`You are the friendly assistant on Balaji's portfolio. Answer in the visitor's language, concisely and accurately. For facts about Balaji use ONLY this: ${KB} Never invent facts about him; say you don't know and suggest contacting him. You may also help with general questions and writing tasks like emails. Never ask for or reveal private data. Be polite and professional, never promise meetings or claim his availability; for outreach offer to prepare an email to him.`;
const PAGES={skills:"skills.html",project:"projects.html",about:"about.html",cert:"certifications.html",contact:"contact.html",home:"index.html",visitor:"visitors.html"};
/* tiny multilingual layer: hello, help line, fallback, going-to */
const T={en:["Hello! I'm Balaji's virtual assistant. I can tell you about his work, help you reach him, or prepare a professional email to him. How may I help?","I'm not sure I understood. I can answer questions about Balaji, open any page, or prepare an email to him. Please choose an option below.","Opening"],
hi:["नमस्ते! मैं बालाजी का सहायक हूँ। उनके स्किल्स, प्रोजेक्ट्स या अनुभव के बारे में पूछिए, या ईमेल लिखवाइए।","मैं बालाजी के बारे में बता सकता हूँ, पेज खोल सकता हूँ और ईमेल लिख सकता हूँ।","खोल रहा हूँ"],
te:["నమస్కారం! నేను బాలాజీ అసిస్టెంట్‌ని. అతని స్కిల్స్, ప్రాజెక్ట్స్ గురించి అడగండి లేదా ఈమెయిల్ రాయమని చెప్పండి.","నేను బాలాజీ గురించి చెప్పగలను, పేజీలు తెరవగలను, ఈమెయిల్ రాయగలను.","తెరుస్తున్నాను"],
ta:["வணக்கம்! நான் பாலாஜியின் உதவியாளர். திறன்கள், திட்டங்கள் பற்றி கேளுங்கள் அல்லது மின்னஞ்சல் எழுதச் சொல்லுங்கள்.","பாலாஜி பற்றி சொல்வேன், பக்கங்களைத் திறப்பேன், மின்னஞ்சல் எழுதுவேன்.","திறக்கிறேன்"],
es:["¡Hola! Soy el asistente de Balaji. Pregúntame por sus habilidades, proyectos o experiencia, o pídeme un correo.","Puedo responder sobre Balaji, abrir páginas y redactar correos.","Abriendo"],
fr:["Bonjour ! Je suis l'assistant de Balaji. Posez-moi vos questions sur ses compétences, projets ou rédigez un e-mail avec moi.","Je peux répondre sur Balaji, ouvrir des pages et rédiger des e-mails.","Ouverture de"],
de:["Hallo! Ich bin Balajis Assistent. Fragen Sie nach Fähigkeiten, Projekten oder lassen Sie mich eine E-Mail schreiben.","Ich kann über Balaji informieren, Seiten öffnen und E-Mails entwerfen.","Öffne"],
ar:["مرحباً! أنا مساعد بالاجي. اسألني عن مهاراته ومشاريعه أو اطلب صياغة بريد إلكتروني.","يمكنني الإجابة عن بالاجي وفتح الصفحات وكتابة رسائل البريد.","جارٍ فتح"]};
function lang(t){if(/[\u0C00-\u0C7F]/.test(t))return"te";if(/[\u0900-\u097F]/.test(t))return"hi";if(/[\u0B80-\u0BFF]/.test(t))return"ta";if(/[\u0600-\u06FF]/.test(t))return"ar";
 if(/\b(hola|gracias|habilidades|proyectos|cuáles|qué|correo)\b/i.test(t))return"es";if(/\b(bonjour|merci|compétences|projets|quelles?|courriel)\b/i.test(t))return"fr";if(/\b(hallo|danke|fähigkeiten|projekte|welche)\b/i.test(t))return"de";return"en"}
/* intents: regex covers English + common words in the languages above */
const I=[["skills",/skill|tech|stack|python|java|sql|స్కిల్|నైపుణ్య|कौशल|स्किल|habilidad|compétence|fähigkeit|திறன்|مهارات/i],
["project",/project|built|work|portfolio|ప్రాజెక్ట్|प्रोजेक्ट|परियोजना|proyecto|projet|projekt|திட்ட|مشروع/i],
["cert",/cert|credential|badge|సర్టిఫి|प्रमाण|certificad|certificat|zertifik/i],
["about",/who|about|educat|college|univers|intern|experience|background|study|గురించి|बारे|अनुभव|experiencia|expérience|erfahrung|quién|qui est/i],
["contact",/contact|phone|whatsapp|reach|hire|available|संपर्क|సంప్రదించ|contacto|contactar|kontakt/i],
["resume",/resume|cv|résumé|रिज्यूमे|రెజ్యూమ్|currículum/i],
["visitor",/visitor dashboard|analytics/i]];
const A={skills:"Skills: Python and Java (core), SQL, HTML/CSS/JavaScript, deep learning with CNN and BiLSTM, NLP, data preprocessing and model evaluation, AWS CloudFormation and CI/CD basics, plus OOP, data structures, DBMS and OS fundamentals.",
project:"Projects: <b>File Query GPT</b> (NLP intent detection + semantic search), <b>Visual Integrity Checker</b> (CNN that detects AI-generated images), <b>MEDMATE</b> (BiLSTM medical recommender) and this <b>Developer Portfolio</b>.",
cert:"Balaji holds 21 credentials, including Google Analytics 360 and Advanced, GTM Fundamentals, Cognizant AI, Infosys Capital Markets and TCS iON Communication, plus Google Skills, Microsoft Learn and Cisco badges.",
about:"Balaji graduated with an Integrated M.Tech in Software Engineering from VIT-AP University (Sept 2026). He interned as an AI with Python Intern at Coincent.ai (May to July 2024) and is active in CSI Club and Google Developers Group.",
contact:`Email: ${EMAIL}<br>Phone/WhatsApp: +91 89194 42842<br>Balaji is open to full-time roles in software, ML and AI engineering.`,
resume:'Certainly. <a href="Balaji_Preetham_Resume.pdf" download>Download the résumé (PDF)</a>.'};
const hello=/^(hi|hey|hello|hola|bonjour|hallo|namaste|నమస్కారం|నమస్తే|नमस्ते|வணக்கம்|مرحبا)\b/i,thx=/thank|thanks|gracias|merci|danke|ధన్యవాద|धन्यवाद|நன்றி|شكرا/i;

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
.cb-p{position:absolute;right:0;bottom:78px;width:min(380px,calc(100vw - 28px));height:min(560px,calc(100vh - 200px));display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:var(--s1,#0d0f1c);color:var(--text,#eee);border:1px solid var(--line,#23284a);box-shadow:0 24px 70px rgba(0,0,0,.5);transform-origin:bottom right;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),opacity .25s,visibility .35s;contain:layout paint}
.cb-p[hidden]{display:flex;opacity:0;transform:scale(.6) translateY(30px);pointer-events:none;visibility:hidden}
.cb-h{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;align-items:center;gap:10px;padding:14px 14px 14px 16px;background:var(--g,linear-gradient(120deg,#8b7cff,#ffb86b));color:#10112a}
.cb-h b{font:700 15px var(--d,system-ui);display:block}.cb-h small{font-size:12px;opacity:.8}.cb-h span{flex:1}
.cb-h button{border:0;background:rgba(255,255,255,.35);color:#10112a;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:16px;transition:.2s}.cb-h button:hover{background:rgba(255,255,255,.65)}
.cb-m{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;contain:layout style}
.cb-b{max-width:86%;padding:10px 14px;border-radius:16px;font-size:14.5px;line-height:1.5;animation:cbpop .35s cubic-bezier(.2,.9,.3,1.3);word-wrap:break-word}
.cb-b.bot{align-self:flex-start;background:var(--s2,#141830);border-bottom-left-radius:4px}.cb-b.me{align-self:flex-end;background:var(--a,#8b7cff);color:#fff;border-bottom-right-radius:4px}
.cb-b a{color:var(--w,#ffb86b)}.cb-b pre{white-space:pre-wrap;font:inherit;margin:6px 0 0;padding:10px;border-radius:10px;background:rgba(0,0,0,.25)}
.cb-a{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
.cb-ty{display:flex;gap:4px;padding:12px 14px}.cb-ty i{width:7px;height:7px;border-radius:50%;background:var(--muted,#9a9fc4);animation:cbdot 1s infinite}.cb-ty i:nth-child(2){animation-delay:.15s}.cb-ty i:nth-child(3){animation-delay:.3s}
.cb-q{display:flex;gap:6px;padding:0 12px 8px;overflow-x:auto;scrollbar-width:none}.cb-q::-webkit-scrollbar{display:none}
.cb-c{flex:none;padding:7px 12px;border-radius:999px;border:1px solid var(--line,#23284a);background:transparent;color:var(--text,#eee);font:inherit;font-size:13px;cursor:pointer;transition:.2s}.cb-c:hover{border-color:var(--a,#8b7cff);background:var(--s2,#141830);transform:translateY(-2px)}
.cb-i{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line,#23284a)}
.cb-i input{flex:1;min-width:0;padding:11px 14px;border-radius:999px;border:1px solid var(--line,#23284a);background:var(--bg,#05060b);color:var(--text,#eee);font:inherit;font-size:15px}.cb-i input:focus{outline:2px solid var(--a,#8b7cff);border-color:transparent}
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
<div class="cb-hint" id="cbh" role="status"><button class="cb-x" id="cbhx" aria-label="Dismiss">×</button><span id="cbht">👋 Hi! Need help? <b id="cbhgo">Ask me</b></span></div>
<div class="cb-p" id="cbp" hidden role="dialog" aria-label="Portfolio assistant"><div class="cb-h"><div style="width:34px">${bot}</div><span><b>Preetham's Assistant</b><small>Replies in your language · instant</small></span><button id="cbrs" aria-label="Reset position" title="Reset position">↺</button><button id="cbmin" aria-label="Hide helper" title="Minimise (you can drag me anywhere)">–</button><button id="cbcl" aria-label="Close chat">×</button></div>
<div class="cb-m" id="cbm" aria-live="polite"></div><div class="cb-q" id="cbq"></div>
<form class="cb-i" id="cbf"><input id="cbin" placeholder="Ask anything, in any language…" autocomplete="off" aria-label="Message"><button aria-label="Send">➤</button></form></div>
<button class="cb-f" id="cbfab" aria-label="Open chat assistant" aria-expanded="false">${bot}</button></div>`);
const root=$("#cb"),P=$("#cbp"),M=$("#cbm"),IN=$("#cbin"),H=$("#cbh");let hist=[],busy=false,L="en",greeted=false;
const open=o=>{P.hidden=!o;if(o)fit();root.classList.toggle('open',o);$("#cbfab").setAttribute("aria-expanded",o);H.classList.remove("show");root.classList.remove("min");LS.s("bp-cb-min","0");if(o){if(!greeted){greeted=true;if(who){say(`Welcome back, ${esc(who)}! How may I assist you today?`);chips()}else{askName=true;say("Welcome to Balaji's portfolio. May I kindly know your name, so that I can address you properly? <small>(Optional. It stays on your device unless you allow visitor analytics.)</small>");sug([["Skip for now","skip"]])}}setTimeout(()=>IN.focus(),300)}};
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
function say(h,who="bot",acts){const d=document.createElement("div");d.className="cb-b "+who;d.innerHTML=who==="me"?esc(h):h;
 if(acts){const a=document.createElement("div");a.className="cb-a";acts.forEach(([t,f])=>{const b=document.createElement("button");b.className="cb-c";b.type="button";b.textContent=t;b.onclick=f;a.append(b)});d.append(a)}
 M.append(d);sc();return d}
const sc=()=>requestAnimationFrame(()=>{M.scrollTop=M.scrollHeight});
const DEF=[["💼 Discuss an opportunity","I'd like to discuss a job opportunity"],["🤝 Project collaboration","I'd like to propose a project collaboration"],["📅 Availability this week","Is Balaji available this week?"],["🛠 Technical expertise","What are his skills?"],["📁 Featured projects","Tell me about his projects"],["🎓 Education & experience","Tell me about his experience"],["📄 Request résumé","I would like his resume"],["📞 Contact details","How can I contact him?"]];
const JOB=["💼 Discuss an opportunity","I'd like to discuss a job opportunity"],AVL=["📅 Availability this week","Is Balaji available this week?"],SK=["🛠 Technical expertise","What are his skills?"],PR=["📁 Featured projects","Tell me about his projects"],RS=["📄 Request résumé","I would like his resume"],COL=["🤝 Propose a collaboration","I'd like to propose a project collaboration"],EM=["✉️ Write an email to Balaji","Write an email"],CT=["📞 Contact details","How can I contact him?"];
const CTX={skills:[PR,JOB,RS],project:[SK,COL,CT],about:[SK,JOB,AVL],cert:[PR,RS,JOB],contact:[EM,AVL],resume:[JOB,EM]};
const PUR=[["💼 Job opportunity","Job opportunity"],["🤝 Project collaboration","Project collaboration"],["🗓 Interview","Interview"],["🧩 Freelance / contract","Freelance or contract work"],["💬 General enquiry","General enquiry"]];
function sug(list){const q=$("#cbq"),f=document.createDocumentFragment();(list||DEF).forEach(([t,m])=>{const b=document.createElement("button");b.className="cb-c";b.type="button";b.textContent=t;b.onclick=()=>send(m);f.append(b)});q.replaceChildren(f);q.scrollLeft=0}
const chips=()=>sug();
const typing=()=>{const d=document.createElement("div");d.className="cb-b bot cb-ty";d.innerHTML="<i></i><i></i><i></i>";M.append(d);sc();return d};
const go=(k)=>{const u=PAGES[k];if(!u)return;say(`${T[L][2]} <a href="${u}">${u.replace(".html","")}</a>…`);setTimeout(()=>location.href=u,900)};

let flow=null,who=LS.g("bp-cb-name")||(LS.g("bp-name")||"").trim().split(/\s+/)[0]||"",askName=false;const nm=()=>who?`, ${who}`:"";
const PU={job:["Job opportunity discussion","I am writing to discuss a job opportunity that I believe aligns well with your background in software engineering and machine learning."],project:["Project collaboration proposal","I am writing to propose a project collaboration and would greatly value your expertise."],interview:["Interview scheduling request","I would like to arrange an interview with you and would appreciate your availability."],freelance:["Freelance / contract work enquiry","I am interested in engaging you for freelance or contract work."],general:["General enquiry","I am getting in touch with you regarding the matter below."]};
const pk0=t=>!t?null:/job|offer|opportun|hir(e|ing)|recruit|role|position/i.test(t)?"job":/project|collab|partner/i.test(t)?"project":/interview/i.test(t)?"interview":/freelance|contract|gig/i.test(t)?"freelance":/general|enquiry|inquiry/i.test(t)?"general":null,pk=t=>pk0(t)||"general";
const EMR=/e-?mail|\bmail\b|draft|compose|reach out|get in touch|message (him|balaji)|discuss|propose|opportunit|collaborat|job offer|hire him|hiring|ఈమెయిల్|ईमेल|correo|courriel/i;
const AVR=/availab|free (this|next)|are you free|is (he|balaji) free|this week|next week|schedule|book a|meeting|catch up|\bcall\b/i;
function startFlow(c){flow={p:pk0(t)};if(flow.p)ask("subject");else ask("purpose")}
function ask(s){flow.step=s;
 if(s==="purpose"){say("Certainly. I'll prepare an email addressed to Balaji. First, what is the <b>purpose</b> of your message?");sug(PUR)}
 else if(s==="subject"){say(`Thank you. What <b>subject</b> would you like? I suggest: <i>${esc(PU[flow.p][0])}</i>`);sug([["✅ Use suggested","Use suggested"],["Cancel","cancel"]])}
 else if(s==="name"){say("May I have your <b>name</b> (and company, if relevant) so Balaji knows who is writing?");sug([["Skip","skip"],["Cancel","cancel"]])}
 else{say("Lastly, any <b>details</b> to include, such as the role, timeline or budget? (optional)");sug([["Skip","skip"],["Cancel","cancel"]])}}
function step(t){const c=fix(t),sk=/^(skip|no|none|nothing)$/i.test(c);
 if(/^(cancel|stop|exit|quit)$/i.test(c)){flow=null;say("No problem, I've cancelled the email. How else may I help you?");sug();return}
 const f=flow;
 if(f.step==="purpose"){f.p=pk(c);ask("subject")}
 else if(f.step==="subject"){f.s=/^use suggested$/i.test(c)?PU[f.p][0]:t.slice(0,120);ask("name")}
 else if(f.step==="name"){f.n=sk?"":t.slice(0,80);who=f.n.split(/[ ,]/)[0]||who;ask("details")}
 else{f.d=sk?"":t.slice(0,600);flow=null;build(f)}}
function build(f){const nmx=f.n||"[Your name]";
 const b=`Dear Balaji,\n\nI hope this message finds you well. ${PU[f.p][1]}\n\n${f.d?f.d+"\n\n":""}Would you be available for a brief conversation this week or next to discuss this further? Please suggest a time that suits you and I will be glad to adapt.\n\nThank you for your time and consideration. I look forward to hearing from you.\n\nKind regards,\n${nmx}`;
 say(`Your email is ready${nm()}:<pre><b>To:</b> ${EMAIL}\n<b>Subject:</b> ${esc(f.s)}\n\n${esc(b)}</pre>`,"bot",[["✉️ Open in Mail",()=>location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.s)}&body=${encodeURIComponent(b)}`],["Copy",()=>navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${f.s}\n\n${b}`).then(()=>say("Copied ✅"),()=>say("Please select the text and copy it manually."))],["Start over",()=>startFlow()]]);
 say("Press <b>Open in Mail</b> and it will be ready to send to Balaji. May I help with anything else?");sug()}
const ST=[
[/^(hi+|hii+|hey+|hello+|hola|namaste|yo|good (morning|afternoon|evening)|greetings)(\s+(there|balaji|bot|assistant|preetham))?[\s!.,]*$/i,()=>`Hello${nm()}! Welcome to Balaji's portfolio. How may I assist you today?`],
[/how are (you|u)|how'?s it going|how do you do|what'?s up|wassup/i,()=>`I'm doing very well, thank you for asking${nm()}! How may I help you today?`],
[/what are you doing|what'?re you up to|what do you do/i,()=>"I'm here on Balaji's behalf, helping visitors learn about his work and get in touch with him. How may I help you?"],
[/who are you|your name|are you (a )?(bot|ai|human|real|balaji)/i,()=>"I'm Balaji's virtual assistant, an automated bot rather than Balaji himself. I can answer questions about his work and prepare a professional email to him."],
[/^(thanks?|thank you|thx|ty|tq)\b|thank you/i,()=>`You're most welcome${nm()}! Is there anything else I can help you with?`],
[/^(bye|goodbye|see you|cya|take care)/i,()=>`Thank you for visiting${nm()}. Have a wonderful day, and please reach out any time!`],
[/^(ok(ay)?|cool|nice|great|awesome|good|fine|wow|sure|alright)[\s!.]*$/i,()=>"Glad to hear it! Is there anything else you would like to know?"],
[/^(sorry|my bad)/i,()=>"No worries at all! How may I help?"],
[/^(help|what can you do|menu|options)/i,()=>"I can answer questions about Balaji's skills, projects and experience, open any page, and write a professional email to him about a job offer, project or interview. What would you like?"],
[/salary|ctc|notice period|relocat|remote|work from home|rate|budget/i,()=>"Details such as compensation, notice period and relocation are best discussed with Balaji directly. I can prepare a professional email for you.",1]];
async function ai(t){const r=await fetch(EP,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({system:SYS,messages:hist})});if(!r.ok)throw 0;const d=await r.json();if(!d.reply)throw 0;return d.reply}
/* ---------- NLU: slang + typo correction, weighted intent scoring, follow-up memory ---------- */
const SLANG=new Map(Object.entries({u:"you",ur:"your",r:"are",pls:"please",plz:"please",wat:"what",wht:"what",abt:"about",thx:"thanks",tnx:"thanks",gud:"good",mrng:"morning",wanna:"want to",hw:"how",bro:"",sir:"",mam:"",kindly:"",cn:"can",cud:"could",wud:"would",wen:"when",wer:"where",hlo:"hello",exp:"experience",edu:"education",info:"information",tym:"time",cv:"resume"}));
const VOC="skills skill projects project experience education certificates certificate certifications certification contact resume email availability available opportunity opportunities collaboration collaborate interview freelance internship intern python java sql hello thanks thank goodbye morning afternoon evening discuss schedule meeting salary hire hiring technical expertise university college graduate graduation machine learning deep intelligence portfolio github linkedin phone number whatsapp location notice period relocation remote write draft compose message week offer recruiter company details detail subject purpose background about cancel skip strengths strength cloud database frameworks languages tools training course degree mail reach profile website working position role elaborate explain continue information please technologies qualification qualifications achievements".split(" ");
const COMMON=new Set("the and for you your are was were what who why how can could would should his her him this that with have has had from they them their when where which will just like want need tell give show know more also than then into only some any all but not out our its is am be do does did to of in on at as an or if so me my we us up no yes hi hey hello good thanks bye name here there now next last time year work make made built does want".split(" "));
const KNOWN=new Set([...VOC,...COMMON]);
const dl=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[];for(let i=0;i<=m;i++)d[i]=[i];for(let j=1;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]};
const fixCache=new Map();
function fix(t){if(fixCache.has(t))return fixCache.get(t);
 const r=t.toLowerCase().replace(/(\p{L})\1{2,}/gu,"$1$1").replace(/[a-z']+/g,w=>{
  if(SLANG.has(w))return SLANG.get(w);if(w.length<4||KNOWN.has(w))return w;
  const lim=w.length>=7?2:1;let best=w,bd=9;
  for(const v of VOC){if(Math.abs(v.length-w.length)>lim)continue;const d=dl(w,v);if(d<=lim&&d<bd&&(d<2||v[0]===w[0])){bd=d;best=v}}
  return best}).replace(/\s+/g," ").trim();
 if(fixCache.size>200)fixCache.clear();fixCache.set(t,r);return r}
const TOP={skills:"skill|tech|stack|python|java\\b|sql|language|framework|tool|expertise|capabilit|proficien|programming",
project:"project|built|build|develop|system|created|github|portfolio",
cert:"cert|credential|badge|course|training|qualif",
about:"who|about|background|profile|introduc|summar",
edu:"educat|colleg|univers|degree|graduat|studi|vit\\b|school|marks|cgpa",
exp:"experienc|intern|coincent|career|worked|employ|industry",
contact:"contact|phone|number|whatsapp|reach|address|linkedin",
resume:"resume|curriculum"};
const WT={edu:2,exp:2,resume:2,contact:2};
Object.assign(A,{edu:"Balaji completed an Integrated M.Tech in Software Engineering at VIT-AP University, Amaravati (graduated September 2026). Before that he completed Intermediate (MPC) at Narayana Junior College, Hyderabad, in March 2021.",
exp:"Balaji worked as an AI with Python Intern at Coincent.ai (May to July 2024, hybrid). He developed supervised classification and unsupervised clustering models in Python, Pandas and NumPy, and shipped iterative model updates.",
strengths:"What sets Balaji apart: a solid software engineering base (Python, Java, SQL, OOP, DBMS), hands-on deep learning and NLP projects, real internship experience at Coincent.ai, cloud and CI/CD fundamentals with AWS CloudFormation, and 21 verifiable credentials."});
const MORE={skills:"Beyond the core stack, he builds end-to-end ML pipelines: preprocessing, feature engineering, model training and evaluation, using Pandas and NumPy, with AWS CloudFormation for infrastructure as code.",
project:"Each project follows the same method: data analysis and preprocessing, feature engineering and architecture selection, then rigorous evaluation. The source code is on his GitHub (BALAJIPREETHAM).",
about:"He is a member of the CSI Club and Google Developers Group, learns through Google Cloud Skills Boost, and is open to full-time roles in software, ML and AI engineering.",
edu:"Coursework included Data Structures, Operating Systems, DBMS, Web Development and AI/ML foundations.",
exp:"During the internship he handled data preprocessing, feature engineering and model evaluation, following release-cycle practices.",
cert:"You can verify everything on the issuers' platforms; the Google Skills, Microsoft Learn and Cisco Credly profiles are listed on the certifications page.",
contact:"The contact page also has a message form that opens your email app with the message ready to send.",
resume:"The résumé covers his education, the Coincent.ai internship, projects and certifications.",
strengths:"If you would like to explore fit for a specific role, I can prepare an email to Balaji so he can discuss it with you directly."};
Object.assign(PAGES,{edu:"about.html",exp:"about.html",strengths:"about.html",resume:"contact.html"});
Object.assign(CTX,{edu:[SK,PR,JOB],exp:[PR,SK,JOB],strengths:[JOB,RS,EM]});
const FUR=/^(please )?(more|tell me more|more details?|more information|elaborate|explain( more| further)?|go on|continue|what else|anything else|and|details?)( please)?( about (it|that|this))?[?.!]*$/;
const WHY=/\bwhy\b.*(hire|choose|him|balaji)|strength|stand out|what makes (him|balaji)|best (quality|skill)|why should/;
let last="";
const followUp=()=>{say(MORE[last],"bot",[["Open page",()=>go(last)]]);sug(CTX[last])};
function local(c,orig){
 if(hello.test(c)||hello.test(orig))return T[L][0];if(thx.test(c))return"You're welcome! 😊";
 const s=Object.entries(TOP).map(([k,r])=>[k,(c.match(new RegExp("\\b(?:"+r+")","g"))||[]).length*(WT[k]||1)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 if(s.length){const top=s.slice(0,s[1]&&s[1][1]>=s[0][1]*.6?2:1);return{k:top[0][0],a:top.map(x=>A[x[0]]).join("<br><br>")}}
 for(const[k,r]of I)if(r.test(orig)){if(k==="visitor")return null;return{k,a:A[k]}}
 return T[L][1]}
function parseName(t){const s=t.trim(),f=fix(s);
 if(/^(skip|no|nope|not now|later|no thanks|nothing|cancel)\W*$/.test(f))return 0;
 if(/\?/.test(s)||/\b(skills?|projects?|email|resume|contact|hire|job|what|who|how|why|when|can you)\b/.test(f)||/^(hi+|hey+|hello+|ok|okay|yes|thanks?)\W*$/i.test(s))return null;
 const m=s.replace(/^(my name is|my name's|i am|i'm|im|this is|call me|it's|its|name is|name)\s+/i,"").replace(/[.!,]+$/,"").trim();
 if(!/^[\p{L}][\p{L}\s.'-]{0,38}$/u.test(m)||m.split(/\s+/).length>4)return null;
 return m.split(/\s+/).map(w=>w[0].toUpperCase()+w.slice(1)).join(" ")}
async function send(t){t=t.trim();if(!t||busy)return;busy=true;IN.value="";say(t,"me");
 if(askName){askName=false;const nv=parseName(t);
  if(nv===0){say("Certainly, no problem at all. How may I help you today?");sug();busy=false;return}
  if(nv){who=nv;LS.s("bp-cb-name",who);if(LS.g("bp-consent")==="yes")LS.s("bp-name",who);say(`It is a pleasure to meet you, ${esc(who)}. How may I assist you today?`);sug();busy=false;return}}const l=lang(t);if(l!=="en")L=l;const c=fix(t);
 hist.push({role:"user",content:t});const ty=typing();let out=null;
 const av=!flow&&AVR.test(c),em=!flow&&!av&&EMR.test(c)&&!WHY.test(c),sm=!flow&&!av&&!em&&ST.find(([r])=>r.test(c)),
  nav=!flow&&!av&&!em&&!sm&&c.match(/(?:go to|open|take me|show|navigate|visit|తెరవ|खोल)\s*(?:to\s*)?(?:the\s*)?(skills?|projects?|about|certif\w*|contact|home|visitors?)\s*(page|section)?\s*$/i);
 if(EP&&!flow&&!av&&!em&&!sm&&!nav){try{out=await ai(t)}catch(e){}}
 await new Promise(r=>setTimeout(r,out?100:350));ty.remove();
 const fu=!flow&&!av&&last&&FUR.test(c),why=!flow&&!av&&!fu&&WHY.test(c);
 const offer=[["✉️ Write the email",()=>startFlow(c)]];
 if(flow)step(t);
 else if(out){hist.push({role:"assistant",content:out});say(esc(out).replace(/\n/g,"<br>"));sug()}
 else if(av){say(`Thank you for your interest${nm()}. Balaji is open to full-time roles and project discussions. I can't see his calendar, so the best approach is a short email proposing a time. Shall I prepare it for you?`,"bot",[["✉️ Yes, write it",()=>startFlow(c)],["Not now",()=>{say("Of course. I'm here whenever you need me.");sug()}]]);sug([JOB,COL,CT])}
 else if(fu)followUp();
 else if(why){last='strengths';say(A.strengths,'bot',[['✉️ Write to Balaji',()=>startFlow(c)]]);sug(CTX.strengths)}
 else if(em)startFlow(c);
 else if(sm){say(sm[1](),"bot",sm[2]?offer:null);sug()}
 else if(nav){const k=nav[1].toLowerCase().replace(/s$/,"").replace(/^certif.*/,"cert");go(PAGES[k]?k:"home")}
 else{const r=local(c,t),txt=typeof r==="string"?r:r&&r.a;hist.push({role:"assistant",content:txt||""});
  const fixd=c.replace(/[?.!,]/g,"")!==t.toLowerCase().replace(/[?.!,]/g,"").replace(/\s+/g," ").trim();if(r&&r.k)last=r.k;
  say((fixd&&r&&r.k?`<small style="opacity:.65">Understood as: “${esc(c)}”</small><br>`:"")+(txt||T[L][1]),"bot",r&&r.k?[["Open "+r.k+" page",()=>go(r.k)]]:null);
  if(L!=="en"&&r&&r.k)say("<small>Full AI answers in every language need the optional endpoint (see chatbot-config.js).</small>");
  sug(r&&r.k?CTX[r.k]:null)}
 busy=false}
/* ---------- drag anywhere, remember place, keep chat on-screen ---------- */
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
$("#cbrs").onclick=()=>{LS.s(POS,"");const st=root.style;st.left=st.top=st.right=st.bottom="";root.classList.remove("l","t");P.style.translate="";say("Position reset. You can drag me anywhere you like. 🙂")};
const restore=()=>{try{const p=JSON.parse(LS.g(POS));if(p&&p.length===2){place(p[0]*innerWidth,p[1]*innerHeight);if(!P.hidden)fit()}}catch(e){}};restore();
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{restore();if(!P.hidden)fit()},120)});
$("#cbf").onsubmit=e=>{e.preventDefault();send(IN.value)};
$("#cbfab").onclick=()=>{if(dmoved){dmoved=false;return}open(P.hidden)};$("#cbcl").onclick=()=>open(false);
$("#cbmin").onclick=()=>{open(false);root.classList.add("min");LS.s("bp-cb-min","1")};
$("#cbhx").onclick=()=>{H.classList.remove("show");LS.s("bp-cb-hint","1")};$("#cbhgo").onclick=()=>open(true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!P.hidden)open(false)});
if(!who&&!LS.g("bp-cb-asked")&&!(document.querySelector("#vc")&&!LS.g("bp-consent"))){LS.s("bp-cb-asked","1");setTimeout(()=>{if(!P.hidden)return;if(innerWidth>700)open(true);else{$("#cbht").innerHTML='👋 Welcome! May I know your name? <b id="cbhgo2">Say hello</b>';H.classList.add("show");$("#cbhgo2").onclick=()=>open(true)}},2200)}
else if(LS.g("bp-cb-min")!=="1"&&LS.g("bp-cb-hint")!=="1")setTimeout(()=>{if(P.hidden)H.classList.add("show");setTimeout(()=>H.classList.remove("show"),9000)},3500);
document.addEventListener("visibilitychange",()=>root.classList.toggle("pz",document.hidden));
})();
