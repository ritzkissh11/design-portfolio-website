{
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ic = n => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
const smooth = calm ? 'auto' : 'smooth';

/* ---------- content ---------- */
const P = [
  { k: 'mesh', vid: 'mesh', cs: 'https://www.figma.com/deck/LjraLEz9eTE3qxeiZqNkYs/Mesh-Goal-Portfolio-mgmt-presentation',
    pr: 'https://ritzkissh11.github.io/mesh-goal-checkin-experience/goal-checkin-prototype.html', s: 'Mesh.ai, goal portfolio management', n: 'Mesh.ai', d: 'Goal portfolio management', v: '−32%', l: 'support tickets about Goals', t: '#e3f3fc', c: '#b8e4ff', h: 'A goals redesign that cut Goals support tickets by 32%', g: ['HR-tech', 'B2B SaaS', 'Goal management'] },
  { k: 'servicenow', vid: 'snow', cs: 'https://www.figma.com/deck/gYMtZniMFTYaAJNwK0h9ot/Servicenow---Agent-Workspace--Security-Incident-Response_presentation',
    pr: 'https://ritzkissh11.github.io/servicenow-secops-agent-workspace/index.html#home', s: 'ServiceNow, agent workspace', n: 'ServiceNow', d: 'Security incident response', v: '−56%', l: 'time to finish tasks', t: '#e2f6ec', c: '#bfebd7', h: 'Incident response that takes analysts 56% less time', g: ['Security operations', 'Enterprise SaaS'] },
  { k: 'solarwinds', vid: 'sw', cs: 'https://www.figma.com/deck/slU2mDTSlfb33t9f28Jpub/SolarWinds-ITSM-Requester-Bot-presentation',
    pr: 'https://ritzkissh11.github.io/solarwinds-requester-bot/index.html', s: 'SolarWinds, Service Desk requester bot', n: 'SolarWinds', d: 'Service Desk requester bot', v: '−64%', l: 'time to raise a request', t: '#ffe9da', c: '#ffcc93', h: 'Raising an IT request in 64% less time', g: ['Conversational AI', 'ITSM self-service'] },
  { k: 'freshworks', vid: 'fresh', cs: 'https://www.figma.com/deck/mQ39jKXZOzZNQvPKk5jYxe/Freshbots--Bot-Builder-AI-workflow-Presentation',
    pr: 'https://ritzkissh11.github.io/freshbots-bot-builder/index.html#/bots', s: 'Freshworks, Freshbots', n: 'Freshworks', d: 'Freshbots bot builder', v: '−58%', l: 'time to build a bot', t: '#eaedff', c: '#c5c4fe', h: 'A bot builder that cut build time by 58%', g: ['No-code bot configuration', 'B2B SaaS'] },
  { k: 'times', vid: 'times', cs: 'https://www.figma.com/deck/6QzHQEkqk9xUy2NuOjT3tf/Times-Card-Portfolio---Presentation',
    pr: 'https://ritzkissh11.github.io/times-card/index.html', s: 'Times Card', n: 'Times Card', d: 'Payments app, web and mobile', v: '3×', l: 'monthly active users', t: '#fff3d6', c: '#ffe8b7', h: 'A payments app that tripled monthly active users', g: ['Fintech', 'Web and mobile', 'B2C payments'] },
  { k: 'klaar', vid: 'klaar', cs: 'https://www.figma.com/deck/uB0WAlubZQDHtsx4s4Ag8x/Klaar-Goal-Agentic-Experience-presentation',
    pr: 'https://ritzkissh11.github.io/-portfolio-klaar/klaar-agentic-goals.html', s: 'KlaarHQ, agentic goal creation', n: 'KlaarHQ', d: 'Agentic goal creation', v: '1 chat', l: 'replaces a long form', t: '#f1e9ff', c: '#d7d0ff', h: 'One chat in place of a long goal form', g: ['Conversational AI', 'Enterprise SaaS'] }
];
const J = [
  { n: 'Snapdeal · Directi', y: '2011 – 2015', r: 'UX and visual designer', d: 'Snapdeal (rebrand and seller storefront) and Directi (Talk.to, Flock, Poof and Tring).', t: '#ffe3e3' },
  { n: 'Airtel', y: '2015 – 2018', r: 'Lead UI/UX Designer', d: 'My Airtel app, Airtel Payments Bank and UPI; built and managed the design team.', t: '#ffe0df' },
  { n: 'Freshworks', y: '2018 – 2019', r: 'Lead Product Designer', d: 'Freshbots bot builder and agent assist; Freshdesk and Freshcaller workflows.', t: '#e0e5ff', i: 'freshworks' },
  { n: 'ServiceNow', y: '2019 – 2021', r: 'Staff UX Designer', d: 'Security incident response, MITRE ATT&CK threat intelligence and regulatory compliance.', t: '#d9f3e6', i: 'servicenow' },
  { n: 'Times Internet', y: '2021 – 2022', r: 'Chief Design Manager', d: 'Times Card payments app, Ad Campaign Manager and the Times of India app.', t: '#ffeec6', i: 'times' },
  { n: 'Mesh.ai', y: '2022 – 2026', r: 'Head of Design', d: 'Built the design team from one to five and led the app redesign hands-on.', t: '#d7eefb', i: 'mesh' },
  { n: 'KlaarHQ', y: '2026', r: 'Head of Design', d: 'An AI-driven performance platform: agentic goal creation, OKRs and talent development, on a new design system.', t: '#eadfff', i: 'klaar' },
  { n: 'SolarWinds', y: '2026', r: 'Design Manager (hands-on)', d: 'UX for the Service Desk product, including a conversational requester bot for employee IT support.', t: '#ffe2cf', i: 'solarwinds' }
];
const E = [
  ['Efficiency', 'Remove the friction from making things.', 'Shared systems, clear rituals and fast onboarding, so designers spend their time on the problem, not on rework.', [['−33%', 'load time, from a responsive framework and WCAG design system at Mesh.ai'], ['−20%', 'time to productivity for new designers at ServiceNow']], '#d01f63', 1],
  ['Effectiveness', 'Ship what moves the outcome.', 'Start from the problem behind the request, put analytics and A/B tests in the plan, and judge the work by what changed.', [['−32%', 'support tickets about Goals after the Mesh.ai redesign, large-customer retention at 100%'], ['+40%', 'daily active users through A/B testing on Times Card']], '#5b3df5', 1],
  ['Enablement', 'Grow people who outgrow the role.', 'Clear goals, honest feedback and room to own decisions, so the team keeps going when I’m not in the room.', [['1 to 5', 'design team built at Mesh.ai, with 100% OKR completion'], ['15', 'countries’ worth of designers mentored on ADPList']], '#0f4a37', 0]
];
const TK = [['Reviving traction and retention by redesigning products', 'Hello Meets', '#ffd0e2'], ['Designing for mass-market and niche audiences', 'UX Now', '#d9dfff'], ['DXS 22, lightning talks', 'UMO Design', '#ffe4d6'], ['Achieving heights in UI/UX', 'Engine Boggie', '#d8f3ff'], ['UX for kids, an Indian perspective', 'Digital Influx', '#e4dfff']];

const FA = [
  ['Is he open to new roles?', 'Yes. Design Lead, or a Senior / Staff IC role that also leads. Some work is shared in person rather than published, so ask for a walkthrough.', /open|hir|role|job|available|position/i, 'contact', 'Take me to contact'],
  ['What AI products has he designed?', 'Agentic goal creation at KlaarHQ, where one chat replaces a long form. The SolarWinds Service Desk requester bot, which cut the time to raise a request by 64%. And the Freshbots bot builder at Freshworks.', /\bai\b|agent|bot|chat|product|klaar|solarwinds|fresh|work|project/i, 'work', 'Show me the work'],
  ['How does he lead teams?', 'By his 3E’s Framework: Efficiency, Effectiveness and Enablement. At Mesh.ai he built the design team from one to five with 100% OKR completion.', /lead|team|manage|3e|framework/i, 'lead', 'Show me how he leads'],
  ['What has he been recognised for?', 'Top-rated mentor on ADPList, a ServiceNow SecOps Q4 Innovation Award, curating SAASD at Freshworks and a Gold Award for the Airtel Apps campaign.', /award|recogni|mentor/i, 'impact', 'Show me recognition'],
  ['Show his biggest results', '100M+ downloads for the Airtel Thanks app. At Mesh.ai, 32% fewer support tickets about Goals and NPS up 120%. On Times Card, monthly active users tripled.', /result|impact|metric|number|airtel|mesh|times/i, 'impact', 'Show me the numbers'],
  ['How do I contact him?', 'Message him on LinkedIn, or write to kishore_khaware@yahoo.com or ritzkissh11@gmail.com.', /contact|mail|reach|linkedin|hello|call/i, 'contact', 'Take me to contact']
];

/* ---------- render ---------- */
const acts = p => `<div class="row"><a class="btn k" href="${p.cs}" target="_blank" rel="noopener" aria-label="Detailed Case Study, ${p.n}">Detailed Case Study</a><a class="btn" href="${p.pr}" target="_blank" rel="noopener" aria-label="Prototype, ${p.n}">Prototype</a></div>`;
const K = ['#084468', '#134b32', '#573107', '#100ea9', '#5e4308', '#290fbc'];
const card = (i, big) => { const p = P[i]; return `<article class="cd" style="--z:${big ? 36 : 26}px"><button class="cv" data-p="${i}" aria-label="Preview (1 Min), ${p.n}" style="--c:${p.c};--k:${K[i]};--ar:${big ? '780/460' : '492/300'}"><canvas data-j="${i}"></canvas><img src="img/${p.k}.jpg" alt=""><span class="pv"><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1.2v11.6a.6.6 0 0 0 .9.5l9.6-5.8a.6.6 0 0 0 0-1L1.9.7a.6.6 0 0 0-.9.5Z"/></svg>Preview (1 Min)</span></button><div class="tg">${p.g.map(g => `<span class="tag">${g}</span>`).join('')}</div><h3>${p.h}</h3><p class="m">${p.s}</p>${acts(p)}</article>`; };
$('#w1').innerHTML = [0, 1, 5].map(i => card(i, 1)).join('');
$('#w2').innerHTML = [2, 3, 4].map(i => card(i, 0)).join('') + '<div class="ms"><h3>More stories, best told in person</h3><p>Airtel App<br>Airtel Payments Bank &amp; UPI<br>ServiceNow MITRE ATT&amp;CK threat intelligence<br>Snapdeal seller storefront<br>Talk.to at Directi</p></div>';
$('#e3').innerHTML = E.map((e, i) => `<article class="rv" style="--w:${i * 90}ms"><h3>${e[0]}</h3><h4>${e[1]}</h4><p class="m">${e[2]}</p>${e[3].map(m => `<div class="pf"><b>${m[0]}</b><span class="m">${m[1]}</span></div>`).join('')}</article>`).join('');
const YT = ['https://youtu.be/3wOMfSBJKYk', 'https://youtu.be/U8_ll9Bw6o4', 'https://www.youtube.com/live/lciteHp8XoI', 'https://www.youtube.com/live/p0bjcPcu1t8', 'https://youtu.be/5RryG8TFUqo'];
$('#ps').innerHTML = TK.map((t, i) => `<a href="${YT[i]}" target="_blank" rel="noopener" style="--c:${t[2]}"><span class="c"><canvas data-t="${i}"></canvas></span><b>${t[0]}</b><span class="m">${t[1]} ${ic('ne')}</span></a>`).join('');
$('#sg').innerHTML = FA.map((f, i) => `<button type="button" data-q="${i}">${f[0]}</button>`).join('');

/* ---------- clicks ---------- */
const go = id => id === 'top' ? scrollTo({ top: 0, behavior: smooth }) : document.getElementById(id).scrollIntoView({ behavior: smooth });
let tt;
const toast = m => { $('#to').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('#to').textContent = '', 2800); };
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-go]')) { b.closest('dialog')?.close(); go(b.dataset.go); }
  else if (q('[data-ask]')) ask();
  else if (b = q('[data-p]')) open(+b.dataset.p);
  else if (b = q('[data-q]')) say(FA[b.dataset.q][0], FA[b.dataset.q]);
  else if (b = q('.xb')) b.closest('dialog').close();
  else if (e.target.nodeName === 'DIALOG') e.target.close();
});
const open = i => {
  const p = P[i], n = (i + 1) % P.length, d = $('#pd');
  d.innerHTML = `<div class="vh"><div><h2 id="pt">${p.n}</h2><p class="m">${p.d}, quick demo</p></div><button class="xb" aria-label="Close">×</button></div><video src="videos/${p.vid}.mp4" poster="img/${p.k}.jpg" controls playsinline preload="metadata"></video><div class="vf">${acts(p)}<button class="btn" data-p="${n}">Next: ${P[n].n} ${ic('r')}</button></div>`;
  if (!d.open) d.showModal();
  const v = d.querySelector('video');
  v.onerror = () => toast('This preview could not load. Try the prototype instead.');
  v.play().catch(() => { });
};
$('#pd').addEventListener('close', () => $('#pd').innerHTML = '');
const say = (q, f) => {
  const add = (tag, t, c) => { const p = document.createElement(tag); if (c) p.className = c; p.textContent = t; $('#lg').append(p); return p; };
  add('p', q, 'u'); add('p', f ? f[1] : 'I can answer on his AI products, how he leads, his results, recognition, open roles and how to reach him.');
  if (f) add('button', f[4]).dataset.go = f[3];
  $('#lg').scrollTop = 1e5;
};
const ask = () => { const d = $('#gdg'); if (!d.open) d.showModal(); if (!$('#lg').children.length) $('#lg').innerHTML = '<p>Hi, I’m Kishore’s portfolio guide. Pick a question or type your own.</p>'; $('#gi').focus(); };
$('#gf').onsubmit = e => { e.preventDefault(); const q = $('#gi').value.trim(); $('#gi').value = ''; if (q) say(q, FA.find(f => f[2].test(q))); };

