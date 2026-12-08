/* Visitor analytics: records IP, location, and device automatically; name is optional.
   Readable only by the site owner. */
(() => {
  const CFG = window.VISITOR_CONFIG || {},
        FB = CFG.firebase && CFG.firebase.databaseURL ? CFG.firebase : null;
  const G = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const Q = s => document.querySelector(s);
  const L = { g: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const S = { g: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, s: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const J = (k, d) => { try { return JSON.parse(L.g(k)) || d; } catch (e) { return d; } };

  /* Never track the owner or the dashboard */
  if (/visitors\.html$/.test(location.pathname) || L.g('bp-owner') === '1') return;

  const clean = (s, n = 40) => String(s == null ? '' : s).replace(/[<>]/g, '').trim().slice(0, n);
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  const say = m => typeof toast === 'function' ? toast(m) : 0;

  function detect() {
    const u = navigator.userAgent, ipad = /Macintosh/.test(u) && navigator.maxTouchPoints > 1;
    const type = ipad || /iPad|Tablet|PlayBook|Silk/i.test(u) || (/Android/i.test(u) && !/Mobile/i.test(u)) ? 'Tablet' : /Mobi|iPhone|iPod|Android/i.test(u) ? 'Mobile' : 'Desktop';
    const os = ipad || /iPhone|iPad|iPod/i.test(u) ? 'iOS' : /Windows/i.test(u) ? 'Windows' : /Android/i.test(u) ? 'Android' : /Mac OS X|Macintosh/i.test(u) ? 'macOS' : /CrOS/i.test(u) ? 'ChromeOS' : /Linux/i.test(u) ? 'Linux' : 'Other';
    const browser = /Edg\//.test(u) ? 'Edge' : /OPR\/|Opera/.test(u) ? 'Opera' : /SamsungBrowser/.test(u) ? 'Samsung Internet' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'Other';
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return { type, os, browser, screen: screen.width + '×' + screen.height, lang: navigator.language || '', tz };
  }

  const dev = detect();
  let vid = L.g('bp-vid'); if (!vid) { vid = rid(); L.s('bp-vid', vid); }
  let sid = S.g('bp-sid'); const newSession = !sid; if (!sid) { sid = rid(); S.s('bp-sid', sid); }
  const joined = +S.g('bp-j') || (() => { const v = Date.now(); S.s('bp-j', v); return v; })();

  /* IP + approximate location via public lookup (cached per session) */
  let GEO = {};
  async function geo() {
    const c = S.g('bp-geo'); if (c) { try { return JSON.parse(c); } catch (e) {} }
    const T = u => Promise.race([fetch(u, { cache: 'no-store' }).then(r => r.json()), new Promise((_, j) => setTimeout(() => j('timeout'), 4500))]);
    const num = v => Number.isFinite(+v) && v !== null && v !== '' ? Math.round(+v * 10) / 10 : undefined;
    const P = [
      ['https://ipwho.is/', o => o.success === false ? null : { ip: o.ip, city: o.city, region: o.region, country: o.country, cc: o.country_code, isp: o.connection && (o.connection.isp || o.connection.org), lat: num(o.latitude), lon: num(o.longitude) }],
      ['https://ipapi.co/json/', o => o.error ? null : { ip: o.ip, city: o.city, region: o.region, country: o.country_name, cc: o.country_code, isp: o.org, lat: num(o.latitude), lon: num(o.longitude) }],
      ['https://api.ipify.org?format=json', o => ({ ip: o.ip })]
    ];
    for (const [u, f] of P) {
      try {
        const r = f(await T(u));
        if (r && r.ip) {
          const o = {};
          for (const k in r) { if (r[k] !== undefined && r[k] !== null && r[k] !== '') o[k] = typeof r[k] === 'number' ? r[k] : clean(r[k], 64); }
          S.s('bp-geo', JSON.stringify(o));
          return o;
        }
      } catch (e) {}
    }
    return {};
  }

  const info = () => {
    let r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    return { ...dev, ...GEO, name: clean(L.g('bp-name')), page: location.pathname.split('/').pop() || 'index.html', ref: r, j: joined, sid, vid };
  };

  /* ---------- storage back-ends ---------- */
  const Local = {
    async join(id, get) {
      const beat = () => { const m = J('bp-live', {}); m[id] = { ...get(), t: Date.now() }; for (const k in m) if (Date.now() - m[k].t > 25000) delete m[k]; L.s('bp-live', JSON.stringify(m)); };
      beat(); setInterval(beat, 8000);
      addEventListener('pagehide', () => { const m = J('bp-live', {}); delete m[id]; L.s('bp-live', JSON.stringify(m)); });
      return beat;
    },
    async visit(i) { const a = J('bp-visits', []); a.push({ ...i, ts: Date.now() }); L.s('bp-visits', JSON.stringify(a.slice(-400))); },
    async bump() { L.s('bp-total', (+L.g('bp-total') || 0) + 1); }
  };

  const Fire = (() => {
    let m, d;
    const init = async () => {
      if (m) return;
      const [a, db] = await Promise.all([import(G + 'firebase-app.js'), import(G + 'firebase-database.js')]);
      m = db; d = db.getDatabase(a.initializeApp(FB));
    };
    return {
      async join(id, get) {
        await init();
        const pr = m.ref(d, 'presence/' + id);
        m.onDisconnect(pr).remove();
        const beat = () => m.set(pr, { ...get(), t: Date.now() });
        beat(); setInterval(beat, 15000);
        return beat;
      },
      async visit(i) { await init(); await m.push(m.ref(d, 'visits'), { ...i, ts: m.serverTimestamp() }); },
      async bump() { await init(); await m.set(m.ref(d, 'stats/total'), m.increment(1)); }
    };
  })();

  const store = FB ? Fire : Local;

  /* ---------- optional name popup + privacy UI ---------- */
  document.body.insertAdjacentHTML('beforeend', `
<div class="vp" id="vp">
 <button class="vp-b" id="vpb" type="button" aria-expanded="false" aria-controls="vpp" aria-label="Privacy and visitor settings"><span aria-hidden="true">🔒</span><em id="vpl">Privacy</em></button>
 <div class="vw-p" id="vpp" hidden role="dialog" aria-label="Privacy and visitor settings">
  <h4>Your privacy ${FB ? '' : '<small>demo mode</small>'}</h4>
  <p class="vw-n" id="vpn">Recorded for the site owner only: your IP address, approximate location (via a public IP lookup service), device type, OS, browser, and the optional name below. Other visitors never see it.</p>
  <div id="vwon"><label for="vwname">Your name (optional)</label><div class="vw-row"><input id="vwname" maxlength="40" placeholder="e.g. Priya from Infosys" autocomplete="name"><button class="btn sm pri" id="vwsave" type="button">Save</button></div></div>
 </div></div>
<div class="vc" id="vc" hidden role="dialog" aria-label="Welcome"><p><b>Welcome! 👋</b> It would be a pleasure to know who is visiting. May I kindly have your name?<br><small style="opacity:.7">Optional. Basic visit details such as device and approximate location are noted privately for the site owner.</small></p><div><input id="vcname" maxlength="40" placeholder="Your name" autocomplete="name" aria-label="Your name" style="flex:0 1 190px;min-width:130px;padding:9px 14px;border-radius:999px;border:1px solid var(--line);background:var(--s2);color:var(--text);font:inherit"><button class="btn sm pri" id="vcy" type="button">Continue</button><button class="btn sm" id="vcn" type="button">No thanks</button></div></div>`);

  const vpp = Q('#vpp'), vc = Q('#vc');
  Q('#vwname').value = clean(L.g('bp-name'));
  Q('#vpb').addEventListener('click', () => { const o = vpp.hidden; vpp.hidden = !o; Q('#vpb').setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!vpp.hidden && !e.target.closest('#vp')) vpp.hidden = true; });

  let beat = null;
  async function start() {
    try {
      try { GEO = await geo(); } catch (e) { GEO = {}; }
      beat = await store.join(sid, info);
      await store.visit({ ...info(), first: !!newSession });
      if (!S.g('bp-counted')) { S.s('bp-counted', '1'); store.bump(); }
    } catch (e) {
      console.warn('Visitor analytics unavailable:', e && e.message || e);
    }
  }

  async function saveName(raw) {
    const n = clean(raw);
    L.s('bp-name', n);
    Q('#vwname').value = n;
    if (beat) beat();
    try { await store.visit({ ...info(), intro: true }); } catch (e) {}
    if (n) say(`Thanks, ${n}!`);
  }

  /* Start tracking IP, device, and location immediately */
  start();

  /* Show optional name prompt once if not dismissed yet */
  if (!L.g('bp-prompted')) {
    setTimeout(() => { vc.hidden = false; requestAnimationFrame(() => vc.classList.add('show')); }, 1800);
  }

  Q('#vcy').onclick = () => {
    L.s('bp-prompted', '1');
    vc.hidden = true;
    const n = clean(Q('#vcname').value);
    if (n) saveName(n);
  };
  Q('#vcname').addEventListener('keydown', e => { if (e.key === 'Enter') Q('#vcy').click(); });
  Q('#vcn').onclick = () => { L.s('bp-prompted', '1'); vc.hidden = true; };

  Q('#vwsave').onclick = () => saveName(Q('#vwname').value);
  Q('#vwname').addEventListener('keydown', e => { if (e.key === 'Enter') Q('#vwsave').click(); });
})();