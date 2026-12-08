/* OfferRoute public site v2 — shared runtime, demos and components.
   One file, no dependencies, no network. See README.md for the API. */
(() => {
  'use strict';
  const OR = (window.OR = {});
  /* Accuracy figure vs one-pass autofill. Set {value:'…', label:'…', note:'…'} only from a real measurement; null hides every slot. */
  OR.ACCURACY = null;
  /* Beta sign-up endpoint: the Google Apps Script web app URL (beta-signup/Code.gs). POST text/plain JSON
     {email, source, company (honeypot)} -> 200 {ok:true} | {ok:false, error:'invalid'|'server'}.
     null = no backend yet: the form reports failure, nothing is faked. */
  OR.BETA_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzYafCQupQ7OgzSb3KN_cBr3cmcSErkK2W6MXc93_bkpKq5_NGYdgZh3d5cwwm3uH31/exec';

  /* ---------- utils ---------- */
  const cl = (x) => Math.max(0, Math.min(1, x));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const $ = (r, s) => r.querySelector(s);
  const $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const typed = (el, text, f) => {
    el.textContent = text.slice(0, Math.round(text.length * f));
    el.classList.toggle('filled', f >= 1);
    el.classList.toggle('active', f > 0 && f < 1);
  };
  const tog = (el, c, on) => el && el.classList.toggle(c, !!on);
  Object.assign(OR, { cl, seg, ease, fmt, $, $$, typed });

  /* ---------- icons ---------- */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    hand: '<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V6a1.5 1.5 0 0 1 3 0v6M16 12a1.5 1.5 0 0 1 3 0v2a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 2.5-1.5L7 14"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5 5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send: '<path d="m4 12 16-8-6 16-2-7z"/><path d="m12 13 8-9"/>',
    inbox: '<path d="M3 13h5l1 3h6l1-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    timeline: '<path d="M6 4v16"/><circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><path d="M10 7h10M10 17h8"/>',
    library: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="16" rx="1"/><path d="m17 5 4 1-3 14-4-1"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m12 8 1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    merge: '<path d="M6 4v5a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6"/><path d="M18 4v5a6 6 0 0 1-6 6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v4h16v-4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    swap: '<path d="M7 4 3 8l4 4"/><path d="M3 8h14M17 20l4-4-4-4"/><path d="M21 16H7"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    cloud: '<path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    tabs: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M7 6V4h5v2"/>',
    grid: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>',
    note: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
  };
  const ic = (name, cls = 'pi') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
  OR.icon = ic;
  const MARK = '<svg viewBox="0 0 512 512" aria-hidden="true"><rect x="80" y="320" width="160" height="48" fill="#1f1d1a"/><rect x="144" y="232" width="192" height="48" fill="#1f1d1a"/><rect x="208" y="144" width="224" height="48" fill="#bf6349"/></svg>';
  const LOCKUP = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 96" aria-hidden="true"><svg x="0" y="8" width="80" height="80" viewBox="0 0 512 512"><rect x="80" y="320" width="160" height="48" fill="#1f1d1a"/><rect x="144" y="232" width="192" height="48" fill="#1f1d1a"/><rect x="208" y="144" width="224" height="48" fill="#bf6349"/></svg><text x="94" y="66.5" font-family="-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, &quot;Helvetica Neue&quot;, Arial, sans-serif" font-size="52" font-weight="500" letter-spacing="-0.6" fill="#1f1d1a">OfferRoute</text></svg>';
  OR.mark = MARK;

  /* ---------- site map (single authority for nav, menu, footer, tiles) ---------- */
  const ROOT = document.documentElement.dataset.root || './';
  const href = (route) => ROOT + (route ? route + '/' : '');
  const DEMO_URL = ROOT + 'demo/';
  const FEATURES = [
    { route: 'assistant', label: 'Assistant', icon: 'spark', line: 'Plans the day. Runs the night.', demo: 'plan' },
    { route: 'auto-fetch', label: 'Auto Fetch', icon: 'globe', line: 'Every board, one search.', demo: 'fetch' },
    { route: 'job-matches', label: 'Job Matches', icon: 'target', line: 'Scored against your résumé.', demo: 'match' },
    { route: 'auto-apply', label: 'Auto Apply', icon: 'send', line: "On each employer's site.", demo: 'apply' },
    { route: 'job-tracker', label: 'Job Tracker', icon: 'library', line: 'Updates itself from your inbox.', demo: 'tracker' },
    { route: 'networking', label: 'Networking', icon: 'users', line: 'Warm intros, drafted.', demo: 'draft' },
    { route: 'interview-prep', label: 'Interview Prep', icon: 'calendar', line: 'Briefed before every interview.', demo: 'brief' },
  ];
  const PAGES = [['how-it-works', 'How it works'], ['compare', 'Compare'], ['control', 'Control']];
  OR.FEATURES = FEATURES; OR.href = href; OR.DEMO_URL = DEMO_URL;

  /* ---------- motion runtime ----------
     One rAF for every time-driven render(root, t). Off-screen entries are skipped,
     a loop holds its final frame for HOLD ms, and prefers-reduced-motion renders final frames. */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paused = reduce;
  const HOLD = 2200;
  const entries = new Set();
  let frame = 0, last = 0;
  const io = new IntersectionObserver((cs) => cs.forEach((c) => entries.forEach((e) => { if (e.root === c.target) e.visible = c.isIntersecting; })), { rootMargin: '80px' });

  function tick(now) {
    const dt = last ? Math.min(100, now - last) : 16;
    last = now;
    entries.forEach((e) => {
      if (!e.visible) return;
      if (paused || e.held) {
        if (paused && !e.held && !e.still) { e.render(e.root, 1); e.still = true; e.el = e.dur; }
        return;
      }
      if (e.still) { e.still = false; e.el = 0; }
      if (e.mode === 'hover' && !e.hover) { if (!e.atEnd) { e.render(e.root, 1); e.atEnd = true; } return; }
      e.atEnd = false;
      e.el += dt * e.rate;
      if (e.el > e.dur + (e.once ? Infinity : HOLD)) e.el = 0;
      e.render(e.root, cl(e.el / e.dur));
    });
    frame = entries.size ? requestAnimationFrame(tick) : 0;
  }
  /** Register a time-driven render. opts: { once, mode: 'hover', hoverEl, rate } */
  OR.loop = (root, render, dur, opts = {}) => {
    const e = { root, render, dur, el: 0, rate: opts.rate || 1, once: !!opts.once, mode: opts.mode, visible: false, held: false, still: false, hover: false, atEnd: false };
    render(root, opts.start != null ? opts.start : 1);
    if (opts.mode === 'hover') {
      const h = opts.hoverEl || root;
      h.addEventListener('pointerenter', () => { e.hover = true; e.el = 0; });
      h.addEventListener('pointerleave', () => { e.hover = false; e.atEnd = false; });
      h.addEventListener('focusin', () => { e.hover = true; e.el = 0; });
      h.addEventListener('focusout', () => { e.hover = false; e.atEnd = false; });
    }
    entries.add(e); io.observe(root);
    if (!frame) frame = requestAnimationFrame(tick);
    return {
      restart() { e.el = 0; e.held = false; e.still = false; if (paused) e.render(root, 1); },
      hold() { e.held = true; },
      resume() { e.held = false; },
      setRate(r) { e.rate = r; },
      draw(t) { e.render(root, t); },
      get t() { return cl(e.el / e.dur); },
      remove() { entries.delete(e); io.unobserve(root); },
    };
  };
  OR.isPaused = () => paused;

  /** Scroll-driven progress for a tall section. draw(p) gets p in [0,1].
      mode 'sticky' (default): 0 when the section top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
      mode 'pass': 0 when the top enters at the bottom of the viewport, 1 when the bottom leaves at the top. */
  OR.scrub = (section, draw, mode = 'sticky') => {
    let raf = 0;
    const prog = () => {
      const r = section.getBoundingClientRect(), H = innerHeight;
      return mode === 'pass' ? cl((H - r.top) / (r.height + H)) : cl(-r.top / Math.max(1, r.height - H));
    };
    const run = () => { raf = 0; draw(prog()); };
    const schedule = () => { raf = raf || requestAnimationFrame(run); };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    run();
    return {
      seek(p) {
        const r = section.getBoundingClientRect(), H = innerHeight, top = scrollY + r.top;
        const y = mode === 'pass' ? top - H + p * (r.height + H) : top + p * (r.height - H);
        scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      },
      redraw: run,
    };
  };

  /* ---------- demo markup helpers ---------- */
  const logo = (ch, c, sm) => `<span class="logo${sm ? ' sm' : ''}" style="--c:${c}">${ch}</span>`;
  const ring = (v, big) => `<span class="ring${big ? ' big' : ''}" style="--v:${v}"><b>${v}</b></span>`;
  const job = (ch, c, role, meta) => `${logo(ch, c)}<div class="j-main"><div class="j-role">${role}</div><div class="j-meta">${meta}</div></div>`;
  const cursor = '<svg class="cur" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2.5v13.2l3.4-3.1 2.3 5.1 2.3-1-2.3-5h4.7z" fill="#121a1e" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  OR.html = { logo, ring, job, cursor };

  /* Invented data only (demo-script.md). */
  const C = { tide: '#507484', corv: '#6b5b95', salt: '#3f6a52', quill: '#a75038', lark: '#2f5f78', penh: '#b0765a', mire: '#8a5a1c', ash: '#7a8990', brin: '#7a8990' };

  /* ---------- demos: { field, dur, html(), render(root, t) } ---------- */
  const D = (OR.demos = {});

  const RUN = [['Product Analyst', 'Tidewell Robotics', 'ok', 'Submitted'], ['Product Analyst II', 'Corvane Software', 'ok', 'Submitted'], ['Data Analyst, Growth', 'Saltmarsh Energy', 'wait', 'Held for you'], ['Senior Data Analyst', 'Quillfeather Health', 'ok', 'Submitted']];
  D.run = {
    field: 'f-hero', dur: 7000,
    html: () => `<div class="glass runcard ui"><div class="run-head"><div class="run-title">Auto Apply<span class="run-sub">Today 07:00</span></div><span class="switch"></span></div>
      <div class="nums">${['Found', 'Matched', 'Applied'].map((l, i) => `<div class="num b${i + 1}"><div class="l">${l}</div><div class="n n${i + 1}">–</div></div>`).join('')}</div>
      <ul class="rows">${RUN.map(([a, c]) => `<li class="row"><div class="r-main"><div class="r-role">${a}</div><div class="r-co">${c}</div></div><span class="chip"></span></li>`).join('')}</ul></div>`,
    render(r, t) {
      const f1 = seg(t, .03, .15), f2 = seg(t, .15, .24);
      $(r, '.n1').textContent = f1 ? fmt(142 * f1) : '–';
      $(r, '.n2').textContent = f2 ? fmt(20 * f2) : '–';
      [f1, f2, t > .24 ? 1 : 0].forEach((f, k) => tog($(r, '.b' + (k + 1)), 'on', f > 0));
      let applied = 2;
      $$(r, '.rows li').forEach((li, i) => {
        const a = .26 + i * .17, chip = $(li, '.chip');
        tog(li, 'in', t > a);
        if (t > a + .13) { chip.className = 'chip ' + RUN[i][2]; chip.textContent = RUN[i][3]; applied++; } else { chip.className = 'chip live'; chip.textContent = 'Filling'; }
      });
      $(r, '.n3').textContent = t > .24 ? `${Math.min(applied, 6)}/20` : '–';
    },
  };

  const PLAN = [['globe', '9 sources'], ['target', 'Match 80+'], ['send', 'Apply up to 20'], ['users', '3 intros']];
  D.plan = {
    field: 'f-plan', dur: 5200,
    html: () => `<div class="panel glass ui"><div class="bub me"><span class="u"></span></div><div class="aicard"><div class="ai-h">${ic('spark')}Tonight</div><ul class="lst">${PLAN.map(([i, s]) => `<li>${ic(i)}<span>${s}</span></li>`).join('')}</ul></div></div>`,
    render(r, t) {
      typed($(r, '.u'), 'Product analyst roles. Remote or hybrid. Apply tonight.', seg(t, .02, .42));
      tog($(r, '.aicard'), 'in', t > .48);
      $$(r, '.lst li').forEach((li, i) => tog(li, 'in', t > .56 + i * .1));
    },
  };

  const SRC = [['in', 'LinkedIn', '#2f5f78', 412], ['H', 'Handshake', '#a75038', 138], ['C', 'Career sites', '#c0603e', 296], ['S', 'SEEK', '#507484', 188], ['JS', 'JobStreet', '#6b5b95', 64], ['DB', 'JobsDB', '#8a5a1c', 186]];
  D.fetch = {
    field: 'f-find', dur: 5600,
    html: () => `<div class="fx ui"><div class="fx-tiles">${SRC.map(([ch, n, c]) => `<div class="fx-t glass">${logo(ch, c, 1)}<span class="fx-n">${n}</span><b class="cnt">0</b></div>`).join('')}</div>
      <svg class="fx-w" viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true">${[50, 150, 250].map((x) => `<path d="M${x} 0 C${x} 26 150 18 150 44" pathLength="100"/><path class="p" d="M${x} 0 C${x} 26 150 18 150 44" pathLength="100"/>`).join('')}</svg>
      <div class="fx-m glass"><span class="hic">${ic('merge')}</span><div class="j-main"><b class="tot">0</b><span class="j-meta">roles, one list</span></div><span class="chip mute"><b class="raw">0</b>postings</span></div></div>`,
    render(r, t) {
      let raw = 0;
      $$(r, '.fx-t').forEach((el, i) => { const f = ease(seg(t, .04 + i * .06, .34 + i * .06)), n = Math.round(SRC[i][3] * f); raw += n; tog(el, 'on', f > 0); $(el, '.cnt').textContent = fmt(n); });
      $(r, '.raw').textContent = fmt(raw);
      $$(r, '.fx-w .p').forEach((pth) => { pth.style.strokeDashoffset = String(100 - 100 * seg(t, .5, .68)); });
      const m = seg(t, .62, .9);
      tog($(r, '.fx-m'), 'in', t > .6);
      $(r, '.tot').textContent = fmt(1036 * ease(m));
    },
  };

  D.dedupe = {
    field: 'f-apply', dur: 4200,
    html: () => `<div class="stack ui">${['in', 'J', 'C'].map((s) => `<div class="job glass dj">${job('Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health · Remote')}<span class="srcb">${s}</span></div>`).join('')}<div class="merged"><span class="srcb">in</span><span class="srcb">J</span><span class="srcb">C</span></div></div>`,
    render(r, t) {
      const m = ease(seg(t, .15, .7));
      $$(r, '.dj').forEach((el, i) => { el.style.transform = `translateY(${-i * 74 * m}px)`; el.style.opacity = i === 0 ? '1' : String(1 - seg(t, .55, .72)); });
      const mg = $(r, '.merged'); mg.style.opacity = String(seg(t, .72, .85)); mg.style.transform = `translateY(${-148 * m}px)`;
    },
  };

  const DAILY = [['L', C.lark, 'Product Analyst', 'Larkmoor Freight'], ['Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health'], ['C', C.corv, 'Product Analyst II', 'Corvane Software'], ['M', C.mire, 'Product Analyst', 'Mirefield Games']];
  D.daily = {
    field: 'f-follow', dur: 4600,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('sun')}Today 06:00</span><b><span class="dn">0</span> new</b></div><ul class="rl">${DAILY.map(([ch, c, r, co]) => `<li>${job(ch, c, r, co)}<span class="dot-new"></span></li>`).join('')}</ul></div>`,
    render(r, t) {
      $$(r, '.rl li').forEach((li, i) => { const on = t > .12 + i * .16; li.style.opacity = on ? '1' : '0'; li.style.transform = on ? 'none' : 'translateY(8px)'; });
      $(r, '.dn').textContent = fmt(214 * ease(seg(t, .08, .8)));
    },
  };

  const MATCH = [['L', C.lark, 'Product Analyst', 'Larkmoor Freight', 92], ['B', C.brin, 'Senior Analyst', 'Brindle Studios', 58], ['Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health', 86], ['A', C.ash, 'Store Manager', 'Ashcombe Retail', 31], ['T', C.tide, 'Product Analyst', 'Tidewell Robotics', 91], ['P', C.penh, 'Claims Adjuster', 'Penhallow Mutual', 22], ['C', C.corv, 'Product Analyst II', 'Corvane Software', 83]];
  D.match = {
    field: 'f-find', dur: 4800,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('target')}Match 80+</span><b class="mc">1,284</b></div><ul class="rl">${MATCH.map(([ch, c, r, co, v]) => `<li data-v="${v}">${job(ch, c, r, co)}${ring(v)}</li>`).join('')}</ul></div>`,
    render(r, t) {
      $(r, '.mc').textContent = fmt(1284 - 1264 * ease(seg(t, .1, .8)));
      $$(r, '.rl li').forEach((li, i) => tog(li, 'out', +li.dataset.v < 80 && t > .2 + i * .08));
    },
  };

  const WHY = ['4 yrs product analytics · asks 3+', 'Hybrid · your preference', '$95k floor · met'];
  D.reason = {
    field: 'f-review', dur: 4600,
    html: () => `<div class="panel glass ui"><div class="rz-h">${logo('L', C.lark)}<div class="j-main"><div class="j-role">Product Analyst</div><div class="j-meta">Larkmoor Freight · Hybrid</div></div>${ring(92, true)}</div><ul class="why">${WHY.map((w) => `<li>${ic('spark')}<span>${w}</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      const rg = $(r, '.ring'), v = Math.round(92 * ease(seg(t, .02, .38)));
      rg.style.setProperty('--v', v); $(rg, 'b').textContent = v;
      $$(r, '.why li').forEach((li, i) => tog(li, 'in', t > .42 + i * .14));
    },
  };

  const PREFS = [['target', 'Analyst roles', 612], ['globe', 'Hybrid or remote', 214], ['key', '$95k+', 71], ['sliders', 'Match 80+', 20]];
  D.prefs = {
    field: 'f-people', dur: 4600,
    html: () => `<div class="panel glass ui"><div class="pf-n"><b class="pc">1,284</b><span>roles</span></div><div class="pfs">${PREFS.map(([i, s, n]) => `<span class="pf" data-n="${n}">${ic(i)}${s}</span>`).join('')}</div></div>`,
    render(r, t) {
      let n = 1284;
      $$(r, '.pf').forEach((p, i) => { const on = t > .15 + i * .18; tog(p, 'on', on); if (on) n = +p.dataset.n; });
      $(r, '.pc').textContent = fmt(n);
    },
  };

  const APPLY = [
    ['Personal details', [['Legal name', 'Wren Halloway', 'Profile'], ['Email', 'wren@halloway.example', 'Profile'], ['Phone', '(555) 010-0142', 'Profile']]],
    ['Experience', [['Job title', 'Product Analyst', 'Résumé'], ['Company', 'Pellimore Goods', 'Résumé'], ['Résumé', 'Wren_Halloway_Resume.pdf', 'Résumé v3']]],
    ['Questions', [['Years in product analytics', '4', 'Résumé'], ['Needs sponsorship', 'No', 'Profile'], ['Work style', 'Hybrid', 'Saved answer']]],
  ];
  D.apply = {
    field: 'f-apply', dur: 7200,
    html: () => `<div class="browser glass ui"><div class="b-bar"><span class="dots3"><i></i><i></i><i></i></span><span class="url">careers.tidewell.example/apply</span></div><div class="b-body"><div class="steps"><i></i><i></i><i></i><i></i><i></i></div><p class="f-title">${APPLY[2][0]}</p><div class="fields">${APPLY[2][1].map(([l, , s]) => `<div><div class="lab"><span class="ll">${l}</span><span class="src-tag">${s}</span></div><div class="inp"></div></div>`).join('')}</div></div></div>`,
    render(r, t) {
      const idx = Math.min(2, Math.floor(t * 3)), loc = t >= 1 ? 1 : t * 3 - idx, [title, fields] = APPLY[idx];
      if (r.dataset.pg !== String(idx)) {
        r.dataset.pg = idx; $(r, '.f-title').textContent = title;
        $$(r, '.ll').forEach((el, k) => (el.textContent = fields[k][0]));
        $$(r, '.src-tag').forEach((el, k) => (el.textContent = fields[k][2]));
      }
      $$(r, '.steps i').forEach((s, k) => (s.className = k < idx ? 'done' : k === idx ? 'cur' : ''));
      $$(r, '.inp').forEach((el, k) => { const f = seg(loc, .08 + k * .28, .32 + k * .28); typed(el, fields[k][1], f); });
      $$(r, '.src-tag').forEach((el, k) => tog(el, 'in', seg(loc, .08 + k * .28, .32 + k * .28) >= 1));
    },
  };

  D.answer = {
    field: 'f-review', dur: 5200,
    html: () => `<div class="ask glass ui"><p class="ask-q">Why are you interested in this role?</p><p class="ask-a an"></p><div class="srcline">${ic('file')}<span>Résumé · Pellimore Goods 2022–</span></div></div>`,
    render(r, t) {
      typed($(r, '.an'), 'Four years of product analytics at Pellimore Goods, including the funnel metrics this team owns.', seg(t, .05, .7));
      tog($(r, '.srcline'), 'in', t > .76);
    },
  };

  const CHECK = ['Answers match records', 'Résumé attached', 'Second model agrees', 'Posting still open', 'Submitted'];
  D.check = {
    field: 'f-submit', dur: 4600,
    html: () => `<div class="rec ui"><div class="rec-h"><b>Tidewell Robotics</b><span>Product Analyst</span></div><ol>${CHECK.map((s, i) => `<li${i === 4 ? ' class="last"' : ''}><span class="mk"></span><span>${s}</span><span class="t">04:3${i}</span></li>`).join('')}</ol></div>`,
    render(r, t) { $$(r, 'li').forEach((li, i) => { const a = .08 + i * .17; li.dataset.s = t > a + .12 ? 'done' : t > a ? 'cur' : ''; }); },
  };

  /* Second-model check card. root.dataset.mm === '1' plays the mismatch end state. */
  const RB = [['Company', 'Tidewell Robotics'], ['Role', 'Product Analyst'], ['Résumé', 'Résumé v3'], ['Years in product analytics', '4', '6'], ['Start date', 'In 2 weeks']];
  D.mcheck = {
    field: 'f-hero', dur: 4400,
    html: () => `<div class="mcheck glass ui"><div class="models"><span class="model ma" style="--c:#2f5f78"><i>A</i>Filled by Model A</span><span class="model mb"><i style="--c:#bf6349">B</i>Checked by Model B</span><span class="agree"></span></div>
      <ul class="rb">${RB.map(([k, v]) => `<li><span class="k">${k}</span><span class="v">${v}</span><span class="m"></span></li>`).join('')}</ul>
      <div class="verdict"><span class="j-meta">Review page · careers.tidewell.example</span><span class="chip vd"></span></div></div>`,
    render(r, t) {
      const mm = r.dataset.mm === '1', lis = $$(r, '.rb li');
      tog($(r, '.ma'), 'ok', t > .06);
      lis.forEach((li, i) => {
        const on = t > .14 + i * .13, bad = mm && i === 3;
        $(li, '.v').textContent = bad ? RB[3][2] : RB[i][1];
        li.className = on ? (bad ? 'bad' : 'ok') : '';
      });
      const end = t > .84, mb = $(r, '.mb'), ag = $(r, '.agree'), vd = $(r, '.vd');
      mb.className = 'model mb' + (end ? (mm ? ' bad' : ' ok') : '');
      ag.className = 'agree' + (end ? (mm ? ' bad' : ' ok') : '');
      vd.className = 'chip vd' + (end ? ' in ' + (mm ? 'wait' : 'ok') : '');
      vd.textContent = mm ? 'Held · needs you' : 'Submitted';
    },
  };

  /* Employer's own site: the address types, the page fills, the employer confirms. */
  D.site = {
    field: 'f-apply', dur: 4200,
    html: () => `<div class="site glass ui"><div class="b-bar"><span class="dots3"><i></i><i></i><i></i></span><span class="url">${ic('lock', 'pi lock')} <span class="ut"></span></span></div><div class="emp">${logo('T', C.tide)}<b>Tidewell Robotics</b><span class="j-meta">Careers</span></div><div class="s-body"><div class="bars"><i></i><i></i><i></i><i></i></div><div class="stamp">${ic('check')}Confirmed by employer</div></div></div>`,
    render(r, t) {
      $(r, '.ut').textContent = 'careers.tidewell.example/apply'.slice(0, Math.round(30 * seg(t, .02, .3)));
      $$(r, '.bars i').forEach((b, i) => b.style.setProperty('--w', (seg(t, .34 + i * .08, .5 + i * .08) * (40 + i * 9)) + '%'));
      tog($(r, '.stamp'), 'in', t > .8);
    },
  };

  /* Every answer traced: fields carry their source; root.dataset.hl highlights one source. */
  const TRACE = [['Years in product analytics', '4', 'Résumé'], ['Needs sponsorship', 'No', 'Profile'], ['Why this team?', 'Funnel metrics, four years…', 'Saved answer'], ['Expected start', 'In 2 weeks', 'Profile']];
  D.traced = {
    field: 'f-review', dur: 4400,
    html: () => `<div class="browser glass ui"><div class="b-bar"><span class="dots3"><i></i><i></i><i></i></span><span class="url">careers.tidewell.example/apply</span></div><div class="b-body"><p class="f-title">Questions</p><div class="fields">${TRACE.map(([l, , s]) => `<div data-src="${s}"><div class="lab"><span>${l}</span><span class="src-tag">${s}</span></div><div class="inp"></div></div>`).join('')}</div></div></div>`,
    render(r, t) {
      const hl = r.dataset.hl || '';
      $$(r, '.fields > div').forEach((d, k) => {
        const f = seg(t, .06 + k * .2, .22 + k * .2), inp = $(d, '.inp');
        typed(inp, TRACE[k][1], f);
        tog($(d, '.src-tag'), 'in', f >= 1);
        d.style.opacity = hl && d.dataset.src !== hl ? '.35' : '1';
        inp.style.boxShadow = hl && d.dataset.src === hl ? '0 0 0 3px #2f5f7826' : '';
      });
    },
  };

  /* Needs you: a missing fact holds the application (no security prompts, ever). */
  const HOLDS = [['calendar', 'Expected start date', 'Saltmarsh Energy'], ['pen', '1 question', 'Quillfeather Health'], ['file', 'Writing sample', 'Penhallow Mutual']];
  D.hold = {
    field: 'f-review', dur: 5200,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('hand')}Needs you</span><span class="btn-s pri hb">Answer${cursor}</span></div><ul class="rl">${HOLDS.map(([i, k, co]) => `<li><span class="hic">${ic(i)}</span><div class="j-main"><div class="j-role">${k}</div><div class="j-meta">${co}</div></div><span class="st">${ic('check')}</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      tog($(r, '.cur'), 'on', t > .15 && t < .4);
      tog($(r, '.hb'), 'press', t > .3 && t < .34);
      $$(r, '.rl li').forEach((li, i) => tog(li, 'done', t > .42 + i * .16));
    },
  };

  D.draft = {
    field: 'f-people', dur: 6200,
    html: () => `<div class="person glass ui"><div class="p-head"><span class="avatar">IV</span><div><div class="p-name">Ines Varga</div><div class="p-meta">Senior Data Analyst · Corvane Software</div></div></div><div class="p-tags"><span class="tg">${ic('users')}Same team</span><span class="tg">${ic('cap')}Easthaven College</span></div><div class="draft"><div class="to">To Ines · Product Analyst II</div><div class="db"></div></div><div class="p-foot"><span class="dk"></span><span class="btn-s pri">${ic('send')}Send</span></div></div>`,
    render(r, t) {
      typed($(r, '.db'), 'Hi Ines, I applied for the Product Analyst II role on your team, and I saw we both studied at Easthaven. Would you be open to a short call next week?', seg(t, .06, .8));
      $(r, '.dk').textContent = t >= .8 ? 'Draft ready' : t > .06 ? 'Drafting…' : '';
    },
  };

  const PEOPLE = [['IV', '#6b5b95', 'Ines Varga', 'Data · same team', ['users', 'cap']], ['TH', '#2f5f78', 'Theo Hartwell', 'Product', ['users']], ['MA', '#a75038', 'Mara Achebe', 'Analytics', ['cap']], ['RB', '#3f6a52', 'Rui Brannock', 'Recruiting', []], ['LS', '#7a8990', 'Lena Sorrell', 'Sales', []]];
  D.people = {
    field: 'f-follow', dur: 4600,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${logo('C', C.corv, 1)}Corvane Software</span><b>14 people</b></div><ul class="rl">${PEOPLE.map(([ini, c, n, d, b]) => `<li><span class="avatar sm" style="background:${c}">${ini}</span><div class="j-main"><div class="j-role">${n}</div><div class="j-meta">${d}</div></div><span class="bdg" style="display:flex;gap:6px;color:var(--run)">${b.map((x) => ic(x)).join('')}</span></li>`).join('')}</ul></div>`,
    render(r, t) { $$(r, '.rl li').forEach((li, i) => { li.style.opacity = t > .2 + i * .12 ? (i > 2 && t > .8 ? '.35' : '1') : '0'; }); },
  };

  D.followup = {
    field: 'f-plan', dur: 5000,
    html: () => `<div class="panel glass ui"><div class="fu-row">${ic('send')}<div class="j-main"><div class="j-role">Intro sent</div><div class="j-meta">Odette Brask · Penhallow Mutual</div></div><span class="j-meta">Nov 28</span></div><div class="days"><i></i><i></i><i></i><i></i><i></i><span class="dl">0 days</span></div><div class="fu-card">${ic('pen')}<div class="j-main"><div class="j-role">Follow-up ready</div><div class="j-meta">Odette Brask · 3 lines</div></div><span class="btn-s">Open</span></div></div>`,
    render(r, t) {
      const d = Math.min(5, Math.floor(seg(t, .05, .6) * 5.99));
      $$(r, '.days i').forEach((el, k) => tog(el, 'on', k < d));
      $(r, '.dl').textContent = `${d} business day${d === 1 ? '' : 's'}`;
      tog($(r, '.fu-card'), 'in', t > .68);
    },
  };

  const TRACK = [['T', C.tide, 'Product Analyst', 'Tidewell Robotics · Dec 4'], ['M', C.mire, 'Product Analyst', 'Mirefield Games · Dec 3'], ['C', C.corv, 'Product Analyst II', 'Corvane Software · Dec 2'], ['P', C.penh, 'Analytics Lead', 'Penhallow Mutual · Nov 26']];
  D.tracker = {
    field: 'f-follow', dur: 5200,
    html: () => `<div class="stack ui"><div class="toast glass tt">${ic('mail')}<div><div class="m-subj">Interview availability</div><div class="j-meta">Mirefield Games</div></div></div><div class="panel glass"><div class="tabs"><span>Not started</span><span>Applying</span><span class="on">Submitted <b>18</b></span><span>Closed</span></div><ul class="rl">${TRACK.map(([ch, c, r, m], i) => `<li data-i="${i}">${job(ch, c, r, m)}<span class="chip ok stg">Submitted</span></li>`).join('')}</ul></div></div>`,
    render(r, t) {
      tog($(r, '.tt'), 'in', t > .18);
      const li = $(r, '.rl li[data-i="1"]'), hit = t > .55, chip = $(li, '.stg');
      tog(li, 'hit', hit); chip.className = 'chip stg ' + (hit ? 'live' : 'ok'); chip.textContent = hit ? 'Interview' : 'Submitted';
    },
  };

  /* Undo: an email moves a row; root.dataset.undone === '1' shows it moved back. */
  D.undo = {
    field: 'f-follow', dur: 4200,
    html: () => `<div class="stack ui undo"><div class="toast glass tt">${ic('mail')}<div><div class="m-subj">Interview availability</div><div class="j-meta">recruiting@mirefield.example</div></div></div><div class="panel glass"><div class="tabs"><span>Not started</span><span>Applying</span><span class="on">Submitted</span><span>Closed</span></div><ul class="rl"><li class="mv">${job('M', C.mire, 'Product Analyst', 'Mirefield Games')}<span class="chip ok stg">Submitted</span></li><li>${job('C', C.corv, 'Product Analyst II', 'Corvane Software')}<span class="chip ok">Submitted</span></li><li>${job('P', C.penh, 'Analytics Lead', 'Penhallow Mutual')}<span class="chip ok">Submitted</span></li></ul><div class="ph" style="border:0;border-top:1px solid #17303912;margin:6px 0 0;padding:10px 0 0"><span class="j-meta ustate">&nbsp;</span><button type="button" class="btn-s undo-b">${ic('undo')}<span>Undo</span></button></div></div></div>`,
    render(r, t) {
      const undone = r.dataset.undone === '1', moved = t > .5 && !undone, li = $(r, '.mv'), chip = $(li, '.stg');
      tog($(r, '.tt'), 'in', t > .15 && t < .62 && !undone);
      tog(li, 'moved', moved); tog(li, 'hit', moved);
      chip.className = 'chip stg ' + (moved ? 'live' : 'ok'); chip.textContent = moved ? 'Interview' : 'Submitted';
      const b = $(r, '.undo-b');
      if (b) { tog(b, 'show', moved || undone); b.style.opacity = moved || undone ? '1' : '0'; b.style.pointerEvents = moved || undone ? 'auto' : 'none'; $(b, 'span').textContent = undone ? 'Redo' : 'Undo'; }
      $(r, '.ustate').textContent = undone ? 'Undone' : moved ? 'From email' : ' ';
    },
  };

  const TL = [['search', 'Found', 'Nov 30'], ['target', 'Matched 88', 'Nov 30'], ['send', 'Submitted', 'Dec 1'], ['mail', 'Confirmation', 'Dec 1'], ['calendar', 'Interview', 'Dec 5']];
  D.timeline = {
    field: 'f-apply', dur: 4600,
    html: () => `<div class="panel glass ui"><div class="rz-h">${logo('M', C.mire)}<div class="j-main"><div class="j-role">Product Analyst</div><div class="j-meta">Mirefield Games</div></div></div><ol class="tl">${TL.map(([i, s, d]) => `<li>${ic(i)}<span>${s}</span><span class="j-meta">${d}</span></li>`).join('')}</ol></div>`,
    render(r, t) { $$(r, '.tl li').forEach((li, i) => tog(li, 'in', t > .06 + i * .15)); },
  };

  const IMP = [['Penhallow Mutual', 'Analytics Lead', 'ok', 'Submitted'], ['Mirefield Games', 'Product Analyst', 'live', 'Interview'], ['Ashcombe Retail', 'Data Analyst', 'mute', 'Closed'], ['Quillfeather Health', 'Senior Data Analyst', 'ok', 'Submitted']];
  D.import = {
    field: 'f-hero', dur: 4600,
    html: () => `<div class="panel glass ui imp"><div class="ph"><span>${ic('upload')}applications.csv</span><b><span class="ic2">0</span>/4</b></div><ul class="rl">${IMP.map(([co, ro, k, s]) => `<li><span class="hic">${ic('file')}</span><div class="j-main"><div class="j-role">${co}</div><div class="j-meta">${ro}</div></div><span class="chip ${k} stg">${s}</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      let n = 0;
      $$(r, '.rl li').forEach((li, i) => { const on = t > .15 + i * .17; tog(li, 'in', on); tog(li, 'pend', !on); if (on) n++; });
      $(r, '.ic2').textContent = n;
    },
  };

  const MORN = [[6, 'send', 'Submitted'], [2, 'mail', 'Replies'], [1, 'calendar', 'Interview'], [1, 'hand', 'Needs you']];
  D.morning = {
    field: 'f-hero', dur: 4200,
    html: () => `<div class="panel glass ui wide"><div class="gm">${ic('sun')}Good morning, Wren<span class="j-meta" style="margin-left:auto;font-weight:400">07:00</span></div><div class="mnums">${MORN.map(([n, i, l]) => `<div><b data-to="${n}">0</b><span>${ic(i)}${l}</span></div>`).join('')}</div><div class="m-act"><span class="btn-s pri">Answer 1</span><span class="btn-s">Open brief</span></div></div>`,
    render(r, t) { $$(r, '.mnums b').forEach((b, i) => (b.textContent = Math.round(+b.dataset.to * ease(seg(t, .08 + i * .08, .5 + i * .08))))); },
  };

  const BRIEF = [['file', 'Posting', '6 themes'], ['mail', 'Email thread', '4'], ['users', 'Interviewers', '2'], ['pen', 'Likely questions', '8']];
  D.brief = {
    field: 'f-plan', dur: 5600,
    html: () => `<div class="panel glass ui"><div class="cal"><span class="cal-d"><small>THU</small><b>11</b></span><div class="j-main"><div class="j-role">Product Analyst · first round</div><div class="j-meta">Mirefield Games · 2:00–2:45 pm</div></div><span class="chip good">Video</span></div><ul class="bl">${BRIEF.map(([i, s, n]) => `<li>${ic(i)}<span>${s}</span><span>${n}</span></li>`).join('')}</ul><div class="ready">${ic('check')}Brief ready</div></div>`,
    render(r, t) {
      $$(r, '.bl li').forEach((li, i) => tog(li, 'in', t > .14 + i * .14));
      tog($(r, '.ready'), 'in', t > .8);
    },
  };

  const NOTES = [['file', 'Posting'], ['send', 'Application · Résumé v3'], ['mail', 'Recruiter thread'], ['calendar', 'First round · Thu']];
  D.notes = {
    field: 'f-apply', dur: 5200,
    html: () => `<div class="panel glass ui"><div class="record-h"><b>${ic('library')}Record</b><span>Mirefield Games</span></div><ol class="tl">${NOTES.map(([i, s]) => `<li>${ic(i)}<span>${s}</span></li>`).join('')}</ol><div class="note-c"><div class="j-role">${ic('pen')}Notes</div><div class="qchips"><span class="qc">Asked about churn</span><span class="qc">Next: case round</span></div></div></div>`,
    render(r, t) { $$(r, '.tl li').forEach((li, i) => tog(li, 'in', t > .05 + i * .1)); tog($(r, '.note-c'), 'in', t > .6); },
  };

  /* ---------- mounting ---------- */
  /** Mount a demo into el: <div class="field" data-demo="fetch" [data-mode="hover|manual"] */
  OR.mount = (el) => {
    const d = D[el.dataset.demo];
    if (!d || el.dataset.mounted) return null;
    el.dataset.mounted = '1';
    if (!el.querySelector(':scope > .ui')) el.insertAdjacentHTML('afterbegin', d.html());
    if (el.classList.contains('field') && ![...el.classList].some((c) => c.startsWith('f-'))) el.classList.add(d.field);
    const root = el.firstElementChild;
    if (el.dataset.mm) root.dataset.mm = el.dataset.mm;
    if (!('interactive' in el.dataset)) root.setAttribute('aria-hidden', 'true');
    if (el.dataset.mode === 'manual') { d.render(root, 1); return { root, draw: (t) => d.render(root, t) }; }
    const h = OR.loop(root, d.render, +el.dataset.dur || d.dur, { mode: el.dataset.mode, hoverEl: el.closest('[data-hover]') || el, once: 'once' in el.dataset });
    h.root = root;
    el._loop = h;
    return h;
  };
  const thumb = (f) => `<div class="thumb field ${D[f.demo].field}"><div class="thumb-in" data-demo="${f.demo}" data-mode="hover"></div></div>`;
  OR.thumb = thumb;

  /* ---------- chrome: header, product menu, mobile sheet, footer ---------- */
  function chrome() {
    const page = document.body.dataset.page || '';
    const head = $(document, '[data-site-header]');
    if (head) {
      const cards = FEATURES.map((f) => `<a class="mcard" data-hover href="${href(f.route)}"${page === f.route ? ' aria-current="page"' : ''}>${thumb(f)}<div><b>${ic(f.icon, 'ic')}${f.label}</b><span>${f.line}</span></div></a>`).join('');
      head.outerHTML = `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap top-row">
  <a class="brand" href="${href('')}" aria-label="OfferRoute, home">${LOCKUP}</a>
  <nav class="nav" aria-label="Main">
    <button type="button" class="prod-btn" aria-expanded="false" aria-controls="mega">Product${ic('chev', 'chev')}</button>
    ${PAGES.map(([r, l]) => `<a href="${href(r)}"${page === r ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
    <a href="${DEMO_URL}">Demo</a>
  </nav>
  <a class="pill" href="${href('beta')}">Join the beta</a>
  <button type="button" class="menu-btn" aria-expanded="false" aria-controls="sheet" aria-label="Menu"><span></span></button>
</div>
<div class="mega" id="mega" inert><div class="mega-in" role="region" aria-label="Product">${cards}</div></div></header>
<div class="sheet" id="sheet" inert><p class="s-k">Product</p><div class="s-grid">${FEATURES.map((f) => `<a href="${href(f.route)}">${ic(f.icon, 'ic')}${f.label}</a>`).join('')}</div>
<div class="s-links">${PAGES.map(([r, l]) => `<a href="${href(r)}">${l}</a>`).join('')}<a href="${DEMO_URL}">Demo</a></div><a class="pill lg" href="${href('beta')}">Join the beta <span class="arr" aria-hidden="true">→</span></a></div>`;
      const btn = $(document, '.prod-btn'), mega = $(document, '#mega'), top = $(document, '.top');
      let timer = 0;
      const set = (open) => { btn.setAttribute('aria-expanded', String(open)); tog(mega, 'open', open); mega.inert = !open; };
      btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
      btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(() => set(true), 90); } });
      top.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(() => set(false), 160); } });
      mega.addEventListener('pointerenter', () => clearTimeout(timer));
      const mb = $(document, '.menu-btn'), sheet = $(document, '#sheet');
      const setSheet = (o) => { mb.setAttribute('aria-expanded', String(o)); tog(sheet, 'open', o); sheet.inert = !o; document.documentElement.style.overflow = o ? 'hidden' : ''; };
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
        if (mb.getAttribute('aria-expanded') === 'true') { setSheet(false); mb.focus(); }
      });
      // the menu follows the nav in the DOM: Tab from Product walks the cards, then on to the next nav link
      const cardEls = [...mega.querySelectorAll('.mcard')];
      btn.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey && btn.getAttribute('aria-expanded') === 'true') { e.preventDefault(); cardEls[0].focus(); } });
      mega.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        const i = cardEls.indexOf(document.activeElement);
        if (e.shiftKey && i === 0) { e.preventDefault(); btn.focus(); }
        else if (!e.shiftKey && i === cardEls.length - 1) { e.preventDefault(); set(false); (btn.nextElementSibling || btn).focus(); }
      });
      document.addEventListener('click', (e) => { if (!top.contains(e.target)) set(false); });
      mb.addEventListener('click', () => setSheet(mb.getAttribute('aria-expanded') !== 'true'));
    }
    const foot = $(document, '[data-site-footer]');
    if (foot) {
      foot.outerHTML = `<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div class="foot-brand"><a href="${href('')}" aria-label="OfferRoute, home">${LOCKUP}</a></div>
    <div><h4>Product</h4><ul>${FEATURES.map((f) => `<li><a href="${href(f.route)}">${f.label}</a></li>`).join('')}</ul></div>
    <div><h4>Why OfferRoute</h4><ul>${PAGES.map(([r, l]) => `<li><a href="${href(r)}">${l}</a></li>`).join('')}<li><a href="${DEMO_URL}">Demo</a></li></ul></div>
    <div><h4>Get it</h4><ul><li><a href="${href('beta')}">Join the beta</a></li><li><a href="${href('privacy')}">Privacy</a></li></ul></div>
  </div>
  <div class="foot-base"><span>* Screens show example data with fictional companies and people. Comparison as of December 2026.</span>${OR.ACCURACY && OR.ACCURACY.note ? `<span>† ${OR.ACCURACY.note}</span>` : ''}</div>
</div></footer>`;
    }
  }

  /* ---------- comparison data (single authority for /compare and the home teaser) ----------
     Source: ../compare-evidence.json (internal, 2026-12-08). Columns are direct competitors under
     initials (owner, 2026-12-08). Only rows the evidence classes (a) structural or (b) could-but-have-not.
     Verdicts: A/B → full, P → partial, N/C → none, U → undocumented ("not documented", never "none"). */
  const ND = 'Not documented', PICK = 'Default or tailored résumé; no automatic pick between your versions';
  const COMPARE = {
    asOf: 'As of December 2026.',
    cols: [['or', 'OfferRoute'], ['S', 'Company S'], ['J', 'Company J'], ['L', 'Company L'], ['A', 'Company A']],
    rows: [
      { id: 'boards', label: 'Every board, one search', demo: 'fetch', tip: 'All sources in one run',
        v: { S: ['P', 'Career pages indexed; boards not unified'], J: ['A', 'Many boards in one feed'], L: ['P', 'A few boards'], A: ['P', 'Supported platforms only'] } },
      { id: 'dedupe', label: 'Duplicates merged', demo: 'dedupe', tip: 'One row per role',
        v: { S: ['U', ND], J: ['U', ND], L: ['U', ND], A: ['P', 'Stops repeat applications; does not merge listings'] } },
      { id: 'match', label: 'Matched to your résumé, with reasons', demo: 'reason', tip: 'Reasons on every score',
        v: { S: ['A', 'Match score with reasons'], J: ['A', 'Match score with reasons'], L: ['U', ND], A: ['A', 'Match score per role'] } },
      { id: 'site', label: 'Applies on employer sites', demo: 'site', tip: "On the employer's own form",
        v: { S: ['P', 'You click Submit'], J: ['U', ND], L: ['P', 'Boards and some forms'], A: ['U', ND] } },
      { id: 'docs', label: 'Right résumé per role', widget: 'docs', tip: 'Chosen per application',
        v: { S: ['P', PICK], J: ['P', PICK], L: ['P', PICK], A: ['P', PICK] } },
      { id: 'check', label: "Answers checked before they're sent", demo: 'mcheck', tip: 'Held if the check disagrees',
        v: { S: ['U', ND], J: ['U', ND], L: ['U', ND], A: ['U', ND] } },
      { id: 'trace', label: 'See where each answer came from', demo: 'traced', tip: 'Source on every field',
        v: { S: ['P', 'Answers kept, no sources'], J: ['U', ND], L: ['U', ND], A: ['P', 'Résumé version only'] } },
      { id: 'inbox', label: 'Tracker updates itself from your inbox', demo: 'tracker', tip: 'From your own mailbox',
        v: { S: ['P', 'Suggests; you approve'], J: ['P', 'Mail sync not stated'], L: ['P', 'Bot activity only'], A: ['P', 'Vendor inbox, not yours'] } },
      { id: 'undo', label: 'Undo a wrong update', demo: 'undo', tip: 'One click back',
        v: { S: ['U', ND], J: ['U', ND], L: ['U', ND], A: ['U', ND] } },
      { id: 'intro', label: 'Warm intros, drafted and followed up', demo: 'draft', tip: 'Tied to the application',
        v: { S: ['A', 'Intro requests, AI email'], J: ['A', 'Insider contacts'], L: ['P', 'Referral emails'], A: ['U', ND] } },
      { id: 'prep', label: 'Interview prep', demo: 'brief', tip: 'Brief from your record',
        v: { S: ['U', ND], J: ['P', 'Listed, not described'], L: ['U', ND], A: ['P', 'Mock interviews'] } },
      { id: 'local', label: 'Your data stays on your Mac', demo: 'laptop', tip: 'Key data stays local',
        v: { S: ['N', 'Cloud account'], J: ['N', 'Cloud account'], L: ['P', 'Browser; storage unstated'], A: ['N', 'Hosted dashboard'] } },
    ],
  };
  const GLYPH = { A: 'full', B: 'full', P: 'partial', N: 'none', C: 'none', U: 'undoc' };
  const GNAME = { full: 'Yes', partial: 'Partly', none: 'No', undoc: 'Not documented' };
  OR.COMPARE = COMPARE;
  const glyph = (kind) => `<span class="g ${kind}" aria-hidden="true"></span><span class="sr">${GNAME[kind]}</span>`;

  /* ---------- widgets: [data-widget="name"] ---------- */
  const W = (OR.widgets = {});

  /* liquid rim on information surfaces */
  W.liquid = (el) => {
    el.classList.add('liquid');
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%'); el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%'); });
  };

  /* accuracy stat slot: absent until OR.ACCURACY is set */
  W.stat = (el) => {
    const a = OR.ACCURACY;
    if (!a) { el.remove(); return; }
    el.classList.add('stat');
    el.innerHTML = `<b class="st-n">${a.value}</b><span class="st-l">${a.label}${a.note ? '<sup>†</sup>' : ''}</span>`;
  };

  /* reveal */
  W.reveal = (el) => {
    const o = new IntersectionObserver((cs) => cs.forEach((c) => { if (c.isIntersecting) { c.target.classList.add('in'); o.unobserve(c.target); } }), { threshold: .2 });
    o.observe(el);
  };

  /* mismatch toggle for a mcheck demo: <button data-widget="mismatch" data-for="#id"> */
  W.mismatch = (btn) => {
    const field = $(document, btn.dataset.for);
    btn.setAttribute('aria-pressed', String(field._loop.root.dataset.mm === '1'));
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      const h = field._loop; h.root.dataset.mm = on ? '1' : '0'; h.restart();
    });
  };

  /* source chips for a traced demo */
  W.sources = (wrap) => {
    const field = $(document, wrap.dataset.for);
    $$(wrap, 'button').forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      $$(wrap, 'button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', String(on));
      field._loop.root.dataset.hl = on ? b.dataset.src : '';
      field._loop.draw(paused ? 1 : field._loop.t);
    }));
  };

  /* undo button inside an undo demo */
  W.undo = (field) => {
    const h = field._loop || OR.mount(field);
    field.addEventListener('click', (e) => {
      const b = e.target.closest('.undo-b'); if (!b) return;
      const r = h.root, undone = r.dataset.undone === '1';
      r.dataset.undone = undone ? '0' : '1';
      h.hold(); h.draw(1);
    });
  };

  /* laptop data diagram (Control, How it works, home trio). data-compact for the small card. */
  const EPS = [
    { id: 'boards', label: 'Job boards', icon: 'globe', flows: [['out', 'Search terms'], ['in', 'Postings']], lit: ['Preferences'] },
    { id: 'employers', label: 'Employer sites', icon: 'building', flows: [['out', 'Profile fields'], ['out', 'Résumé file'], ['in', 'Confirmation']], lit: ['Profile', 'Résumés', 'Answers'] },
    { id: 'mail', label: 'Your mailbox', icon: 'mail', flows: [['in', 'Replies'], ['out', 'Intros you send']], lit: ['History'] },
    { id: 'models', label: 'AI models you connect', icon: 'spark', flows: [['out', 'Form questions'], ['in', 'Draft answers'], ['in', 'Check verdict']], lit: ['Answers'] },
  ];
  const LAYERS = [['user', 'Profile'], ['sliders', 'Preferences'], ['file', 'Résumés'], ['pen', 'Answers'], ['timeline', 'History']];
  W.laptop = (el) => {
    const compact = 'compact' in el.dataset;
    el.classList.add('lap'); if (compact) el.classList.add('compact');
    el.innerHTML = `<svg class="wires" aria-hidden="true"></svg>
      ${EPS.map((e, i) => `<button type="button" class="ep p${i + 1}${i % 2 ? ' r' : ''}" data-ep="${e.id}" aria-pressed="false"><span class="ep-b">${ic(e.icon)}${e.label}</span><span class="flows">${e.flows.map(([d, s]) => `<span class="flow${d === 'in' ? ' in-dir' : ''}">${d === 'in' ? '←' : '→'} ${s}</span>`).join('')}</span></button>`).join('')}
      <div class="lap-mac"><div class="mac-screen"><div class="mac-in ui">${LAYERS.slice(0, compact ? 4 : 5).map(([i, l]) => `<div class="layer" data-l="${l}">${ic(i)}${l}</div>`).join('')}</div></div><div class="mac-base"></div><div class="mac-lbl">${ic('lock')}Your Mac</div></div>`;
    const svg = $(el, '.wires'), mac = $(el, '.mac-screen'), eps = $$(el, '.ep');
    const draw = () => {
      const R = el.getBoundingClientRect(), M = mac.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
      svg.innerHTML = eps.map((b) => {
        const B = $(b, '.ep-b').getBoundingClientRect();
        const bx = B.left + B.width / 2 - R.left, by = B.top + B.height / 2 - R.top;
        const mx = M.left + M.width / 2 - R.left, my = M.top + M.height / 2 - R.top;
        const side = bx < mx ? -1 : 1;
        const sx = Math.abs(bx - mx) < M.width / 2 ? bx : mx + side * M.width / 2, sy = Math.abs(bx - mx) < M.width / 2 ? (by < my ? M.top - R.top : M.bottom - R.top) : my;
        const ex = Math.abs(bx - mx) < M.width / 2 ? bx : bx - side * B.width / 2, ey = by;
        const cx = (sx + ex) / 2;
        return `<path data-ep="${b.dataset.ep}" d="M${sx},${sy} C${cx},${sy} ${cx},${ey} ${ex},${ey}"/>`;
      }).join('');
      sel(cur);
    };
    let cur = '';
    const sel = (id) => {
      cur = id;
      eps.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ep === id)));
      $$(svg, 'path').forEach((p) => { tog(p, 'on', p.dataset.ep === id); tog(p, 'dim', id && p.dataset.ep !== id); });
      const lit = id ? EPS.find((e) => e.id === id).lit : [];
      $$(el, '.layer').forEach((l) => tog(l, 'lit', lit.includes(l.dataset.l)));
    };
    eps.forEach((b) => b.addEventListener('click', () => sel(cur === b.dataset.ep ? '' : b.dataset.ep)));
    new ResizeObserver(draw).observe(el);
    if (el.dataset.start) setTimeout(() => sel(el.dataset.start), 50);
    const macBox = $(el, '.lap-mac');
    el.addEventListener('pointermove', (e) => {
      if (reduce) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      macBox.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    });
    el.addEventListener('pointerleave', () => { macBox.style.transform = ''; });
  };

  /* auto-submit switch with two end states (Home §7, Control §3) */
  W.autosubmit = (el) => {
    el.classList.add('asw');
    const STEPS = ['Found', 'Filled', 'Checked', 'Submit'];
    el.innerHTML = `<div class="asw-top" data-ui><button type="button" class="big-tog" role="switch" aria-checked="true"><span class="sw"></span><span>Auto-submit</span><span class="st-l">On</span></button></div>
      <div class="asw-card glass ui"><div class="th-top">${logo('T', C.tide)}<div class="j-main"><div class="j-role">Product Analyst</div><div class="j-meta">Tidewell Robotics · careers.tidewell.example</div></div><span class="chip live as-chip">Applying</span></div>
      <ol class="asw-steps">${STEPS.map((s) => `<li><i></i><span>${s}</span></li>`).join('')}</ol>
      <div class="asw-end"><div class="e-on">${ic('check')}<b style="font-size:14px">Submitted</b><span class="chip ok">Confirmed by employer</span></div><div class="e-off"><span class="chip wait">Review page</span><button type="button" class="btn-s pri sub-b">${ic('send')}Submit</button></div></div></div>`;
    const sw = $(el, '.big-tog'), card = $(el, '.asw-card');
    let on = true, manual = false;
    const render = (r, t) => {
      const lis = $$(r, '.asw-steps li');
      lis.forEach((li, i) => {
        const f = i < 3 ? seg(t, i * .22, i * .22 + .2) : (on || manual ? seg(t, .68, .8) : 0);
        li.style.setProperty('--f', f * 100 + '%');
        tog(li, 'stop', !on && !manual && i === 3);
      });
      const done = t > .82;
      const chip = $(r, '.as-chip');
      if (done && (on || manual)) { chip.className = 'chip ok as-chip'; chip.textContent = 'Submitted'; }
      else if (done) { chip.className = 'chip wait as-chip'; chip.textContent = 'Waiting for you'; }
      else { chip.className = 'chip live as-chip'; chip.textContent = 'Applying'; }
      tog($(r, '.e-on'), 'in', done && (on || manual));
      tog($(r, '.e-off'), 'in', done && !on && !manual);
      if (!on && !manual) $(r, '.e-off').style.display = '';
      $(r, '.e-on').style.display = done && !on && !manual ? 'none' : '';
      $(r, '.e-off').style.display = done && !on && !manual ? '' : 'none';
    };
    const h = OR.loop(card, render, 3400, { once: true, start: 1 });
    sw.addEventListener('click', () => {
      on = !on; manual = false;
      sw.setAttribute('aria-checked', String(on)); $(sw, '.st-l').textContent = on ? 'On' : 'Off';
      h.restart();
    });
    $(el, '.sub-b').addEventListener('click', () => { manual = true; h.draw(1); });
  };

  /* mini matrix (home teaser) */
  W.minimatrix = (el) => {
    const cols = COMPARE.cols, ids = (el.dataset.rows || '').split(' ').filter(Boolean);
    const rows = ids.length ? COMPARE.rows.filter((r) => ids.includes(r.id)) : COMPARE.rows;
    el.innerHTML = `<table data-ui><caption class="sr">OfferRoute compared with four competitors</caption><thead><tr><th scope="col"><span class="sr">Capability</span></th>${cols.map(([k, n]) => `<th scope="col" class="${k === 'or' ? 'or' : ''}">${k === 'or' ? n : n.replace('Company ', '')}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((r) => `<tr><th scope="row">${r.label}</th>${cols.map(([k]) => k === 'or' ? `<td class="or">${glyph('full')}</td>` : `<td title="${r.v[k][1]}">${glyph(GLYPH[r.v[k][0]])}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="foot-r" data-ui><span>${['full', 'partial', 'none', 'undoc'].filter((g) => g === 'full' || rows.some((r) => Object.values(r.v).some((x) => GLYPH[x[0]] === g))).map((g) => `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px">${glyph(g).replace('<span class="sr">', '<span>')}</span>`).join('')}</span></div>`;
    W.reveal(el);
  };

  /* the closing overnight dial (home §9), scroll-driven */
  W.dial = (el) => {
    const N = 8, R = 180;
    el.innerHTML = `<svg class="dial" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="${R}" stroke="#17303912" stroke-width="1.5"/>
      <circle class="arc" cx="200" cy="200" r="${R}" stroke="#507484" stroke-opacity=".38" stroke-width="2.5" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 200 200)" stroke-linecap="round"/>
      ${Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r1 = i % 3 ? 172 : 164; return `<line x1="${200 + Math.sin(a) * r1}" y1="${200 - Math.cos(a) * r1}" x2="${200 + Math.sin(a) * 176}" y2="${200 - Math.cos(a) * 176}" stroke="#17303922" stroke-width="1"/>`; }).join('')}
      <line class="hand" x1="200" y1="200" x2="200" y2="40" stroke="#507484" stroke-opacity=".3" stroke-width="1.5" stroke-linecap="round"/><circle cx="200" cy="200" r="3" fill="#507484" fill-opacity=".4"/></svg>`;
    const sec = el.closest('section'), arc = $(el, '.arc'), hand = $(el, '.hand'), lbl = $(sec, '.dial-t');
    OR.scrub(sec, (p) => {
      const f = seg(p, .04, .8), mins = 23 * 60 + f * 8 * 60, m = Math.round(mins) % 1440;
      arc.setAttribute('stroke-dasharray', `${f * 100 * (N / 12)} 100`);
      hand.setAttribute('transform', `rotate(${f * 240} 200 200)`);
      if (lbl) lbl.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
      tog(sec, 'done', f >= 1);
    });
  };

  /* ---------- the one-record thread (home §3), scroll-driven ---------- */
  const STATIONS = [
    { n: 'Found', to: 'auto-fetch', chip: ['mute', 'Found today'] },
    { n: 'Matched', to: 'job-matches', chip: ['good', 'Match 91'] },
    { n: 'Applied', to: 'auto-apply', chip: ['live', 'Applying'] },
    { n: 'Checked', to: 'auto-apply', chip: ['ok', 'Submitted'] },
    { n: 'Introduced', to: 'networking', chip: ['ok', 'Submitted'] },
    { n: 'Replied', to: 'job-tracker', chip: ['good', 'Interview'] },
    { n: 'Interview', to: 'assistant', chip: ['good', 'Thu 2:00 pm'] },
  ];
  const TLAYERS = [['file', 'Posting', '3 sources', 0], ['target', 'Match 91', 'with reasons', 1], ['file', 'Résumé v3', 'chosen', 2], ['pen', '14 answers · traced', '', 2], ['check', 'Second model ✓', '', 3], ['users', 'Intro · Ines Varga', '', 4], ['mail', 'Reply · Interview', 'from email', 5], ['calendar', 'Brief ready', '', 6]];
  const VIEWS = [
    () => `${[['in', 'LinkedIn'], ['H', 'Handshake'], ['C', 'Careers page']].map(([b, s]) => `<div class="tv-src">${ic('globe')}<span>Product Analyst · ${s}</span><span class="srcb">${b}</span></div>`).join('')}<div class="tv-move"><span class="chip ok mg">${ic('merge')}Merged · one row</span></div>`,
    () => `<div class="tv-big">${ring(0, true)}<ul class="why" style="margin:0">${['4 yrs product analytics · asks 3+', 'Hybrid · your preference', '$95k floor · met'].map((w) => `<li>${ic('spark')}<span>${w}</span></li>`).join('')}</ul></div>`,
    () => `<div class="mini-url">${ic('lock')}<span class="ut"></span></div><div class="fields">${[['Legal name', 'Wren Halloway', 'Profile'], ['Résumé', 'Wren_Halloway_Resume.pdf', 'Résumé v3'], ['Why this team?', 'Four years of funnel work…', 'Saved answer']].map(([l, v, s]) => `<div><div class="lab"><span>${l}</span><span class="src-tag">${s}</span></div><div class="inp" data-v="${v}"></div></div>`).join('')}</div>`,
    () => `<div class="models"><span class="model ma" style="--c:#2f5f78"><i>A</i>Filled by Model A</span><span class="model mb"><i style="--c:#bf6349">B</i>Checked by Model B</span><span class="agree"></span></div><ul class="rb">${[['Company', 'Tidewell Robotics'], ['Résumé', 'Résumé v3'], ['Answers', '14 of 14']].map(([k, v]) => `<li><span class="k">${k}</span><span class="v">${v}</span><span class="m"></span></li>`).join('')}</ul><div class="verdict"><span class="chip ok vd">Submitted</span><span class="chip good vd2">${ic('building')}Confirmed by employer</span></div>`,
    () => `<div class="p-head"><span class="avatar">IV</span><div><div class="p-name">Ines Varga</div><div class="p-meta">Same team · Easthaven College</div></div><span class="chip ok sent" style="margin-left:auto">Sent</span></div><div class="draft" style="min-height:96px"><div class="to">To Ines · Product Analyst</div><div class="db"></div></div>`,
    () => `<div class="tv-mail"><span class="hic">${ic('mail')}</span><div class="j-main"><div class="j-role">Interview availability</div><div class="j-meta">recruiting@tidewell.example</div></div><span class="j-meta">06:40</span></div><div class="tv-move"><span class="chip ok c1">Submitted</span>${ic('arrow')}<span class="chip good c2">Interview</span><span class="chip mute c3">${ic('mail')}From email</span></div>`,
    () => `<div class="cal"><span class="cal-d"><small>THU</small><b>11</b></span><div class="j-main"><div class="j-role">First round · 2:00 pm</div><div class="j-meta">Tidewell Robotics · 2 interviewers</div></div></div><ul class="bl" style="grid-template-columns:1fr 1fr;display:grid">${[['file', 'Posting'], ['mail', 'Thread'], ['users', 'People'], ['pen', 'Your answers']].map(([i, s]) => `<li>${ic(i)}<span>${s}</span></li>`).join('')}</ul><div class="ready">${ic('check')}Brief ready</div>`,
  ];
  const VR = [
    (v, t) => { const m = ease(seg(t, .2, .7)); $$(v, '.tv-src').forEach((s, i) => { s.style.transform = `translateY(${-i * 52 * m}px)`; s.style.opacity = i === 0 ? '1' : String(1 - seg(t, .55, .72)); }); $(v, '.tv-move').style.opacity = String(seg(t, .7, .85)); $(v, '.tv-move').style.transform = `translateY(${-104 * m}px)`; },
    (v, t) => { const rg = $(v, '.ring'), n = Math.round(91 * ease(seg(t, .05, .45))); rg.style.setProperty('--v', n); $(rg, 'b').textContent = n; $$(v, '.why li').forEach((li, i) => tog(li, 'in', t > .45 + i * .15)); },
    (v, t) => { $(v, '.ut').textContent = 'careers.tidewell.example/apply'.slice(0, Math.round(30 * seg(t, .02, .25))); $$(v, '.fields > div').forEach((d, k) => { const f = seg(t, .28 + k * .22, .46 + k * .22); typed($(d, '.inp'), $(d, '.inp').dataset.v, f); tog($(d, '.src-tag'), 'in', f >= 1); }); },
    (v, t) => { tog($(v, '.ma'), 'ok', t > .05); $$(v, '.rb li').forEach((li, i) => (li.className = t > .15 + i * .15 ? 'ok' : '')); tog($(v, '.mb'), 'ok', t > .62); tog($(v, '.agree'), 'ok', t > .62); $(v, '.vd').style.opacity = t > .72 ? '1' : '0'; $(v, '.vd2').style.opacity = t > .86 ? '1' : '0'; },
    (v, t) => { typed($(v, '.db'), 'Hi Ines, I just applied for the Product Analyst role on your team. We both studied at Easthaven. Open to a short call?', seg(t, .05, .75)); $(v, '.sent').style.opacity = t > .85 ? '1' : '0'; },
    (v, t) => { const m = $(v, '.tv-mail'); m.style.opacity = String(seg(t, .02, .2)); m.style.transform = `translateY(${(1 - ease(seg(t, .02, .25))) * -14}px)`; $(v, '.c1').style.opacity = t > .45 ? '.4' : '1'; $(v, '.c2').style.opacity = String(seg(t, .45, .6)); $(v, '.c3').style.opacity = String(seg(t, .7, .85)); },
    (v, t) => { $$(v, '.bl li').forEach((li, i) => tog(li, 'in', t > .15 + i * .14)); tog($(v, '.ready'), 'in', t > .8); },
  ];
  W.thread = (sec) => {
    const N = STATIONS.length, END = .9;
    sec.innerHTML = `<div class="wrap th-sticky">
      <div class="th-head"><h2 class="th-t">From first search to final round, <em>on autopilot.</em></h2><p class="th-e h2" aria-hidden="true">One role. <em>One record.</em></p></div>
      <div class="th-stage field f-hero"><div class="th-card glass ui" aria-hidden="true"><div class="th-top">${logo('T', C.tide)}<div class="j-main"><div class="j-role">Product Analyst</div><div class="j-meta">Tidewell Robotics · Hybrid</div></div><span class="chip th-chip"></span></div><div class="th-views">${VIEWS.map((f, i) => `<div class="th-v" data-v="${i}">${f()}</div>`).join('')}</div></div></div>
      <aside class="th-record record glass ui" aria-hidden="true"><div class="record-h"><b>${ic('library')}Record</b><span>Tidewell Robotics</span></div><ol class="layers">${TLAYERS.map(([i, s, m]) => `<li>${ic(i)}${s}${m ? `<em>${m}</em>` : ''}</li>`).join('')}</ol></aside>
      <nav class="th-rail" aria-label="Stations" data-ui><div class="rail-track"><div class="rail-fill"></div><button type="button" class="rail-knob" role="slider" aria-label="Scrub through the stations" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="1"></button></div>
        <ol class="stations">${STATIONS.map((s, i) => `<li><a href="${href(s.to)}">${s.n}</a><span class="open">Open →</span></li>`).join('')}</ol></nav></div>`;
    const track = $(sec, '.rail-track'), fill = $(sec, '.rail-fill'), knob = $(sec, '.rail-knob'), lis = $$(sec, '.stations li');
    // dots sit on the track at each station centre
    STATIONS.forEach((s, i) => track.insertAdjacentHTML('beforeend', `<button type="button" class="sdot" style="left:${(i / (N - 1)) * 100}%" aria-label="Go to ${s.n}" tabindex="-1"></button>`));
    const dots = $$(track, '.sdot'), views = $$(sec, '.th-v'), layers = $$(sec, '.layers li'), chip = $(sec, '.th-chip');
    let lastS = -1, curP = 0;
    const draw = (p) => {
      curP = p;
      const x = Math.min(N - .001, (p / END) * N), s = Math.floor(x), lt = paused ? 1 : cl((x - s) / .72), end = p >= END;
      tog(sec, 'end', end);
      if (s !== lastS) {
        views.forEach((v, i) => tog(v, 'on', i === s));
        lis.forEach((li, i) => { tog(li, 'on', i === s); tog(li, 'past', i < s); });
        dots.forEach((d, i) => tog(d, 'on', i <= s));
        chip.className = 'chip th-chip ' + STATIONS[s].chip[0]; chip.textContent = STATIONS[s].chip[1];
        knob.setAttribute('aria-valuenow', s + 1); knob.setAttribute('aria-valuetext', STATIONS[s].n);
        lastS = s;
      }
      VR[s](views[s], end ? 1 : lt);
      layers.forEach((l) => { const at = +TLAYERS[layers.indexOf(l)][3]; const on = at < s || (at === s && (lt > .6 || end)); tog(l, 'in', on); tog(l, 'new', on && at === s && !end); });
      const f = cl((x - .5) / (N - 1));
      fill.style.width = f * 100 + '%'; knob.style.left = f * 100 + '%';
    };
    const sc = OR.scrub(sec, draw);
    const toP = (f) => ((f * (N - 1)) + .5) / N * END;
    const fromX = (clientX) => { const r = track.getBoundingClientRect(); return cl((clientX - r.left) / r.width); };
    let drag = false;
    const jump = (p) => { const r = sec.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight), behavior: 'auto' }); };
    knob.addEventListener('pointerdown', (e) => { drag = true; knob.setPointerCapture(e.pointerId); });
    knob.addEventListener('pointermove', (e) => { if (drag) jump(toP(fromX(e.clientX))); });
    knob.addEventListener('pointerup', () => { drag = false; });
    track.addEventListener('pointerdown', (e) => { if (e.target === track || e.target === fill) jump(toP(fromX(e.clientX))); });
    dots.forEach((d, i) => d.addEventListener('click', () => sc.seek(toP(i / (N - 1)) + .02)));
    knob.addEventListener('keydown', (e) => {
      const s = Math.min(N - 1, Math.floor((curP / END) * N));
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = Math.min(N - 1, s + 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = Math.max(0, s - 1);
      if (e.key === 'Home') n = 0; if (e.key === 'End') n = N - 1;
      if (n !== null) { e.preventDefault(); jump(toP(n / (N - 1)) + .03); }
    });
  };

  /* ---------- How it works ---------- */
  const SLABS = [['user', 'Profile', ['Name', 'Contact', 'Work rights']], ['sliders', 'Preferences', ['Roles', 'Hybrid', '$95k+']], ['file', 'Documents', ['Résumé v3', 'Cover notes']], ['timeline', 'History', ['Answers', 'Replies', 'Contacts']]];
  W.stack = (sec) => {
    const set = $(sec, '.slab-set');
    set.innerHTML = SLABS.map(([i, l, bits]) => `<div class="slab glass ui"><span class="lbl">${ic(i, 'ic')}${l}</span><span class="bits">${bits.map((b) => `<span>${b}</span>`).join('')}</span></div>`).join('') + `<div class="slab glass ui rec-slab"><span class="lbl">${ic('library', 'ic')}Record</span></div>`;
    const slabs = $$(set, '.slab'), rec = slabs.pop();
    let tx = 0, ty = 0;
    const draw = (p) => {
      const c = ease(seg(p, .1, .75));
      slabs.forEach((s, i) => {
        const off = (i - 1.5) * 96 * (1 - c);
        s.style.transform = `translateY(${off}px) translateZ(${(1.5 - i) * 30 * (1 - c)}px) rotateX(${34 * (1 - c * .5)}deg)`;
        s.style.opacity = String(1 - seg(p, .62, .78));
      });
      rec.style.opacity = String(seg(p, .66, .82));
      rec.style.transform = `rotateX(${34 * .5}deg) scale(${.94 + .06 * seg(p, .66, .9)})`;
      set.style.transform = `rotateY(${tx}deg) rotateX(${ty}deg)`;
    };
    const sc = OR.scrub(sec, draw);
    sec.addEventListener('pointermove', (e) => { if (reduce) return; tx = ((e.clientX / innerWidth) - .5) * 14; ty = -((e.clientY / innerHeight) - .5) * 8; sc.redraw(); });
  };

  W.beforeafter = (el) => {
    const range = $(el, '.ba-range');
    const set = () => el.style.setProperty('--x', range.value + '%');
    range.addEventListener('input', set); set();
  };

  const MODS = [
    ['assistant', 'Assistant', 'spark', ['Preferences', 'History'], ['Plan']],
    ['auto-fetch', 'Auto Fetch', 'globe', ['Preferences'], ['Roles']],
    ['job-matches', 'Job Matches', 'target', ['Résumés', 'Preferences'], ['Scores']],
    ['auto-apply', 'Auto Apply', 'send', ['Profile', 'Résumés', 'Answers'], ['Answers', 'History']],
    ['job-tracker', 'Job Tracker', 'library', ['Email'], ['Stage']],
    ['networking', 'Networking', 'users', ['Résumés', 'Contacts'], ['Contacts']],
    ['interview', 'Interview Prep', 'calendar', ['History', 'Answers'], ['Brief']],
  ];
  const CORE = ['Profile', 'Preferences', 'Résumés', 'Answers', 'History', 'Contacts', 'Email', 'Roles', 'Scores', 'Stage', 'Plan', 'Brief'];
  W.radial = (el) => {
    const N = MODS.length;
    let rx = el.clientWidth < 520 ? 29 : 42, cur = 'job-tracker', nodes = [];
    const pos = (i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(a) * rx, 50 + Math.sin(a) * 42]; };
    const build = () => {
    el.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse class="orbit" cx="50" cy="50" rx="${rx}" ry="42" vector-effect="non-scaling-stroke"/>${MODS.map((m, i) => { const [x, y] = pos(i), L = Math.hypot(50 - x, 50 - y), ox = -(50 - y) / L * 1.1, oy = (50 - x) / L * 1.1; return `<path class="rd" data-m="${m[0]}" d="M${50 + ox},${50 + oy} L${x + ox},${y + oy}" vector-effect="non-scaling-stroke"/><path class="wr" data-m="${m[0]}" d="M${x - ox},${y - oy} L${50 - ox},${50 - oy}" vector-effect="non-scaling-stroke"/>`; }).join('')}</svg>
      <div class="loop-core record glass ui"><div class="record-h"><b>${ic('library')}Record</b></div><div class="cl">${CORE.map((c) => `<span data-c="${c}">${c}</span>`).join('')}</div></div>
      ${MODS.map((m, i) => { const [x, y] = pos(i); return `<button type="button" class="node" style="left:${x}%;top:${y}%" data-m="${m[0]}" aria-pressed="false">${ic(m[2], 'ic')}${m[1]}</button>`; }).join('')}`;
      nodes = $$(el, '.node');
      nodes.forEach((n) => n.addEventListener('click', () => sel(n.dataset.m)));
      sel(cur);
    };
    const sel = (id) => {
      cur = id;
      const m = MODS.find((x) => x[0] === id);
      nodes.forEach((n) => n.setAttribute('aria-pressed', String(n.dataset.m === id)));
      $$(el, '.rd, .wr').forEach((p) => tog(p, 'on', p.dataset.m === id));
      $$(el, '.cl span').forEach((s) => { tog(s, 'r', m[3].includes(s.dataset.c)); tog(s, 'w', m[4].includes(s.dataset.c)); });
    };
    build();
    new ResizeObserver(() => { const r = el.clientWidth < 520 ? 29 : 42; if (r !== rx) { rx = r; build(); } }).observe(el);
  };

  W.weeks = (el) => {
    const W3 = [['Week 1', 6, 1], ['Week 3', 3, 4], ['Week 6', 0, 7]];
    el.innerHTML = W3.map(([w, nNew], k) => `<div class="wk glass ui"><div class="wk-h"><span>${w}</span><span class="j-meta">${['Tidewell', 'Corvane', 'Mirefield'][k]} · 12 fields</span></div><div class="pips">${Array.from({ length: 12 }, () => '<i></i>').join('')}</div><div class="saved">${ic('pen')}<span>Saved answers</span><span class="bar"><i></i></span></div></div>`).join('');
    const cards = $$(el, '.wk');
    const render = (r, t) => cards.forEach((c, k) => {
      const nNew = W3[k][1], f = seg(t, k * .25, k * .25 + .45);
      $$(c, '.pips i').forEach((p, i) => { const on = f * 12 > i; p.className = on ? (i >= 12 - nNew ? 'n' : 's') : ''; });
      $(c, '.saved .bar i').style.width = (f * (20 + k * 38)) + '%';
    });
    OR.loop(el, render, 5200);
  };

  /* ---------- Compare ---------- */
  W.matrix = (el) => {
    const cols = COMPARE.cols, side = $(document, el.dataset.side);
    el.innerHTML = `<div class="strip"></div><div class="rowglow"></div><table data-ui><caption class="sr">OfferRoute and four competitors, by capability</caption>
      <thead><tr><th scope="col"><span class="sr">Capability</span></th>${cols.map(([k, n]) => `<th scope="col" class="${k === 'or' ? 'or' : ''}"><span class="co">${k === 'or' ? `<i>${MARK}</i>` : `<i>${k}</i>`}<span>${k === 'or' ? n : n}</span></span></th>`).join('')}</tr></thead>
      <tbody>${COMPARE.rows.map((r) => `<tr class="deal" data-row="${r.id}"><th scope="row">${r.label}</th>${cols.map(([k]) => k === 'or'
        ? `<td class="or"><button type="button" class="cell" data-tip="${r.tip}" data-row="${r.id}" aria-pressed="false" aria-label="${r.label}: OfferRoute, yes. Play example">${glyph('full')}</button></td>`
        : `<td><span class="cell" tabindex="0" data-tip="${r.v[k][1]}">${glyph(GLYPH[r.v[k][0]])}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const strip = $(el, '.strip'), glow = $(el, '.rowglow'), tip = document.createElement('div');
    tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
    const place = () => {
      const R = el.getBoundingClientRect(), th = $(el, 'thead th.or').getBoundingClientRect();
      strip.style.left = th.left - R.left + 'px'; strip.style.width = th.width + 'px';
    };
    new ResizeObserver(place).observe(el);
    el.addEventListener('pointermove', (e) => {
      const tr = e.target.closest('tbody tr'); if (!tr) return;
      const R = el.getBoundingClientRect(), T = tr.getBoundingClientRect();
      glow.style.transform = `translateY(${T.top - R.top}px)`; glow.style.height = T.height + 'px';
    });
    const showTip = (c) => { const b = c.getBoundingClientRect(); tip.textContent = c.dataset.tip; tip.classList.add('in'); const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.left + b.width / 2 - w / 2)) + 'px'; tip.style.top = b.top - 38 + 'px'; };
    $$(el, '.cell').forEach((c) => {
      c.addEventListener('pointerenter', () => showTip(c));
      c.addEventListener('focus', () => showTip(c));
      c.addEventListener('pointerleave', () => tip.classList.remove('in'));
      c.addEventListener('blur', () => tip.classList.remove('in'));
    });
    addEventListener('scroll', () => tip.classList.remove('in'), { passive: true });
    // side panel: OfferRoute cell plays that capability
    const play = (id) => {
      const row = COMPARE.rows.find((r) => r.id === id);
      $$(el, 'td.or .cell').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.row === id)));
      if (!side) return;
      $(side, '.side-h').innerHTML = `${ic('check', 'ic')}${row.label}`;
      const stage = $(side, '.side-stage');
      stage.innerHTML = '';
      const f = document.createElement('div');
      if (row.widget) { f.className = 'field'; const w = document.createElement('div'); f.appendChild(w); stage.appendChild(f); W[row.widget](w); }
      else if (row.demo === 'laptop') { f.className = 'field f-hero'; f.style.padding = '18px 10px'; const l = document.createElement('div'); l.dataset.compact = ''; l.dataset.start = 'employers'; f.appendChild(l); stage.appendChild(f); W.laptop(l); }
      else { f.className = 'field'; f.dataset.demo = row.demo; if (row.demo === 'undo') { f.dataset.interactive = ''; f.dataset.once = ''; } stage.appendChild(f); OR.mount(f); if (row.demo === 'undo') W.undo(f); if (row.demo === 'mcheck') { f._loop.root.dataset.mm = '0'; } }
    };
    $$(el, 'td.or .cell').forEach((c) => c.addEventListener('click', () => play(c.dataset.row)));
    play(COMPARE.rows[0].id);
    // deal rows in on reveal
    const o = new IntersectionObserver((cs) => { if (cs[0].isIntersecting) { $$(el, 'tbody tr').forEach((tr, i) => setTimeout(() => tr.classList.remove('deal'), reduce ? 0 : 120 * i)); o.disconnect(); } }, { threshold: .15 });
    o.observe(el);
  };

  /* where your data lives: a vendor cloud vs your Mac (cap 5, structural) */
  W.datalives = (el) => {
    const items = ['Profile', 'Résumés', 'Answers', 'Inbox'];
    el.innerHTML = `<div class="dl2 glass ui"><div class="dl-cloud">${ic('cloud', 'ic')}<span>Vendor account</span><div class="dl-bits">${items.map((s) => `<span>${s}</span>`).join('')}</div></div><svg class="dl-up" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M20,60 C20,30 50,30 50,0"/><path d="M50,60 L50,0"/><path d="M80,60 C80,30 50,30 50,0"/></svg><div class="dl-dev">${ic('laptop', 'ic')}<span>Browser</span></div></div>
      <div class="dl2 glass ui on"><div class="dl-cloud ghost">${ic('globe', 'ic')}<span>Boards · employers · mail · models</span></div><svg class="dl-up" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50,60 L50,0"/></svg><div class="dl-dev mac">${ic('lock', 'ic')}<span>Your Mac</span><div class="dl-bits">${items.map((s) => `<span>${s}</span>`).join('')}</div></div></div>`;
  };

  W.receipt = (el) => {
    const FIELDS = [['Legal name', 'Wren Halloway', 'Profile', 'profile.name'], ['Résumé', 'Résumé v3', 'Résumé', 'Wren_Halloway_Resume.pdf · chosen for this role'], ['Years in product analytics', '4', 'Résumé', 'Pellimore Goods 2021–'], ['Needs sponsorship', 'No', 'Profile', 'profile.work_rights'], ['Why this team?', 'Funnel metrics…', 'Saved answer', 'saved Nov 18 · used 3×']];
    el.innerHTML = `<div class="rcpt glass ui"><div class="th-top" style="padding-bottom:10px">${logo('T', C.tide)}<div class="j-main"><div class="j-role">Product Analyst</div><div class="j-meta">Tidewell Robotics · careers.tidewell.example</div></div><span class="chip ok">Submitted</span></div>
        ${FIELDS.map(([k, v, s, x]) => `<details><summary><span class="k">${k}</span><span class="v">${v}</span><span class="src-tag in">${s}</span>${ic('chev', 'chev2')}</summary><div class="exp">${ic('file')}<code>${x}</code></div></details>`).join('')}
        <div class="rcpt-foot"><span class="chip ok">${ic('check')}Second model agrees</span><span class="chip good">Confirmed by employer</span><span class="j-meta">Dec 4 · 04:34</span></div></div>`;
  };

  /* ---------- Control ---------- */
  W.needs = (el) => {
    const ITEMS = [['calendar', 'Expected start date', 'Saltmarsh Energy', ['In 2 weeks', 'In a month']], ['building', 'Open to relocating?', 'Larkmoor Freight', ['Yes', 'No']], ['pen', 'Salary expectation', 'Quillfeather Health', ['$95k', '$105k']]];
    el.innerHTML = `<div class="needs glass ui"><div class="ph"><span>${ic('hand')}Needs you</span><span class="j-meta"><b class="qn">3</b> left · <b class="qd">0</b> done</span></div><ul class="rl">${ITEMS.map(([i, q, co, a]) => `<li><span class="hic">${ic(i)}</span><div class="j-main"><div class="j-role">${q}</div><div class="j-meta">${co}</div></div><span class="st">${ic('check')}</span><div class="ans">${a.map((x) => `<button type="button" class="btn-s">${x}</button>`).join('')}</div></li>`).join('')}</ul></div>`;
    const qn = $(el, '.qn'), qd = $(el, '.qd');
    $$(el, '.ans button').forEach((b) => b.addEventListener('click', () => { const li = b.closest('li'); if (li.classList.contains('done')) return; li.classList.add('done'); qn.textContent = +qn.textContent - 1; qd.textContent = +qd.textContent + 1; const nxt = $(el, 'li:not(.done) .ans button'); if (nxt) nxt.focus(); }));
  };

  W.log = (el) => {
    const L = [
      ['04:30', 'Tidewell Robotics · 14 answers filled', [['Role', 'Product Analyst'], ['Site', 'careers.tidewell.example'], ['Sources', 'Profile 6 · Résumé 5 · Saved 3']]],
      ['04:32', 'Second model agrees', [['Filled by', 'Model A'], ['Checked by', 'Model B'], ['Mismatches', '0']]],
      ['04:34', 'Submitted · confirmed by employer', [['Confirmation', 'Application received'], ['Résumé', 'Résumé v3'], ['Auto-submit', 'On']]],
      ['04:51', 'Saltmarsh Energy · held', [['Missing', 'Expected start date'], ['Status', 'Needs you'], ['Retried', 'No']]],
      ['05:10', 'Draft · Ines Varga', [['Role', 'Product Analyst II'], ['Reason', 'Same team'], ['Send', 'Asks once']]],
      ['06:40', 'Mirefield Games → Interview', [['From', 'recruiting@mirefield.example'], ['Stage', 'Submitted → Interview'], ['Undo', 'Available']]],
      ['06:58', 'Morning list ready', [['Submitted', '6'], ['Replies', '2'], ['Needs you', '1']]],
    ];
    el.innerHTML = `<div class="log glass ui"><div class="ph"><span>${ic('list')}Activity log</span><span class="j-meta">Tonight</span></div><div class="log-list"><ul>${L.concat(L).map(([t, x], i) => `<li><button type="button" data-i="${i % L.length}" aria-pressed="false"${i >= L.length ? ' tabindex="-1" aria-hidden="true"' : ''}><span class="t">${t}</span><span class="x">${x}</span>${ic('chev')}</button></li>`).join('')}</ul></div><div class="log-rc" aria-live="polite"></div></div>`;
    const ul = $(el, '.log-list ul'), rc = $(el, '.log-rc');
    const pick = (i) => { $$(el, '.log-list button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i))); rc.innerHTML = `<div><b style="text-align:left">${L[i][1]}</b><span>${L[i][0]}</span></div>` + L[i][2].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join(''); };
    $$(el, '.log-list button').forEach((b) => b.addEventListener('click', () => { pick(+b.dataset.i); h.hold(); }));
    pick(2);
    let hovering = false;
    el.addEventListener('pointerenter', () => { hovering = true; }); el.addEventListener('pointerleave', () => { hovering = false; });
    const h = OR.loop(el, (r, t) => { if (!hovering) ul.style.transform = `translateY(${-t * 50}%)`; }, 22000, { start: 0 });
    el.addEventListener('focusin', () => h.hold());
  };

  /* same-origin frame sized to its content (the demo page) */
  W.frame = (fr) => {
    const fit = () => { try { const d = fr.contentDocument; if (d && d.body) fr.style.height = d.documentElement.scrollHeight + 'px'; } catch (e) { /* cross-origin: keep the CSS height */ } };
    fr.addEventListener('load', () => { fit(); try { new ResizeObserver(fit).observe(fr.contentDocument.body); } catch (e) { /* ignore */ } });
    addEventListener('resize', fit);
  };

  /* ---------- Beta ---------- */
  W.beta = (form) => {
    const input = $(form, 'input[name=email]'), hp = $(form, 'input[name=company]'), ok = $(form, '.beta-ok'), btn = $(form, 'button'), err = $(document, '.beta-err');
    const set = (st) => { tog(form, 'bad', st === 'bad'); ok.hidden = st !== 'ok'; if (err) err.hidden = st !== 'failed'; btn.disabled = st === 'sending' || st === 'ok'; input.disabled = st === 'ok'; };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!input.checkValidity() || !input.value.trim()) { set('bad'); input.focus(); return; }
      if (!OR.BETA_ENDPOINT) { set('failed'); return; }
      set('sending');
      try {
        // Apps Script web app: text/plain avoids a CORS preflight; the reply is always 200 with {ok} or {ok:false, error}.
        const res = await fetch(OR.BETA_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ email: input.value.trim(), source: location.pathname, company: hp ? hp.value : '' }), redirect: 'follow' });
        const r = await res.json();
        if (r && r.ok === true) { set('ok'); ok.focus(); return; }
        if (r && r.error === 'invalid') { set('bad'); input.focus(); return; }
        set('failed');
      } catch { set('failed'); }
    });
    input.addEventListener('input', () => { tog(form, 'bad', false); if (err) err.hidden = true; });
  };

  /* ---------- the overnight run (for /assistant), scroll-driven ---------- */
  const NIGHT = [['23:00', 'Tell it what you want.', 'Planning', 'assistant', 'spark', 'plan'], ['23:05', 'It searches everywhere.', 'Searching', 'auto-fetch', 'globe', 'fetch'], ['23:40', 'Keeps only the fits.', 'Matching', 'job-matches', 'target', 'match'], ['00:10', "Applies on each employer's site.", 'Applying', 'auto-apply', 'send', 'apply'], ['04:30', 'Checks before it submits.', 'Checking', 'auto-apply', 'check', 'check'], ['05:10', 'Drafts the warm intro.', 'Drafting', 'networking', 'pen', 'draft'], ['06:40', 'Files every reply.', 'Updating', 'job-tracker', 'inbox', 'tracker'], ['07:00', 'Wake up to submitted <em>applications.</em>', 'Done', 'assistant', 'sun', 'morning']];
  W.overnight = (sec) => {
    sec.classList.add('night');
    const N = NIGHT.length;
    const label = (r) => (FEATURES.find((f) => f.route === r) || {}).label;
    sec.innerHTML = `<div class="wrap n-sticky"><div class="n-copy"><div class="n-time">23:00</div><div class="n-hs">${NIGHT.map((n) => `<h3 class="n-h">${n[1]}</h3>`).join('')}</div><div class="ticks">${NIGHT.map(() => '<i></i>').join('')}</div><a class="n-link" href="${href('assistant')}"><span class="n-link-t">Assistant</span>${ic('arrow', 'ic')}</a></div>
      <div class="app-win" aria-hidden="true"><div class="rail"><span class="mk3">${MARK}</span>${FEATURES.map((f) => `<span data-mod="${f.route}">${ic(f.icon, 'ic')}</span>`).join('')}</div><div class="win-main"><div class="win-top"><span class="stt"></span><span class="clk">${ic('moon')}<span class="clk-t">23:00</span></span></div>
      <div class="scenes">${NIGHT.map((n, i) => `<div class="scene${n[5] === 'check' ? ' dark' : ''}" data-scene="${i}">${D[n[5]].html()}</div>`).join('')}</div></div></div></div>`;
    const heads = $$(sec, '.n-h'), ticks = $$(sec, '.ticks i'), scenes = $$(sec, '.scene'), rail = $$(sec, '.rail [data-mod]'), time = $(sec, '.n-time'), clk = $(sec, '.clk-t'), stt = $(sec, '.stt'), link = $(sec, '.n-link'), linkT = $(sec, '.n-link-t');
    const mins = (s) => { const [h, m] = s.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
    const hhmm = (m) => { m = Math.round(m) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
    let lastS = -1;
    OR.scrub(sec, (p) => {
      const x = p * N, s = Math.min(N - 1, Math.floor(x)), t = paused || (s === N - 1 && p >= 1) ? 1 : cl((x - s) / .82);
      if (s !== lastS) {
        heads.forEach((h, i) => tog(h, 'on', i === s)); scenes.forEach((sc, i) => tog(sc, 'on', i === s));
        rail.forEach((el) => tog(el, 'on', el.dataset.mod === NIGHT[s][3]));
        stt.innerHTML = ic(NIGHT[s][4]) + NIGHT[s][2];
        link.href = href(NIGHT[s][3]); linkT.textContent = label(NIGHT[s][3]);
        lastS = s;
      }
      ticks.forEach((el, i) => tog(el, 'on', i <= s));
      const a = mins(NIGHT[s][0]), b = s < N - 1 ? mins(NIGHT[s + 1][0]) : a, now = hhmm(a + (b - a) * cl(x - s));
      time.textContent = now; clk.textContent = now;
      D[NIGHT[s][5]].render(scenes[s].firstElementChild, t);
    });
  };

  /* ---------- feature pages: extra demos ---------- */
  const CAREERS = [['L', C.lark, 'Product Analyst', 'careers.larkmoor.example'], ['T', C.tide, 'Product Analyst', 'careers.tidewell.example'], ['C', C.corv, 'Product Analyst II', 'careers.corvane.example'], ['Q', C.quill, 'Senior Data Analyst', 'careers.quillfeather.example']];
  D.careers = {
    field: 'f-review', dur: 4800,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('building')}Employer career sites</span><b class="cn">0</b></div><ul class="rl">${CAREERS.map(([ch, c, r, h]) => `<li>${logo(ch, c)}<div class="j-main"><div class="j-role">${r}</div><div class="j-meta">${h}</div></div><span class="chip good">${ic('building')}Careers page</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      let n = 0;
      $$(r, '.rl li').forEach((li, i) => { const f = ease(seg(t, .08 + i * .16, .26 + i * .16)); li.style.opacity = String(f); li.style.transform = `translateX(${(1 - f) * 18}px)`; if (f >= 1) n++; });
      $(r, '.cn').textContent = n;
    },
  };

  const SKIP = [['B', C.brin, 'Senior Analyst', 'Brindle Studios', 'Asks 8+ yrs'], ['A', C.ash, 'Data Analyst', 'Ashcombe Retail', 'On-site only'], ['S', C.salt, 'Junior Analyst', 'Saltmarsh Energy', 'Below $95k'], ['P', C.penh, 'Claims Adjuster', 'Penhallow Mutual', 'Not analytics']];
  D.skipped = {
    field: 'f-review', dur: 4800,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('sliders')}Left out</span><b><span class="skn">0</span> skipped</b></div><ul class="rl sk-l">${SKIP.map(([ch, c, r, co, why]) => `<li>${logo(ch, c)}<div class="j-main"><div class="j-role">${r}</div><div class="j-meta">${co}</div></div><span class="chip mute rsn">${why}</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      let n = 0;
      $$(r, '.rl li').forEach((li, i) => { const on = t > .2 + i * .15; tog(li, 'sk', on); if (on) n++; });
      $(r, '.skn').textContent = n;
    },
  };

  const MAILS = [['Interview availability', 'recruiting@mirefield.example', 'good', 'Mirefield Games · Interview'], ['Position filled', 'jobs@ashcombe.example', 'mute', 'Ashcombe Retail · Closed'], ['This week in retail', 'news@weekly.example', 'skip', 'Not about an application']];
  D.inbox = {
    field: 'f-follow', dur: 5200,
    html: () => `<div class="panel glass ui"><div class="ph"><span>${ic('inbox')}Inbox</span><span class="j-meta">06:40</span></div><ul class="mails">${MAILS.map(([s, f, k, out]) => `<li${k === 'skip' ? ' class="nl"' : ''}><span class="hic">${ic('mail')}</span><div class="j-main"><div class="j-role">${s}</div><div class="j-meta">${f}</div></div><span class="chip ${k === 'skip' ? 'mute' : k} res">${k === 'skip' ? '' : ic('arrow')}${out}</span></li>`).join('')}</ul></div>`,
    render(r, t) {
      $$(r, '.mails li').forEach((li, i) => {
        const a = .06 + i * .2, f = ease(seg(t, a, a + .12));
        li.style.opacity = String(i === 2 && t > a + .3 ? .5 : f);
        li.style.transform = `translateY(${(1 - f) * -10}px)`;
        tog(li, 'done', t > a + .16);
      });
    },
  };

  const QSEG = [['Hi Ines, I applied for the ', -1], ['Product Analyst II', 0], [' role on your team. At Pellimore I ran the ', -1], ['funnel metrics', 1], [' your team owns, and we both studied at ', -1], ['Easthaven', 2], ['. Open to a short call?', -1]];
  const QLEN = QSEG.reduce((n, s) => n + s[0].length, 0);
  D.quote = {
    field: 'f-people', dur: 6400,
    html: () => `<div class="person glass ui qt"><div class="record-h"><b>${ic('library')}Record</b><span>Corvane Software</span></div><div class="qchips">${[['send', 'Role · Product Analyst II'], ['file', 'Résumé · funnel metrics'], ['cap', 'Easthaven College']].map(([i, s], k) => `<span class="qc q${k}">${ic(i)}${s}</span>`).join('')}</div><div class="draft"><div class="to">To Ines Varga · Same team</div><div class="db"></div></div></div>`,
    render(r, t) {
      let left = Math.round(QLEN * seg(t, .08, .85)), out = '';
      const lit = [false, false, false];
      for (const [s, k] of QSEG) { if (left <= 0) break; const part = s.slice(0, left); left -= s.length; out += k < 0 ? part : `<mark class="q${k}">${part}</mark>`; if (k >= 0) lit[k] = true; }
      $(r, '.db').innerHTML = out;
      $$(r, '.qc').forEach((c, k) => tog(c, 'lit', lit[k]));
    },
  };

  D.invite = {
    field: 'f-follow', dur: 4400,
    html: () => `<div class="panel glass ui inv"><div class="tv-mail"><span class="hic">${ic('mail')}</span><div class="j-main"><div class="j-role">Interview availability: Product Analyst</div><div class="j-meta">recruiting@mirefield.example</div></div><span class="j-meta">Mon</span></div><div class="inv-arr">${ic('arrow')}</div><div class="cal inv-cal"><span class="cal-d"><small>THU</small><b>11</b></span><div class="j-main"><div class="j-role">First round · video</div><div class="j-meta">2:00–2:45 pm · Tomas Ferrelly, Priya Okonkwo-Lund</div></div><span class="chip ok">Added</span></div><div class="inv-rec"><span class="chip good">${ic('library')}Mirefield Games record</span><span class="chip mute">Tomas replied Dec 2</span></div></div>`,
    render(r, t) {
      const m = ease(seg(t, .04, .24)), a = seg(t, .32, .44), c = ease(seg(t, .44, .64)), d = seg(t, .72, .86);
      const mail = $(r, '.tv-mail'); mail.style.opacity = String(m); mail.style.transform = `translateY(${(1 - m) * -14}px)`;
      $(r, '.inv-arr').style.opacity = String(a);
      const cal = $(r, '.inv-cal'); cal.style.opacity = String(c); cal.style.transform = `translateY(${(1 - c) * 12}px)`;
      $(r, '.inv-rec').style.opacity = String(d);
    },
  };

  D.practice = {
    field: 'f-plan', dur: 7200,
    html: () => `<div class="panel glass ui pr"><div class="ph"><span>${ic('spark')}Mock interview</span><span class="j-meta">Mirefield Games · Q2 of 8</span></div><div class="bub ai"><span class="q1"></span></div><div class="bub me"><span class="u"></span></div><div class="fb">${[['ok', 'Clear story'], ['wait', 'Add the result'], ['good', 'Next question']].map(([k, s]) => `<span class="chip ${k}">${s}</span>`).join('')}</div></div>`,
    render(r, t) {
      typed($(r, '.q1'), 'Walk me through a metric you moved, and how.', seg(t, .03, .24));
      typed($(r, '.u'), 'At Pellimore, checkout drop-off kept rising. I traced it to one step, and the team fixed it.', seg(t, .3, .72));
      $$(r, '.fb .chip').forEach((c, i) => { const f = seg(t, .78 + i * .06, .84 + i * .06); c.style.opacity = String(f); c.style.transform = `translateY(${(1 - f) * 6}px)`; });
    },
  };

  /* ---------- feature pages: widgets ---------- */
  /* <main data-widget="icons">: every <i data-ic="name"> becomes that icon */
  W.icons = (el) => $$(el, 'i[data-ic]').forEach((i) => { i.outerHTML = ic(i.dataset.ic, i.dataset.cls || 'ic'); });

  /* floating glass satellites on a hero field; data-sat="icon|text", data-depth = pointer travel in px */
  W.parallax = (el) => {
    const sats = $$(el, '[data-sat]');
    sats.forEach((s) => { const [i, txt] = s.dataset.sat.split('|'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<span class="glass ui">${ic(i)}${txt}</span>`; });
    el.addEventListener('pointermove', (e) => {
      if (reduce) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      sats.forEach((s) => { const d = +s.dataset.depth || 16; s.style.transform = `translate(${x * d}px, ${y * d}px)`; });
    });
    el.addEventListener('pointerleave', () => sats.forEach((s) => { s.style.transform = ''; }));
  };

  /* Auto Fetch: switch boards on and off, the search re-counts */
  const BOARDS = [['in', 'LinkedIn', '#2f5f78', 412], ['H', 'Handshake', '#a75038', 138], ['S', 'SEEK', '#507484', 188], ['JS', 'JobStreet', '#6b5b95', 64], ['DB', 'JobsDB', '#8a5a1c', 186], ['C', 'Career sites', '#c0603e', 296]];
  W.boards = (el) => {
    el.classList.add('boards');
        el.innerHTML = `<div class="bd-grid" role="group" aria-label="Sources">${BOARDS.map(([ch, n, c], i) => `<button type="button" class="bd" aria-pressed="true" data-i="${i}">${logo(ch, c)}<span class="bd-n">${n}</span><span class="sw" aria-hidden="true"></span></button>`).join('')}</div>
      <div class="bd-sum glass ui" aria-live="polite"><div class="ph"><span>${ic('globe')}Tonight's search</span><span class="j-meta"><b class="bd-on">6</b> sources</span></div><div class="bd-big"><b class="bd-tot">0</b><span>found</span></div><div class="bd-on-l" aria-hidden="true">${BOARDS.map(([ch, , c]) => logo(ch, c, 1)).join('')}</div><div class="foot-l in">${ic('merge')}<span><b class="bd-u">0</b> unique after merge</span></div></div>`;
    const btns = $$(el, '.bd'), segs = $$(el, '.bd-on-l .logo'), tot = $(el, '.bd-tot'), uq = $(el, '.bd-u'), on = $(el, '.bd-on');
    let shown = 0, raf = 0;
    const count = (to) => {
      cancelAnimationFrame(raf);
      const from = shown, t0 = performance.now();
      const step = (now) => { const f = paused ? 1 : ease(cl((now - t0) / 520)); shown = from + (to - from) * f; tot.textContent = fmt(shown); uq.textContent = fmt(shown * .807); if (f < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    const update = () => {
      let sum = 0, n = 0;
      btns.forEach((b, i) => { const v = b.getAttribute('aria-pressed') === 'true'; if (v) { sum += BOARDS[i][3]; n++; } tog(segs[i], 'off', !v); });
      on.textContent = n; count(sum);
    };
    btns.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); update(); }));
    const o = new IntersectionObserver((cs) => { if (cs[0].isIntersecting) { update(); o.disconnect(); } }, { threshold: .25 });
    o.observe(el);
  };

  /* Job Matches: drag the bar, the list keeps or drops roles */
  const THR = [['L', C.lark, 'Product Analyst', 'Larkmoor Freight', 92], ['T', C.tide, 'Product Analyst', 'Tidewell Robotics', 91], ['Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health', 86], ['C', C.corv, 'Product Analyst II', 'Corvane Software', 83], ['M', C.mire, 'Product Analyst', 'Mirefield Games', 78], ['S', C.salt, 'Data Analyst, Growth', 'Saltmarsh Energy', 74], ['B', C.brin, 'Senior Analyst', 'Brindle Studios', 58], ['A', C.ash, 'Data Analyst', 'Ashcombe Retail', 49]];
  W.threshold = (el) => {
    el.classList.add('thr');
    el.innerHTML = `<div class="thr-ctl glass ui"><div class="thr-top"><span>${ic('sliders')}Match at least</span></div><b class="thr-v">80</b><input type="range" min="40" max="95" value="80" class="thr-r" aria-label="Minimum match score"><div class="thr-sc"><span>40</span><span>95</span></div><div class="thr-n"><b class="thr-k">4</b> of ${THR.length} roles kept</div></div>
      <div class="panel glass ui thr-list" aria-hidden="true"><ul class="rl">${THR.map(([ch, c, r, co, v]) => `<li data-v="${v}">${job(ch, c, r, co)}${ring(v)}</li>`).join('')}</ul></div>`;
    const r = $(el, '.thr-r');
    const set = () => {
      const v = +r.value; let k = 0;
      $(el, '.thr-v').textContent = v;
      $$(el, '.thr-list li').forEach((li) => { const keep = +li.dataset.v >= v; tog(li, 'out', !keep); if (keep) k++; });
      $(el, '.thr-k').textContent = k;
      r.style.setProperty('--p', ((v - 40) / 55) * 100 + '%');
    };
    r.addEventListener('input', set); set();
  };

  /* Auto Apply: pick a role, the résumé chosen for it swaps in */
  const DOCS = [['T', C.tide, 'Product Analyst', 'Tidewell Robotics', 'Résumé v3 · Product', 'Wren_Halloway_Resume.pdf', 'Product analytics, 4 yrs', 'careers.tidewell.example/apply'], ['S', C.salt, 'Data Analyst, Growth', 'Saltmarsh Energy', 'Résumé v4 · Growth', 'Wren_Halloway_Resume_Growth.pdf', 'Growth experiments', 'careers.saltmarsh.example/apply'], ['Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health', 'Résumé v2 · Data', 'Wren_Halloway_Resume_Data.pdf', 'SQL and modelling', 'careers.quillfeather.example/apply']];
  W.docs = (el) => {
    el.classList.add('docs');
    el.innerHTML = `<div class="docs-roles" role="group" aria-label="Roles">${DOCS.map(([ch, c, r, co], i) => `<button type="button" class="dr" aria-pressed="false" data-i="${i}">${logo(ch, c)}<span class="j-main"><span class="j-role">${r}</span><span class="j-meta">${co}</span></span>${ic('arrow')}</button>`).join('')}</div>
      <div class="browser glass ui docs-b" aria-live="polite"><div class="b-bar"><span class="dots3"><i></i><i></i><i></i></span><span class="url dc-url"></span></div><div class="b-body"><p class="f-title">Documents</p><div class="lab"><span>Résumé</span><span class="src-tag in dc-v"></span></div><div class="up"><span class="file">${ic('file')}<span class="dc-f"></span></span><span class="chip ok">${ic('check')}Attached</span></div><div class="lab" style="margin-top:14px"><span>Chosen for</span></div><div class="chip good dc-why"></div></div></div>`;
    const btns = $$(el, '.dr'), up = $(el, '.up');
    let cur = -1;
    const sel = (i) => {
      if (i === cur) return; cur = i;
      const d = DOCS[i];
      btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      $(el, '.dc-url').textContent = d[7]; $(el, '.dc-v').textContent = d[4]; $(el, '.dc-f').textContent = d[5]; $(el, '.dc-why').textContent = d[6];
      up.classList.remove('swap'); void up.offsetWidth; up.classList.add('swap');
    };
    const h = OR.loop(el, (r, t) => sel(Math.min(2, Math.floor(t * 3))), 9600, { start: 0 });
    btns.forEach((b) => b.addEventListener('click', () => { h.remove(); sel(+b.dataset.i); }));
  };

  /* Job Tracker: the four stages, clickable */
  const STG = [
    ['Not started', [['L', C.lark, 'Product Analyst', 'Larkmoor Freight · found today', 'good', 'Match 92'], ['Q', C.quill, 'Senior Data Analyst', 'Quillfeather Health · found today', 'good', 'Match 86']]],
    ['Applying', [['T', C.tide, 'Product Analyst', 'Tidewell Robotics', 'live', 'Filling'], ['S', C.salt, 'Data Analyst, Growth', 'Saltmarsh Energy', 'wait', 'Needs you']]],
    ['Submitted', [['C', C.corv, 'Product Analyst II', 'Corvane Software · Dec 5', 'ok', 'Confirmed'], ['P', C.penh, 'Analytics Lead', 'Penhallow Mutual · Nov 29', 'mute', 'Follow-up day 10'], ['M', C.mire, 'Product Analyst', 'Mirefield Games · Dec 1', 'good', 'Interview Thu']]],
    ['Closed', [['A', C.ash, 'Data Analyst', 'Ashcombe Retail', 'mute', 'Position filled']]],
  ];
  W.stages = (el) => {
    el.classList.add('stg-w');
    el.innerHTML = `<div class="panel glass ui stg-p"><div class="stg-tabs" role="tablist" aria-label="Stages">${STG.map(([n, rows], i) => `<button type="button" role="tab" aria-selected="false" data-i="${i}">${n}<b>${rows.length}</b></button>`).join('')}<span class="stg-ink" aria-hidden="true"></span></div><ul class="rl stg-body" role="tabpanel" aria-live="polite"></ul></div>`;
    const tabs = $$(el, '[role=tab]'), body = $(el, '.stg-body'), ink = $(el, '.stg-ink');
    let cur = -1;
    const place = () => { if (cur < 0) return; const b = tabs[cur], R = b.parentElement.getBoundingClientRect(), B = b.getBoundingClientRect(); ink.style.transform = `translateX(${B.left - R.left + b.parentElement.scrollLeft}px)`; ink.style.width = B.width + 'px'; };
    const sel = (i) => {
      if (i === cur) return; cur = i;
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      body.innerHTML = STG[i][1].map(([ch, c, r, m, k, s], j) => `<li style="animation-delay:${j * 70}ms">${job(ch, c, r, m)}<span class="chip ${k}">${s}</span></li>`).join('');
      place();
    };
    new ResizeObserver(place).observe(el);
    const h = OR.loop(el, (r, t) => sel(Math.min(3, Math.floor(t * 4))), 12000, { start: 0 });
    tabs.forEach((b) => {
      b.addEventListener('click', () => { h.remove(); sel(+b.dataset.i); });
      b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); h.remove(); const n = (cur + d + 4) % 4; sel(n); tabs[n].focus(); });
    });
  };

  /* Networking: the first send asks once; the next one just goes */
  W.sendonce = (el) => {
    el.classList.add('so');
    el.innerHTML = `<div class="so-stack">
      <div class="person glass ui so-c so1"><div class="p-head"><span class="avatar">IV</span><div class="j-main"><div class="p-name">Ines Varga</div><div class="p-meta">Senior Data Analyst · Corvane Software</div></div><span class="chip mute so-st">Draft</span></div><div class="draft"><div class="to">Intro · Product Analyst II</div>Hi Ines, I applied for the Product Analyst II role on your team. We both studied at Easthaven. Open to a short call?</div><div class="p-foot"><span class="dk so-note">First intro</span><button type="button" class="btn-s pri so-send">${ic('send')}<span>Send</span></button></div>
        <div class="so-dlg" role="dialog" aria-label="Confirm first send" hidden><b>Send intros from now on?</b><span>Asked once. Next time it just sends.</span><div class="so-acts"><button type="button" class="btn-s so-no">Cancel</button><button type="button" class="btn-s pri so-yes">${ic('send')}Send</button></div></div></div>
      <div class="person glass ui so-c so2 queued"><div class="p-head"><span class="avatar" style="background:#b0765a">OB</span><div class="j-main"><div class="p-name">Odette Brask</div><div class="p-meta">Recruiter · Penhallow Mutual</div></div><span class="chip mute so-st">Queued</span></div><div class="draft"><div class="to">Follow-up · Analytics Lead</div>Hi Odette, following up on my Analytics Lead application. Happy to share more on the dashboard work.</div><div class="p-foot"><span class="dk so-note">Follow-up · day 10</span><button type="button" class="btn-s pri so-send" disabled>${ic('send')}<span>Send</span></button></div></div>
    </div><button type="button" class="so-reset" hidden>${ic('undo')}Reset</button>`;
    const c1 = $(el, '.so1'), c2 = $(el, '.so2'), dlg = $(el, '.so-dlg'), reset = $(el, '.so-reset');
    const sent = (c, note) => { const st = $(c, '.so-st'); st.className = 'chip ok so-st'; st.textContent = 'Sent'; $(c, '.so-note').textContent = note; const b = $(c, '.so-send'); b.disabled = true; $(b, 'span').textContent = 'Sent'; c.classList.add('done'); };
    $(c1, '.so-send').addEventListener('click', () => { dlg.hidden = false; $(dlg, '.so-yes').focus(); });
    $(dlg, '.so-no').addEventListener('click', () => { dlg.hidden = true; $(c1, '.so-send').focus(); });
    $(dlg, '.so-yes').addEventListener('click', () => { dlg.hidden = true; sent(c1, 'Sent after one confirm'); c2.classList.remove('queued'); c2.classList.add('arrive'); $(c2, '.so-st').textContent = 'Ready'; $(c2, '.so-send').disabled = false; reset.hidden = false; $(c2, '.so-send').focus(); });
    $(c2, '.so-send').addEventListener('click', () => sent(c2, 'Sent · no dialog'));
    reset.addEventListener('click', () => { W.sendonce(el); $(el, '.so-send').focus(); });
  };

  /* Assistant: interview prep in three steps (arrives, brief, practice) */
  /* Interview Prep: a mock interview. Pick a question; the answer is drafted from your record, then the Assistant follows up. */
  const MOCK = [
    ['Walk me through a metric you moved.', [['At Pellimore Goods I owned checkout funnel reporting. ', 'Résumé v3'], ['I traced rising drop-off to one form step, and the team simplified it.', 'Saved answer']], 'Good story. Add the result you measured.', [['ok', 'Clear story'], ['wait', 'Add the result']]],
    ['Why this team?', [['Your posting asks for product analytics on a games platform. ', 'Posting'], ['Four years of funnel work is what I bring.', 'Résumé v3']], 'Tied to the role. Name one thing you would measure first.', [['ok', 'Tied to the posting'], ['wait', 'Be specific']]],
    ['Tell me about a disagreement with a PM.', [['A PM wanted to ship before a test had finished. ', 'Saved answer'], ['We agreed on a smaller rollout and read the data together.', 'Saved answer']], 'Calm and concrete. What did you learn?', [['ok', 'Concrete'], ['good', 'Next question']]],
  ];
  W.mock = (el) => {
    el.classList.add('mock');
    el.innerHTML = `<div class="mk-q" role="group" aria-label="Questions">${MOCK.map(([q], k) => `<button type="button" aria-pressed="false" data-k="${k}"><span class="pn">${k + 1}</span><span>${q}</span></button>`).join('')}</div>
      <div class="panel glass ui pr mk-p" aria-live="polite"><div class="ph"><span>${ic('spark')}Mock interview</span><span class="j-meta">Mirefield Games · first round</span></div><div class="bub ai mk-a"></div><div class="bub me mk-u"></div><div class="mk-src"></div><div class="bub ai mk-f"></div><div class="fb"></div></div>`;
    const btns = $$(el, '.mk-q button'), qa = $(el, '.mk-a'), u = $(el, '.mk-u'), src = $(el, '.mk-src'), f = $(el, '.mk-f'), fb = $(el, '.fb');
    let k = 0;
    const render = (r, t) => {
      const [q, segs, fbk, chips] = MOCK[k], full = segs.map((x) => x[0]).join('');
      qa.textContent = q;
      const n = Math.round(full.length * seg(t, .08, .6));
      u.textContent = full.slice(0, n);
      let at = 0;
      src.innerHTML = segs.map(([x, s]) => { at += x.length; return n >= at ? `<span class="src-tag in">${ic('file')}${s}</span>` : ''; }).join('');
      tog(f, 'in', t > .68); f.textContent = fbk;
      fb.innerHTML = t > .78 ? chips.map(([c, s]) => `<span class="chip ${c}">${s}</span>`).join('') : '';
    };
    const sel = (i) => { k = i; btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); h.restart(); };
    const h = OR.loop(el, render, 7000, { once: true, start: 0 });
    btns.forEach((b) => b.addEventListener('click', () => sel(+b.dataset.k)));
    btns[0].setAttribute('aria-pressed', 'true');
  };

  /* Feature page ending: hand-off strip, compared rows, cross-links, beta, pager. One authority for all six. */
  const STN = ['Planned', 'Found', 'Matched', 'Applied', 'Checked', 'Introduced', 'Replied', 'Interview'];
  const FLOW = { assistant: [[0], 1, 'auto-fetch'], 'auto-fetch': [[1], 2, 'job-matches'], 'job-matches': [[2], 3, 'auto-apply'], 'auto-apply': [[3, 4], 5, 'networking'], networking: [[5], 6, 'job-tracker'], 'job-tracker': [[6], 7, 'interview-prep'], 'interview-prep': [[7], 0, 'assistant'] };
  W.fpend = (el) => {
    const page = document.body.dataset.page, [me, nx, to] = FLOW[page], i = FEATURES.findIndex((f) => f.route === page);
    const prev = FEATURES[(i + FEATURES.length - 1) % FEATURES.length], next = FEATURES[(i + 1) % FEATURES.length], toF = FEATURES.find((f) => f.route === to);
    const pg = (f, cls, arrow) => `<a class="${cls}" data-hover href="${href(f.route)}">${thumb(f)}<div><span class="n-lbl" aria-hidden="true">${arrow}</span><span class="n-t">${f.label}</span></div></a>`;
    el.classList.add('fp-end');
    el.innerHTML = `<div class="handoff glass"><div class="hl" data-ui aria-hidden="true">${STN.map((s, k) => `<span class="${me.includes(k) ? 'me' : k === nx ? 'nx' : ''}">${s}</span>`).join('')}<i class="tok"></i></div><a class="more" href="${href(to)}">Hands off to ${toF.label} <span class="arr" aria-hidden="true">→</span></a></div>
      ${el.dataset.cmp ? `<div class="fp-cmp"><div class="mm glass" data-rows="${el.dataset.cmp}"></div><a class="more" href="${href('compare')}">Full comparison <span class="arr" aria-hidden="true">→</span></a></div>` : ''}
      <div class="fp-close"><div class="acts"><a class="pill lg" href="${href('beta')}">Join the beta <span class="arr" aria-hidden="true">→</span></a></div></div>
      <nav class="pager" aria-label="More features">${pg(prev, 'pv', '←')}${pg(next, 'nx', '→')}</nav>`;
    $$(el, '[data-demo]').forEach((d) => OR.mount(d));
    const mm = $(el, '.mm'); if (mm) W.minimatrix(mm);
    const hl = $(el, '.hl'), tok = $(el, '.tok'), sp = $$(hl, 'span');
    let ax = 0, ay = 0, bx = 0, by = 0;
    const meas = () => {
      const H = hl.getBoundingClientRect(), a = sp[me[me.length - 1]].getBoundingClientRect(), b = sp[nx].getBoundingClientRect();
      ax = a.left + a.width / 2 - H.left; ay = a.bottom - H.top + 8; bx = b.left + b.width / 2 - H.left; by = b.bottom - H.top + 8;
    };
    new ResizeObserver(meas).observe(hl); meas();
    OR.loop(hl, (r, t) => {
      const f = ease(seg(t, .12, .78));
      tok.style.transform = `translate(${ax + (bx - ax) * f}px, ${ay + (by - ay) * f}px)`;
      tog(sp[nx], 'hit', t > .78);
    }, 2800);
  };

  /* ---------- init ---------- */
  function init() {
    chrome();
    document.body.classList.toggle('still', paused);
    $$(document, '[data-demo]').forEach((el) => OR.mount(el));
    // widget order: mount-dependent widgets after demos
    $$(document, '[data-widget]').forEach((el) => el.dataset.widget.split(' ').forEach((w) => W[w] && W[w](el)));
    // hover speeds a tile demo up
    $$(document, '[data-speed]').forEach((a) => { const f = $(a, '[data-demo]'); if (!f || !f._loop) return; a.addEventListener('pointerenter', () => f._loop.setRate(+a.dataset.speed || 1.8)); a.addEventListener('pointerleave', () => f._loop.setRate(1)); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