/* ---------- career dial ---------- */
const ST = 24; let di = -1, tk = '';
for (let a = 0; a < 360; a += 1.5) { const m = a % ST === 0 && (a <= 168); const t = a * Math.PI / 180, r1 = m ? 47.4 : 48.4, r2 = 49.2; tk += `<path d="M${50 + r1 * Math.sin(t)} ${50 - r1 * Math.cos(t)}L${50 + r2 * Math.sin(t)} ${50 - r2 * Math.cos(t)}" stroke="${m ? '#161615' : '#b3b3ac'}" stroke-width="${m ? .16 : .08}"/>`; }
$('#rot').innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${tk}</svg>` + J.map((j, i) => `<button data-d="${i}" style="--a:${i * ST}deg">${j.n}</button>`).join('');
const dial = i => {
  if (i === di) return; di = i; const j = J[i];
  $('#rot').style.rotate = -i * ST + 'deg';
  $$('#rot button').forEach((b, k) => { b.classList.toggle('on', k === i); b.style.opacity = Math.abs(k - i) > 3 ? 0 : 1; b.tabIndex = Math.abs(k - i) > 3 ? -1 : 0; });
  $('#st').innerHTML = `<div class="sc" style="--t:${j.t}">${j.i ? `<img src="img/${j.i}.jpg" alt="${j.n}">` : j.n}</div><h3>${j.r}, ${j.y}</h3><p class="m">${j.d.replace('&', '&amp;')}</p>`;
};
const dw = $('#dw'), span = () => dw.offsetHeight - innerHeight;
const dialTick = () => dial(clamp(Math.round(-dw.getBoundingClientRect().top / span() * 7), 0, 7));
const dialGo = i => scrollTo({ top: dw.getBoundingClientRect().top + scrollY + span() * clamp(i, 0, 7) / 7, behavior: smooth });
let drag = null;
$('#dl').onpointerdown = e => { drag = { x: e.clientX, i: di, moved: 0 }; };
addEventListener('pointermove', e => { if (!drag) return; const n = clamp(drag.i - Math.round((e.clientX - drag.x) / 130), 0, 7); if (Math.abs(e.clientX - drag.x) > 8) drag.moved = 1; if (n !== di) scrollTo(0, dw.getBoundingClientRect().top + scrollY + span() * n / 7); });
addEventListener('pointerup', () => setTimeout(() => drag = null));
addEventListener('pointercancel', () => drag = null);
$('#rot').onclick = e => { if (drag?.moved) return; const b = e.target.closest('[data-d]'); if (b) dialGo(+b.dataset.d); };


/* ---------- pixel jaali ---------- */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const a = Math.floor(x), b = Math.floor(y), f = x - a, g = y - b, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(a, b) * (1 - u) + hash(a + 1, b) * u) * (1 - v) + (hash(a, b + 1) * (1 - u) + hash(a + 1, b + 1) * u) * v; };
const hole = (x, y) => { const u = Math.abs((x % 12) - 5.5), v = Math.abs((y % 12) - 5.5); return Math.max(u, v) <= 2.5 || u + v <= 4 || 11 - u - v <= 1; };
const C = { d: '#ffce6b', w: '#fff' };
const paint = (cv, cell, fn) => { const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), d = Math.min(devicePixelRatio || 1, 2), sp = cell % 1 ? .6 : 0; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); for (let r = 0; r < rows; r++) { let s = 0, k = fn(0, r, cols, rows); for (let c = 1; c <= cols; c++) { const n = c < cols ? fn(c, r, cols, rows) : null; if (n !== k) { if (k) { x.fillStyle = C[k] || k; x.fillRect(s * cell, r * cell, (c - s) * cell + sp, cell + sp); } s = c; k = n; } } } };
const cover = (cv, o) => { const i = +cv.dataset.j; paint(cv, cv.clientWidth > 600 ? 10 : 8, (x, y, c, r) => Math.min(x, y, c - 1 - x, r - 1 - y) / 10 + noise(x / 6 + i, y / 6) * .9 < .95 + o * 4 && !hole(x, y) ? 'w' : ''); };
$$('.cd').forEach(b => { const cv = b.querySelector('canvas'); let o = 0, to = 0, run = 0; const st = () => { o += Math.sign(to - o) * Math.min(.07, Math.abs(to - o)); cover(cv, o); if (o !== to) requestAnimationFrame(st); else run = 0; }; const go = v => { to = v; if (!run) { run = 1; requestAnimationFrame(st); } }; b.onpointerenter = () => go(1); b.onpointerleave = () => go(0); });

/* ---------- impact numbers count up ---------- */
const count = el => { const s = el.textContent, m = s.match(/[\d.]+/), v = +m[0], d = (m[0].split('.')[1] || '').length, t0 = performance.now(); const f = n => { const p = clamp((n - t0) / 1300, 0, 1); el.textContent = s.replace(m[0], (v * (1 - (1 - p) ** 3)).toFixed(d)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };

/* ---------- side menu ---------- */
const links = $$('#rl [data-go]'), menu = o => { $('#rl').classList.toggle('op', o); $('#mb').setAttribute('aria-expanded', o); };
$('#mb').onclick = () => menu(!$('#rl').classList.contains('op'));
document.addEventListener('click', e => { if (!e.target.closest('#mb')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const railTick = () => { let c = 'work'; for (const b of links) if (document.getElementById(b.dataset.go).getBoundingClientRect().top < innerHeight * .4) c = b.dataset.go; if (innerHeight + scrollY > document.documentElement.scrollHeight - 40) c = 'contact'; for (const b of links) { b.classList.toggle('on', b.dataset.go === c); b.dataset.go === c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); } };

/* ---------- reveal and resize ---------- */
const IO = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { IO.unobserve(e.target); e.target.classList.add('in'); if ('n' in e.target.dataset && !calm) count(e.target); } }, { threshold: .2 });
$$('.rv,[data-n]').forEach(e => IO.observe(e));
const tick = () => { dialTick(); railTick(); };
const size = () => { $$('[data-j]').forEach(c => cover(c, 0)); $$('[data-t]').forEach(c => { const i = +c.dataset.t; paint(c, 10, (x, y) => hole(x + i * 5, y + i * 2) && noise(x / 6 + i * 9, y / 5) > .28 ? 'w' : ''); }); tick(); };
addEventListener('scroll', tick, { passive: true }); addEventListener('resize', size);
size(); document.fonts?.ready.then(size);
}
