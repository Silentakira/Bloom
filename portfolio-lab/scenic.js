/* Akira Uriel — the scenic route: the portfolio as a park. Found from the signpost in the footer meadow. */
/* Akira Uriel — portfolio. Hand-written motion, no libraries. */

/* ============================================================
   PROJECTS — edit this list. Swap `poster` for an <img> tag
   (e.g. '<img src="work/halde.jpg" alt="">') to use real work.
   ============================================================ */
const cap = (c, a, b) =>
  `<text x="20" y="32" fill="${c}" font-family="DM Mono, monospace" font-size="9" letter-spacing=".4">${a}</text>` +
  `<text x="20" y="382" fill="${c}" font-family="DM Mono, monospace" font-size="9" letter-spacing=".4">${b}</text>`;
const svg = (bg, inner) =>
  `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="300" height="400" fill="${bg}"/>${inner}</svg>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
/* ---------- Props thumbnails ----------
   Four takes on the Props logo; "dark" is the one in use. The "O" from their logo
   (the lens, with its flash dot) is redrawn as a vector so it stays sharp at any size.
   "foot" and "side" use the full logo file; it would need inlining as a data URL for
   the ASCII "developing" effect to pick it up. */
const PROPS_INK = "#0b0c0b", PROPS_PAPER = "#f4f2ee";
const propsLens = (fg, bg, cx = 150, cy = 182, r = 105) => {
  const k = r / 250, h = 58 * k;
  return `<path fill-rule="evenodd" fill="${fg}" d="M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z M${cx - h},${cy} a${h},${h} 0 1,0 ${2 * h},0 a${h},${h} 0 1,0 ${-2 * h},0 Z"/><circle cx="${cx + 104 * k}" cy="${cy - 82.5 * k}" r="${17 * k}" fill="${bg}"/>`;
};
const propsText = (fg, x, y, t, end = false, dim = false) =>
  `<text x="${x}" y="${y}"${end ? ' text-anchor="end"' : ""} fill="${fg}"${dim ? ' opacity=".55"' : ""} font-family="DM Mono, monospace" font-size="8.5" letter-spacing="0.6">${t}</text>`;
const PROPS_POSTERS = {
  lens: svg(PROPS_PAPER, propsLens(PROPS_INK, PROPS_PAPER) + propsText(PROPS_INK, 22, 372, "PROPS.LAB") + propsText(PROPS_INK, 278, 372, "POSTING PLAN — 2026", true)),
  foot: svg(PROPS_PAPER, propsText(PROPS_INK, 22, 40, "PROPS.LAB") + propsText(PROPS_INK, 22, 54, "RAW, OPEN, WEEKLY-ISH", false, true) + propsText(PROPS_INK, 278, 40, "2026", true) + `<image href="assets/work/props/logo.png" x="20" y="306" width="260" height="65"/>`),
  side: svg(PROPS_PAPER, propsText(PROPS_INK, 22, 40, "PROPS.LAB") + propsText(PROPS_INK, 22, 54, "POSTING PLAN", false, true) + propsText(PROPS_INK, 22, 372, "2026", false, true) + `<g transform="translate(296 -14) rotate(90)"><image href="assets/work/props/logo.png" width="428" height="107"/></g>`),
  dark: svg(PROPS_INK, propsLens(PROPS_PAPER, PROPS_INK) + propsText(PROPS_PAPER, 22, 372, "PROPS.LAB") + propsText(PROPS_PAPER, 278, 372, "POSTING PLAN — 2026", true)),
};

/* ---------- Ozone thumbnail ----------
   Kept minimal: the cloud mark above a thin glowing planet horizon (the "layer"),
   on the site's night navy. It's a finished image
   (assets/work/ozone/thumb.jpg); `thumb` also feeds it to the ASCII "developing" effect. */
const OZONE_THUMB = "assets/work/ozone/thumb.jpg?v=2";
const OZONE_POSTER = svg("#07080c", `<image href="${OZONE_THUMB}" width="300" height="400" preserveAspectRatio="xMidYMid slice"/>`);

/* ---------- Paper Cut thumbnail ----------
   The site's own footer (torn paper hills split by a glowing red cut) with the
   Paper Cut mark coming out of the cut (Akira's own composite). A finished image, like Ozone's. */
const PAPERCUT_THUMB = "assets/work/paper-cut/thumb.jpg?v=3";
const PAPERCUT_POSTER = svg("#171614", `<image href="${PAPERCUT_THUMB}" width="300" height="400" preserveAspectRatio="xMidYMid slice"/>`);
// a placeholder poster shaped like a browser window, for website projects
const site = (bg, ink, body, a, b) =>
  svg(bg, `<rect x="20" y="52" width="260" height="300" rx="8" fill="none" stroke="${ink}" stroke-width="2"/><line x1="20" y1="76" x2="280" y2="76" stroke="${ink}" stroke-width="2"/><circle cx="34" cy="64" r="3" fill="${ink}"/><circle cx="46" cy="64" r="3" fill="${ink}"/><circle cx="58" cy="64" r="3" fill="${ink}"/>${body}${cap(ink, a, b)}`);

const projects = [
  {
    title: "Props", soon: "Collab coming soon", real: true, kind: "Content plan & direction", year: "2026", client: "Client work", role: "Posting plan, direction",
    blurb: "I helped Carol Celedon figure out how Props should show up on Instagram. She didn't want it all polished and serious, she wanted it raw and open, so the whole plan is about letting people see how the work actually gets made.",
    link: { href: "https://www.instagram.com/props.lab/", text: "@props.lab on Instagram" },
    poster: PROPS_POSTERS.dark,
  },
  {
    title: "Ozone", kind: "Landing page", year: "2026", client: "Concept", role: "Design & build",
    blurb: "A landing page for a product that I thought was a good idea. It's not real, but I could see it being a really big thing.",
    link: { href: "assets/work/ozone/site/index.html", text: "See the site" },
  poster: OZONE_POSTER, thumb: OZONE_THUMB,
},
{
  title: "Paper Cut", kind: "Landing page", year: "2026", client: "Concept", role: "Design, copy, build",
    blurb: "A landing page for something a lot of people are forgetting nowadays, and that's the actual user experience within their apps. God, I wish something like this existed.",
  link: { href: "assets/work/paper-cut/site/index.html", text: "See the site" },
  poster: PAPERCUT_POSTER, thumb: PAPERCUT_THUMB,
},
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const root = document.documentElement;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = { x: innerWidth / 2, y: innerHeight / 2, moved: false };
const pad = n => String(n).padStart(2, "0");

/* ---------- Theme: dark only ----------
   Flowers are drawn in light characters with inverse shading, and their colour glow is stronger on dark. */
const dark = true;
const inkNow = () => "#f1f1ee";
const glowNow = () => 0.44;

/* ---------- Kinetic display type ---------- */
// Split into letters; each letter gains a little weight as the cursor nears it.
const kinetics = $$("[data-kinetic]").map(el => {
  let i = 0;
  const chars = [];
  $$(".line__inner", el).forEach(line => {
    const text = line.textContent;
    line.textContent = "";
    for (const c of text) {
      const s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i++);
      s.textContent = c === " " ? " " : c;
      line.append(s);
      chars.push({ el: s, v: 0, last: -1 });
    }
  });
  return { el, chars, visible: false };
});

function fit() {
  $$("[data-fit]").forEach(el => {
    el.style.fontSize = "100px";
    el.style.width = "max-content";
    const w = el.getBoundingClientRect().width;
    el.style.width = "";
    el.style.fontSize = (100 * el.clientWidth) / w + "px";
  });
}

function tickKinetic(now) {
  const radius = Math.max(200, innerWidth * 0.2);
  for (const k of kinetics) {
    if (!k.visible) continue;
    const useMouse = fine && mouse.moved;
    const rects = useMouse ? k.chars.map(c => c.el.getBoundingClientRect()) : null;
    k.chars.forEach((c, i) => {
      let t = 0;
      if (reduce) t = 0;
      else if (useMouse) {
        const r = rects[i];
        t = clamp(1 - Math.hypot(mouse.x - (r.left + r.width / 2), mouse.y - (r.top + r.height / 2)) / radius);
        t = t * t * (3 - 2 * t);
      } else {
        t = Math.pow((Math.sin(now / 1400 - i * 0.5) + 1) / 2, 2) * 0.55; // idle wave
      }
      if (c.hold && !reduce) t = Math.max(t, 0.9); // a frog is sitting on this letter
      c.v = lerp(c.v, t, c.hold ? 0.12 : 0.05);
      if (Math.abs(c.v - c.last) > 0.003) {
        c.last = c.v;
        c.el.style.fontVariationSettings = `"wght" ${(300 + 260 * c.v).toFixed(0)}, "wdth" 100`;
      }
    });
  }
}

/* ---------- Work list, preview, case overlay ---------- */
const rows = $("[data-rows]");
const stagePoster = $("[data-preview]");
const stageInfo = $(".stage__info");
const st = Object.fromEntries($$("[data-stage]").map(el => [el.dataset.stage, el]));
rows.innerHTML = projects.map((p, i) => `
  <li class="row" style="--i:${i}">
    <button class="row__btn" data-i="${i}" data-cursor="view" aria-label="${p.title}, ${p.kind}, ${p.real ? "client work" : "concept"}, ${p.year}${p.soon ? ", " + p.soon.toLowerCase() : ""}">
      <span class="row__mask mono"><span>${pad(i + 1)}</span></span>
      <span class="row__mask"><span class="row__t">${p.title}</span></span>
      <span class="row__mask mono row__d"><span>${p.kind}, ${p.real ? "client" : "concept"}</span></span>
      <span class="row__mask mono row__y"><span>${p.year}</span></span>
      <span class="row__thumb">${p.poster}</span>
    </button>
  </li>`).join("");
stagePoster.innerHTML = projects.map(p => `<div class="preview__item">${p.poster}</div>`).join("");
const previewItems = $$(".preview__item");
const rowEls = $$(".row");
const wide = () => innerWidth >= 760;
let z = 1, active = -1, overRows = false, infoTimer, lastPickY = -1;

// The stage beside the list shows the active project: its poster, typed out in
// characters first, plus the client, role and a short description.
const soonTag = p => (p.soon ? ` <span class="soon mono">${p.soon}</span>` : "");
function setActive(i) {
  if (i === active) return;
  active = i;
  markBouquet();
  rows.classList.add("has-active");
  rowEls.forEach((r, j) => r.classList.toggle("is-active", j === i));
  previewItems.forEach((it, j) => it.classList.toggle("is-active", j === i));
  previewItems[i].style.zIndex = ++z;
  develop(previewItems[i], i);
  const p = projects[i];
  stageInfo.classList.add("is-swapping");
  st.blurb.classList.add("is-swapping");
  clearTimeout(infoTimer);
  infoTimer = setTimeout(() => {
    st.idx.textContent = `${pad(i + 1)} / ${pad(projects.length)} — ${p.kind}`;
    st.client.textContent = p.client; st.role.textContent = p.role; st.year.textContent = p.year;
    st.blurb.textContent = p.blurb;
    st.title.innerHTML = p.title + soonTag(p);
    stageInfo.classList.remove("is-swapping");
    st.blurb.classList.remove("is-swapping");
  }, reduce ? 0 : 220);
}
$$(".row__btn").forEach(btn => {
  const i = +btn.dataset.i;
  btn.addEventListener("mouseenter", () => setActive(i));
  btn.addEventListener("focus", () => setActive(i));
  btn.addEventListener("click", () => openCase(i, btn));
});
rows.addEventListener("mouseenter", () => (overRows = true));
rows.addEventListener("mouseleave", () => (overRows = false));
// with no hover, the project nearest the reading line is the active one
function pickByScroll() {
  if (overRows || !wide() || scrollY === lastPickY) return;
  lastPickY = scrollY;
  const line = innerHeight * 0.42;
  let best = -1, dist = Infinity;
  rowEls.forEach((r, i) => {
    const b = r.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - line);
    if (d < dist) { dist = d; best = i; }
  });
  if (best >= 0) setActive(best);
}

const caseEl = $(".case");
const cs = Object.fromEntries($$("[data-case]").map(el => [el.dataset.case, el]));
let current = 0, returnFocus = null, closeTimer;

const caseLink = document.createElement("a");
caseLink.className = "roll mono case__link";
caseLink.target = "_blank"; caseLink.rel = "noopener";
caseLink.innerHTML = "<span></span>";
cs.meta.after(caseLink);
function fillCase(i) {
  const p = projects[i], next = projects[(i + 1) % projects.length];
  current = i;
  cs.idx.textContent = `${pad(i + 1)} / ${pad(projects.length)}`;
  cs.poster.innerHTML = p.poster;
  develop(cs.poster, i, 550);
  cs.kind.textContent = `Specimen ${pad(i + 1)} — ${p.kind}, ${p.real ? "client work" : "concept"}`;
  cs.title.innerHTML = p.title + soonTag(p);
  cs.blurb.textContent = p.blurb;
  cs.meta.innerHTML = `<dt>Type</dt><dd>${p.client}</dd><dt>Role</dt><dd>${p.role}</dd><dt>Year</dt><dd>${p.year}</dd><dt>Flower</dt><dd>${FLOWER_NAMES[bqSpec(i).src]}</dd>`;
  caseLink.hidden = !p.link;
  if (p.link) { caseLink.href = p.link.href; caseLink.dataset.t = p.link.text + " ↗"; caseLink.firstElementChild.textContent = p.link.text + " ↗"; }
  showCaseFlower(i, caseEl.classList.contains("is-open") ? 150 : 650);
  cs.nextTitle.textContent = next.title;
  cs.next.hidden = projects.length < 2;
  renderStudy(p);
}
function openCase(i, from) {
  clearTimeout(closeTimer);
  returnFocus = from;
  fillCase(i);
  caseEl.hidden = false;
  caseEl.classList.remove("is-closing");
  caseEl.scrollTop = 0;
  void caseEl.offsetWidth; // commit start state so the wipe animates
  caseEl.classList.add("is-open");
  root.classList.add("is-locked");
  caseEl.focus({ preventScroll: true });
  cursorState();
}
function closeCase() {
  if (!caseEl.classList.contains("is-open")) return;
  caseEl.classList.add("is-closing");
  root.classList.remove("is-locked");
  closeTimer = setTimeout(() => {
    caseEl.hidden = true;
    caseEl.classList.remove("is-open", "is-closing");
  }, reduce ? 0 : 1300);
  returnFocus?.focus({ preventScroll: true });
}
cs.close.addEventListener("click", closeCase);
cs.next.addEventListener("click", () => {
  caseEl.classList.add("is-swapping");
  setTimeout(() => {
    fillCase((current + 1) % projects.length);
    caseEl.scrollTo({ top: 0 });
    caseEl.classList.remove("is-swapping");
  }, reduce ? 0 : 420);
});
addEventListener("keydown", e => {
  if (e.key === "Escape") closeCase();
  if (e.key === "Tab" && caseEl.classList.contains("is-open")) { // keep focus inside the dialog
    const f = [cs.close, cs.next].filter(el => !el.hidden);
    const idx = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(idx + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
  }
});

/* ---------- Case studies ----------
   A project with a `study` gets a full case study below the first screen of its
   project view. Images are picked up by file name from assets/work/<slug>/ :
     type-1.jpg, type-2.jpg, type-3.jpg   the three featured pieces
     post-01.jpg ... post-09.jpg          the grid
   A slot with no file yet shows a marked placeholder, so nothing needs editing
   here when the images arrive: drop the files in and reload. */
const STUDIES = {
  Props: {
    plan: true,
    situation: "Props is Carol Celedon's photography studio. She wanted it to feel raw and open, not super professional and uptight, and wasn't sure how to get that across on Instagram. So I wrote her a plan, right there in her DMs, simple enough to actually stick to.",
    direction: [
      { t: "Feel", d: "Raw over polished. Just let people see the studio how it really is." },
      { t: "Show the work", d: "Every time she posts something, a making-of or behind the scenes goes with it, so people get how she works." },
      { t: "Show the people", d: "Every now and then a little vlog, like a day in the life of a photographer, or hanging out with friends and clients, so you can tell how chill it is in there." },
    ],
    week: [
      { day: "Every post", post: "The photo + its making-of", note: "The final shot, and how it happened." },
      { day: "Once in a while", post: "A little vlog", note: "A day in the life, or a shoot with friends and clients." },
      { day: "How often", post: "Weekly-ish", note: "Weekly is the goal, but honestly she can post whenever she feels like it." },
    ],
    outcome: "",
    quote: "",
    next: "Carol and I might be doing a collab soon, so stay tuned.",
  },
};
const hasStudy = st => !!st && (!st.plan || !!(st.situation || st.direction.length || st.week.length || st.outcome || st.quote));
function renderPlanStudy(st) {
  let n = 0;
  const label = t => `<p class="label mono">(${pad(++n)}) ${t}</p>`;
  return [
    st.situation && `<section class="study__row" data-sr>${label("Situation")}<p class="study__text">${st.situation}</p></section>`,
    st.direction.length && `<section class="study__row" data-sr>${label("Direction")}<dl class="study__notes">${st.direction.map(d => `<div><dt class="mono">${d.t}</dt><dd>${d.d}</dd></div>`).join("")}</dl></section>`,
    st.week.length && `<section data-sr>${label("The posting plan")}<ol class="plan">${st.week.map(w => `<li><span class="mono">${w.day}</span><strong>${w.post}</strong>${w.note ? `<p>${w.note}</p>` : ""}</li>`).join("")}</ol></section>`,
    st.outcome && `<section class="study__row" data-sr>${label("What changed")}<p class="study__text">${st.outcome}</p></section>`,
    st.quote && `<section class="study__row" data-sr>${label("From Props")}<p class="study__big">“${st.quote}”</p></section>`,
    st.next && `<section class="study__row" data-sr>${label("What's next")}<p class="study__big">${st.next}</p></section>`,
  ].filter(Boolean).join("");
}
const studyEl = document.createElement("div");
studyEl.className = "study";
caseEl.append(studyEl);
const studyCue = document.createElement("p");
studyCue.className = "study__cue mono";
studyCue.textContent = "Scroll for the case study ↓";
$(".case__body").after(studyCue);
const studyIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { root: caseEl, threshold: 0.12 });
const slot = (file, label, ratio) =>
  `<figure class="slot" style="aspect-ratio:${ratio}" data-label="${label}"><img src="${file}" alt="${label}" loading="lazy" onerror="this.remove()"></figure>`;
function renderStudy(p) {
  const st = STUDIES[p.title];
  studyCue.hidden = !hasStudy(st);
  if (!hasStudy(st)) { studyEl.innerHTML = ""; return; }
  if (st.plan) {
    studyEl.innerHTML = renderPlanStudy(st);
    $$("[data-sr]", studyEl).forEach(el => (reduce ? el.classList.add("in") : studyIO.observe(el)));
    return;
  }
  const dir = `assets/work/${st.slug}/`, next = projects[(projects.indexOf(p) + 1) % projects.length];
  studyEl.innerHTML = `
    <section class="study__row" data-sr><p class="label mono">(01) Brief</p><p class="study__text">${st.brief}</p></section>
    <section class="study__row" data-sr><p class="label mono">(02) Idea</p><p class="study__big">${st.idea}</p></section>
    <section data-sr>
      <p class="label mono">(03) ${st.typesTitle}</p>
      <div class="study__types">${st.types.map((t, i) => `<article>${slot(`${dir}type-${i + 1}.jpg`, t.name, "4 / 5")}<h3>${t.name}</h3><p>${t.note}</p></article>`).join("")}</div>
    </section>
    <section data-sr>
      <p class="label mono">(04) ${st.gridTitle}</p>
      <div class="study__grid">${range(st.grid, i => slot(`${dir}post-${pad(i + 1)}.jpg`, `Post ${pad(i + 1)}`, "1 / 1"))}</div>
    </section>
    <section class="study__row" data-sr><p class="label mono">(05) Decisions</p><dl class="study__notes">${st.decisions.map(d => `<div><dt class="mono">${d.t}</dt><dd>${d.d}</dd></div>`).join("")}</dl></section>
    <section class="study__row" data-sr><p class="label mono">(06) Next</p><p class="study__text">${st.next}</p></section>
    ${projects.length > 1 ? "" : "<!--"}<button class="case__next study__next" data-sr><span class="mono">Next flower</span><strong>${next.title}</strong></button>${projects.length > 1 ? "" : "-->"}`;
  $(".study__next", studyEl)?.addEventListener("click", () => cs.next.click());
  $$("[data-sr]", studyEl).forEach(el => (reduce ? el.classList.add("in") : studyIO.observe(el)));
}

/* ---------- Scroll-scrubbed statement ---------- */
const scrub = $("[data-scrub]");
const words = scrub.textContent.trim().split(/\s+/).map(w => {
  const s = document.createElement("span");
  s.className = "w";
  s.textContent = s.dataset.t = w;
  return s;
});
scrub.textContent = "";
words.forEach((w, i) => scrub.append(w, i < words.length - 1 ? " " : ""));
let litCount = -1;
function tickScrub() {
  const r = scrub.getBoundingClientRect();
  // starts as the paragraph enters at the bottom of the screen and is fully lit while it is
  // still in the lower third, well before it reaches the middle
  const p = clamp((innerHeight * 0.98 - r.top) / (r.height + innerHeight * 0.3));
  scrubP = p;
  const lit = Math.round(p * words.length);
  if (lit === litCount) return;
  if (!reduce && litCount >= 0) for (let i = litCount; i < lit; i++) scrambling.set(words[i], performance.now() + (i - litCount) * 45);
  litCount = lit;
  words.forEach((w, i) => (w.style.opacity = i < lit ? 1 : ""));
}

/* ---------- Cursor + magnetic ---------- */
const cursor = $(".cursor");
const cpos = { x: mouse.x, y: mouse.y };
const ppos = { x: mouse.x, y: mouse.y };
if (fine && !reduce) root.classList.add("has-cursor");
addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  mouse.x = e.clientX; mouse.y = e.clientY;
  cursor.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`; // set here, not in the frame loop, so it never trails the pointer
  if (!mouse.moved) { mouse.moved = true; Object.assign(cpos, mouse); Object.assign(ppos, mouse); cursor.classList.add("is-on"); }
  cursorState(e.target);
});
// what is under the pointer decides the cursor's shape (also re-checked on scroll)
function cursorState(target = document.elementFromPoint(mouse.x, mouse.y)) {
  const t = target?.closest?.("[data-cursor], a, button");
  const view = t?.dataset.cursor === "view";
  cursor.classList.toggle("is-view", !!view);
  cursor.classList.toggle("is-link", !!t && !view);
}
addEventListener("scroll", () => mouse.moved && cursorState(), { passive: true });
document.addEventListener("mouseleave", () => cursor.classList.remove("is-on"));
document.addEventListener("mouseenter", () => mouse.moved && cursor.classList.add("is-on"));

if (fine && !reduce) {
  $$("[data-magnetic]").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`;
    });
    el.addEventListener("mouseleave", () => (el.style.translate = ""));
  });
}

/* ---------- Marquee (drifts; scroll nudges its speed and direction) ---------- */
let mx = 0, mdir = 1, vel = 0, lastY = scrollY, half = 0;

/* ---------- Hero: ASCII flowers + frogs ----------
   Flowers are real photographs (assets/flowers, all CC0) converted to ASCII in
   the browser, laid out around the name and grown from the centre outward.
   A blurred copy of each photo sits underneath as a faint colour glow.
   Frogs hop between the letter tops and the hairline. */
const heroChars = kinetics[0].chars;
const heroInner = $(".hero__inner");
const heroTitle = $(".hero__title");
const heroRule = $(".hero__foot");
const rand = (a, b) => a + Math.random() * (b - a);
let inkBase = 0, inkFont = 0;

// distance from a letter box's top to its baseline / the top of its ink, from the real font
function measureInk() {
  const first = heroChars[0].el;
  const probe = document.createElement("span");
  probe.style.cssText = "display:inline-block;width:0;height:0";
  first.parentNode.append(probe);
  inkBase = probe.getBoundingClientRect().bottom - first.getBoundingClientRect().top;
  probe.remove();
  inkFont = parseFloat(getComputedStyle(first).fontSize);
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = `300 ${inkFont}px "Bricolage Grotesque"`;
  heroChars.forEach(c => (c.ascent = ctx.measureText(c.el.textContent).actualBoundingBoxAscent || inkFont * 0.7));
}
// the name's ink box, in hero-inner coordinates
function nameBox() {
  const o = heroInner.getBoundingClientRect(), t = heroTitle.getBoundingClientRect();
  const first = heroChars[0], last = heroChars[heroChars.length - 1];
  return {
    left: t.left - o.left, width: t.width,
    top: first.el.getBoundingClientRect().top + inkBase - first.ascent - o.top,
    base: last.el.getBoundingClientRect().top + inkBase - o.top,
  };
}

/* Flowers. Each one sprouts from a letter of the name:
     at:   which letter (0 = A, 1 = k, 2 = i, 3 = r, 4 = a, 5 = U, 6 = r, 7 = i, 8 = e, 9 = l)
     u:    where across that letter the stem leaves it (0 left, 1 right)
     ang:  direction it grows, in degrees (negative = up out of the top, positive = down out of the bottom)
     stem: stem length, size: blossom size (both relative), bend: how much the stem curves, and which way */
const FLOWERS = [
  // out of the tops of the letters
  { src: "waterlily",     at: 0, u: 0.5,  ang: -114, stem: 0.3,  size: 1.15, bend: 0.6 },
  { src: "chrysanthemum", at: 1, u: 0.16, ang: -84,  stem: 0.8,  size: 0.8,  bend: -0.5 },
  { src: "dahlia",        at: 2, u: 0.5,  ang: -66,  stem: 0.28, size: 0.55, bend: 0.4 },
  { src: "violet-lily",   at: 4, u: 0.6,  ang: -56,  stem: 0.55, size: 1.0,  bend: -0.6 },
  { src: "lotus",         at: 5, u: 0.14, ang: -101, stem: 0.7,  size: 0.85, bend: 0.5 },
  { src: "magnolia",      at: 8, u: 0.5,  ang: -80,  stem: 0.32, size: 0.95, bend: -0.4 },
  { src: "dahlia",        at: 9, u: 0.5,  ang: -58,  stem: 0.55, size: 1.05, bend: 0.6 },
  // out of the bottoms
  { src: "magnolia",      at: 0, u: 0.12, ang: 112,  stem: 0.55, size: 0.9,  bend: -0.5 },
  { src: "lotus",         at: 3, u: 0.2,  ang: 97,   stem: 0.85, size: 0.7,  bend: 0.5 },
  { src: "chrysanthemum", at: 5, u: 0.5,  ang: 84,   stem: 0.5,  size: 1.0,  bend: -0.4 },
  { src: "violet-lily",   at: 7, u: 0.5,  ang: 70,   stem: 0.95, size: 0.6,  bend: 0.5 },
  { src: "waterlily",     at: 9, u: 0.5,  ang: 66,   stem: 0.6,  size: 0.85, bend: -0.6 },
  // out of the sides (v: how far down the letter the stem leaves, 0 top, 1 baseline)
  { src: "violet-lily",   at: 0, u: 0.27, v: 0.5,  ang: -158, stem: 1.25, size: 0.95, bend: -0.5 },
  { src: "dahlia",        at: 0, u: 0.08, v: 0.93, ang: -176, stem: 1.9,  size: 0.7,  bend: 0.45 },
  { src: "chrysanthemum", at: 0, u: 0.1,  v: 0.96, ang: 152,  stem: 1.45, size: 0.6,  bend: -0.5 },
  { src: "lotus",         at: 9, u: 0.5,  v: 0.3,  ang: -22,  stem: 1.2,  size: 0.9,  bend: 0.5 },
  { src: "magnolia",      at: 9, u: 0.5,  v: 0.62, ang: 6,    stem: 1.95, size: 0.75, bend: -0.45 },
  { src: "waterlily",     at: 9, u: 0.5,  v: 0.9,  ang: 30,   stem: 1.35, size: 0.6,  bend: 0.5 },
];
// Phones: the name stacks as two words. Flowers come out of the top of the first word,
// the bottom of the second, and short ones out of both sides, all kept inside the screen.
const FLOWERS_SMALL = [
  { src: "waterlily",     at: 0, u: 0.5,  ang: -112, stem: 0.35, size: 1.0,  bend: 0.6 },
  { src: "chrysanthemum", at: 1, u: 0.16, ang: -90,  stem: 0.95, size: 0.72, bend: -0.5 },
  { src: "violet-lily",   at: 3, u: 0.3,  ang: -68,  stem: 0.5,  size: 0.88, bend: 0.5 },
  { src: "dahlia",        at: 4, u: 0.6,  ang: -52,  stem: 0.9,  size: 0.78, bend: -0.6 },
  { src: "magnolia",      at: 5, u: 0.5,  ang: 114,  stem: 0.45, size: 0.9,  bend: -0.5 },
  { src: "lotus",         at: 7, u: 0.5,  ang: 90,   stem: 0.95, size: 0.7,  bend: 0.5 },
  { src: "waterlily",     at: 9, u: 0.5,  ang: 62,   stem: 0.5,  size: 0.84, bend: -0.6 },
  { src: "violet-lily",   at: 0, u: 0.1,  v: 0.9,  ang: 178, stem: 0.38, size: 0.56, bend: 0.4 },
  { src: "magnolia",      at: 4, u: 0.9,  v: 0.55, ang: -6,  stem: 0.38, size: 0.54, bend: 0.4 },
  { src: "lotus",         at: 5, u: 0.14, v: 0.45, ang: 172, stem: 0.38, size: 0.54, bend: -0.4 },
  { src: "dahlia",        at: 9, u: 0.5,  v: 0.4,  ang: -8,  stem: 0.4,  size: 0.6,  bend: -0.4 },
];
const WHITES = { valley: 0.5, "white-lily": 0.52 }; // photos where the flower is white on a coloured background
const CUTS = { chrysanthemum: 0.3 }; // brightness below which a photo's dark background is dropped (default 0.16)
const RAMP = " .'`,:;-~+=<>i!lI?/|()1{}[]rcvunxzjftLCJUYXZO0Qoahkbdpqwm*WMB8&%$#@";
const CELL = 3.4; // px per character column
const dpr = Math.min(devicePixelRatio || 1, 2);
const smooth = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const flowers = [];
let garden;

// photo -> cropped cut-out (brightness, coverage, and a small colour copy for the glow)
function loadFlower(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = reject;
    img.onload = () => {
      const W = 300, H = Math.round((W * img.height) / img.width);
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const cx = cv.getContext("2d", { willReadFrequently: true });
      cx.drawImage(img, 0, 0, W, H);
      const id = cx.getImageData(0, 0, W, H), px = id.data, cut = CUTS[src] ?? 0.16, white = WHITES[src];
      let x0 = W, y0 = H, x1 = 0, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        // dark-background photos are cut out by brightness; white flowers on a coloured background by whiteness
        const a = white ? smooth(Math.min(px[i], px[i + 1], px[i + 2]) / 255, white, white + 0.2) : smooth(Math.max(px[i], px[i + 1], px[i + 2]) / 255, cut, cut + 0.14);
        px[i + 3] = a * 255;
        if (a > 0.5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
      cx.putImageData(id, 0, 0);
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      const crop = cx.getImageData(x0, y0, bw, bh);
      resolve({ px: crop.data, bw, bh, aspect: bw / bh, crop });
    };
    img.src = `assets/flowers/${src}.jpg`;
  });
}
// cut-out -> grid of characters: darker and edgier areas get denser glyphs
function buildGrid(f, cols) {
  const cw = f.bw / cols, ch = cw / 0.6, rows = Math.max(1, Math.floor(f.bh / ch));
  const L = new Float32Array(cols * rows), A = new Float32Array(cols * rows), lums = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    let l = 0, a = 0, n = 0;
    const xa = Math.floor(c * cw), xb = Math.max(xa + 1, Math.floor((c + 1) * cw)), ya = Math.floor(r * ch), yb = Math.max(ya + 1, Math.floor((r + 1) * ch));
    for (let y = ya; y < yb && y < f.bh; y++) for (let x = xa; x < xb && x < f.bw; x++) {
      const i = (y * f.bw + x) * 4;
      l += 0.65 * Math.max(f.px[i], f.px[i + 1], f.px[i + 2]) + 0.35 * (0.299 * f.px[i] + 0.587 * f.px[i + 1] + 0.114 * f.px[i + 2]); a += f.px[i + 3]; n++; // mostly brightness, so saturated petals still read as light
    }
    const k = r * cols + c;
    L[k] = n ? l / n / 255 : 0; A[k] = n ? a / n / 255 : 0;
    if (A[k] > 0.5) lums.push(L[k]);
  }
  lums.sort((a, b) => a - b);
  const lo = lums[Math.floor(lums.length * 0.04)] ?? 0, hi = lums[Math.floor(lums.length * 0.96)] ?? 1;
  for (let k = 0; k < L.length; k++) L[k] = clamp((L[k] - lo) / (hi - lo || 1));
  // local contrast: push each cell away from its neighbourhood average so petal edges separate
  const inside = (cc, rr) => cc >= 0 && rr >= 0 && cc < cols && rr < rows && A[rr * cols + cc] >= 0.4;
  const C = new Float32Array(L.length);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    let sum = 0, n = 0;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -3; dc <= 3; dc++) if (inside(c + dc, r + dr)) { sum += L[(r + dr) * cols + c + dc]; n++; }
    const k = r * cols + c;
    C[k] = clamp(L[k] + 2.2 * (L[k] - (n ? sum / n : L[k])));
  }
  const cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = r * cols + c;
    if (A[k] < 0.4) continue;
    const at = (cc, rr) => (inside(cc, rr) ? C[rr * cols + cc] : null);
    const l = at(c - 1, r), rt = at(c + 1, r), u = at(c, r - 1), d = at(c, r + 1);
    const rim = l === null || rt === null || u === null || d === null;
    const edge = Math.hypot((rt ?? C[k]) - (l ?? C[k]), (d ?? C[k]) - (u ?? C[k]));
    const dens = clamp((0.5 * Math.pow(f.invert ? C[k] : 1 - C[k], 2.1) + 0.75 * edge + (rim ? 0.16 : 0)) * A[k]);
    const i = Math.round(dens * (RAMP.length - 1));
    if (i < 1) continue; // brightest parts of a petal stay as bare paper
    cells.push({ c, r, i, a: 0.55 + 0.45 * dens, t: clamp(Math.hypot((c / cols - 0.5) * 1.5, r / rows - 0.85) / 1.1) * 0.8 + Math.random() * 0.2 });
  }
  f.cols = cols; f.rows = rows; f.cells = cells;
}
// g: growth 0..1. Characters appear from the centre outward and thicken as they mature.
function drawFlower(f, g) {
  const cx = f.ctx, cw = f.w / f.cols, ch = f.h / f.rows;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, f.w, f.h);
  cx.font = `400 ${(cw / 0.6).toFixed(2)}px "DM Mono", monospace`;
  cx.textBaseline = "top";
  cx.fillStyle = f.ink || "#0d0d0c";
  const reach = g * 1.3;
  for (const cell of f.cells) {
    let i = cell.i;
    if (g < 1) {
      if (reach < cell.t) continue;
      i = Math.max(1, Math.round(i * clamp((reach - cell.t) / 0.3)));
    }
    cx.globalAlpha = cell.a;
    cx.fillText(RAMP[i], cell.c * cw, cell.r * ch);
  }
  if (f.extra) f.extra(cx, g); // anything a particular flower draws on top of itself
}
let stems, stemCtx;
// characters along a stem's curve; ox/oy move the tip when the blossom is pushed aside
function stemPoints(f, ox, oy) {
  const { ax, ay, dx, dy, len } = f.geo, tx = f.geo.tx + ox, ty = f.geo.ty + oy, mx = f.geo.mx + ox * 0.45, my = f.geo.my + oy * 0.45;
  const pts = [], n = Math.max(3, Math.round(len / 5.2));
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = 1 - t;
    const x = q * q * ax + 2 * q * t * mx + t * t * tx, y = q * q * ay + 2 * q * t * my + t * t * ty;
    const deg = ((Math.atan2(2 * q * (my - ay) + 2 * t * (ty - my), 2 * q * (mx - ax) + 2 * t * (tx - mx)) * 180) / Math.PI + 360) % 180;
    pts.push({ x, y, ch: deg < 22.5 || deg > 157.5 ? "-" : deg < 67.5 ? "\\" : deg < 112.5 ? "|" : "/" });
    if (i > 2 && i < n - 2 && i % 5 === 0) pts.push({ x: x - dy * 5 * (i % 2 ? 1 : -1), y: y + dx * 5 * (i % 2 ? 1 : -1), ch: "~" }); // a leaf
  }
  return pts;
}
function placeGarden(redraw) {
  if (!garden) return;
  const o = heroInner.getBoundingClientRect(), box = nameBox();
  const stacked = heroChars[5].el.getBoundingClientRect().top - heroChars[0].el.getBoundingClientRect().top > 10;
  const S = clamp(box.width * (stacked ? 0.36 : 0.25), 64, 210);
  stems.width = Math.round(o.width * dpr); stems.height = Math.round(o.height * dpr);
  for (const f of flowers) {
    const s = f.spec, c = heroChars[s.at], r = c.el.getBoundingClientRect();
    const sideways = s.v !== undefined;
    const up = stacked ? s.at < 5 : s.ang < 0; // when the name stacks, the top word flowers upward and the bottom word downward
    const ang = ((sideways ? s.ang : (up ? -1 : 1) * Math.abs(s.ang)) * Math.PI) / 180;
    // the stem starts just inside the letter's stroke, so it reads as coming out of the letter
    const ax = r.left + r.width * s.u - o.left;
    const inkTop = r.top + inkBase - c.ascent, inkBottom = r.top + inkBase;
    const ay = (sideways ? inkTop + (inkBottom - inkTop) * s.v : up ? inkTop + inkFont * 0.07 : inkBottom - inkFont * 0.05) - o.top;
    const len = s.stem * S, size = S * s.size, dx = Math.cos(ang), dy = Math.sin(ang);
    const tx = ax + dx * len, ty = ay + dy * len;
    const mx = (ax + tx) / 2 - dy * s.bend * len * 0.35, my = (ay + ty) / 2 + dx * s.bend * len * 0.35;
    f.ax = ax;
    f.geo = { ax, ay, mx, my, tx, ty, dx, dy, len };
    f.stem = stemPoints(f, f.ox || 0, f.oy || 0);
    f.w = size * Math.sqrt(f.aspect); f.h = size / Math.sqrt(f.aspect);
    const cx = tx + dx * size * 0.26, cy = ty + dy * size * 0.26; // blossom sits on the stem tip
    const left = cx - f.w / 2, top = cy - f.h / 2;
    f.cx = cx; f.cy = cy;
    f.turn = ((ang * 180) / Math.PI + 90) * 0.85 + s.bend * 10; // faces away from the letter
    Object.assign(f.el.style, { left: left.toFixed(1) + "px", top: top.toFixed(1) + "px", width: f.w.toFixed(1) + "px", height: f.h.toFixed(1) + "px" });
    f.el.style.transformOrigin = f.sway.style.transformOrigin = `${(tx - left).toFixed(1)}px ${(ty - top).toFixed(1)}px`;
    const cols = clamp(Math.round(f.w / CELL), 22, 84);
    if (redraw || cols !== f.cols) {
      buildGrid(f, cols);
      f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
      if (f.done) drawFlower(f, 1);
    }
    if (f.done) f.el.style.rotate = f.turn.toFixed(2) + "deg";
  }
  drawStems(performance.now());
}
function drawStems(now) {
  stemCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stemCtx.clearRect(0, 0, stems.width, stems.height);
  stemCtx.font = '400 8px "DM Mono", monospace';
  stemCtx.textAlign = "center"; stemCtx.textBaseline = "middle";
  stemCtx.fillStyle = inkNow(); stemCtx.globalAlpha = 0.62;
  for (const f of flowers) {
    const p = f.done ? 1 : clamp((now - f.t0) / f.stemDur);
    const n = Math.floor((1 - Math.pow(1 - p, 2)) * f.stem.length);
    for (let i = 0; i < n; i++) stemCtx.fillText(f.stem[i].ch, f.stem[i].x, f.stem[i].y);
  }
}
const photoCache = {};
const getPhoto = src => (photoCache[src] ||= loadFlower(src));
async function initGarden() {
  measureInk();
  const photos = {};
  try {
    await Promise.all([...new Set([...FLOWERS, ...FLOWERS_SMALL].map(s => s.src))].map(async src => (photos[src] = await getPhoto(src))));
    await document.fonts.load('400 10px "DM Mono"');
  } catch { return; } // photos missing: the hero simply stays plain
  garden = document.createElement("div");
  garden.className = "garden";
  garden.setAttribute("aria-hidden", "true");
  heroInner.prepend(garden);
  stems = document.createElement("canvas");
  stems.className = "garden__stems";
  stemCtx = stems.getContext("2d");
  garden.append(stems);
  const specs = innerWidth < 760 ? FLOWERS_SMALL : FLOWERS;
  specs.forEach(spec => {
    const f = { ...photos[spec.src], spec, done: false, ink: inkNow(), invert: dark };
    f.el = document.createElement("div");
    f.el.className = "bloom";
    f.sway = document.createElement("div");
    f.sway.className = "bloom__sway";
    f.sway.style.animationDuration = rand(7, 11).toFixed(1) + "s";
    f.sway.style.animationDelay = -rand(0, 8).toFixed(1) + "s";
    f.glow = document.createElement("canvas"); // the photo cut-out itself, blurred by CSS
    f.glow.className = "bloom__glow";
    f.glow.width = f.bw; f.glow.height = f.bh;
    f.glow.getContext("2d").putImageData(f.crop, 0, 0);
    f.canvas = document.createElement("canvas");
    f.canvas.className = "bloom__ascii";
    f.ctx = f.canvas.getContext("2d");
    f.sway.append(f.glow, f.canvas);
    f.el.append(f.sway);
    garden.append(f.el);
    f.t0 = Infinity; f.stemDur = 1; f.stem = [];
    flowers.push(f);
  });
  placeGarden(true);
  // grow from the middle of the name outward
  const box = nameBox(), now = performance.now();
  flowers.forEach(f => {
    f.t0 = now + (Math.abs(f.ax - (box.left + box.width / 2)) / box.width) * 1500 + rand(0, 250);
    f.stemDur = 500 + f.spec.stem * 700;
    if (reduce) { f.done = true; drawFlower(f, 1); f.glow.style.opacity = glowNow(); f.el.style.scale = 1; f.el.style.rotate = f.turn.toFixed(2) + "deg"; }
  });
  if (reduce) drawStems(now);
}
function tickGarden(now) {
  let growing = false;
  for (const f of flowers) {
    if (f.done || now < f.t0) { growing = growing || !f.done; continue; }
    growing = true;
    const p = clamp((now - f.t0 - f.stemDur * 0.8) / 2300); // the blossom opens as the stem arrives
    if (p <= 0) continue;
    const g = 1 - Math.pow(1 - p, 3);
    drawFlower(f, p >= 1 ? 1 : g);
    f.el.style.scale = (0.12 + 0.88 * g).toFixed(3);
    f.el.style.rotate = (f.turn - 34 * (1 - g) * Math.sign(f.spec.bend)).toFixed(2) + "deg";
    f.glow.style.opacity = (glowNow() * g * g).toFixed(3);
    if (p >= 1) f.done = true;
  }
  if (growing && stems) drawStems(now);
}

/* Brushing: the cursor pushes aside any blossom it sweeps through. The push follows
   the cursor's direction and speed; the blossom then springs back and settles. */
let pmx = mouse.x, pmy = mouse.y;
const brushV = { x: 0, y: 0, s: 0 };
function spring(f, cx, cy, R, mvx, mvy, speed) {
  if (f.ox === undefined) { f.ox = f.oy = f.vx = f.vy = 0; }
  const d = Math.hypot(mouse.x - (cx + f.ox), mouse.y - (cy + f.oy));
  if (mouse.moved && speed > 0.4 && d < R) {
    const w = (1 - d / R) * 0.045; // strongest through the middle of the flower; kept gentle
    f.vx += clamp(mvx, -22, 22) * w; f.vy += clamp(mvy, -22, 22) * w;
  }
  // a soft, slow spring: the blossom drifts aside and floats back without snapping
  f.vx = (f.vx - 0.014 * f.ox) * 0.93; f.vy = (f.vy - 0.014 * f.oy) * 0.93;
  const lim = R * 0.3;
  f.ox = clamp(f.ox + f.vx, -lim, lim); f.oy = clamp(f.oy + f.vy, -lim, lim);
  const live = Math.abs(f.ox) + Math.abs(f.oy) + Math.abs(f.vx) + Math.abs(f.vy) > 0.06;
  if (!live && !f.live) return false;
  if (!live) f.ox = f.oy = f.vx = f.vy = 0;
  f.live = live;
  return true;
}
function tickBrush() {
  const mvx = mouse.x - pmx, mvy = mouse.y - pmy, speed = Math.hypot(mvx, mvy);
  brushV.x = mvx; brushV.y = mvy; brushV.s = speed; // shared with the bouquet
  pmx = mouse.x; pmy = mouse.y;
  if (reduce || !fine) return;
  if (garden && kinetics[0].visible) {
    const o = heroInner.getBoundingClientRect();
    let moved = false;
    for (const f of flowers) {
      if (!f.done || !spring(f, o.left + f.cx, o.top + f.cy, Math.max(f.w, f.h) * 0.62, mvx, mvy, speed)) continue;
      moved = true;
      f.el.style.translate = `${f.ox.toFixed(1)}px ${f.oy.toFixed(1)}px`;
      f.el.style.rotate = (f.turn + (f.oy * f.geo.dx - f.ox * f.geo.dy) * 0.22).toFixed(2) + "deg"; // leans the way it was pushed
      f.stem = stemPoints(f, f.ox, f.oy);
    }
    if (moved) drawStems(performance.now());
  }
  for (const f of [plant, ...colBlooms]) {
    if (!f || !f.done) continue;
    const r = f.el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    if (f.ox === undefined) f.ox = f.oy = f.vx = f.vy = 0;
    if (!spring(f, (r.left + r.right) / 2 - f.ox, (r.top + r.bottom) / 2 - f.oy, Math.max(r.width, r.height) * 0.55, mvx, mvy, speed)) continue;
    f.el.style.translate = `${(f.ox * 0.6).toFixed(1)}px ${(f.oy * 0.6).toFixed(1)}px`;
    f.el.style.rotate = (f.ox * 0.3).toFixed(2) + "deg";
  }
}

/* Frogs */
const FROG = {
  sit:    [" @..@ ", "(----)", "( >< )", "^^  ^^"],
  blink:  [" -..- ", "(----)", "( >< )", "^^  ^^"],
  crouch: ["      ", " @..@ ", "(-><-)", "^^^^^^"],
  leap:   [" @..@ ", "(----)", " )  ( ", " /  \\ "],
};
const perchAt = { A: 0.5, k: 0.16, i: 0.5, r: 0.3, a: 0.5, U: 0.14, e: 0.5, l: 0.5 }; // where on each glyph a frog can stand
const frogs = [];
let frogLayer;

function perchPos(p, o) {
  if (p.c) {
    const r = p.c.el.getBoundingClientRect();
    return { x: r.left + r.width * p.u - o.left, y: r.top + inkBase - p.c.ascent - o.top };
  }
  const r = heroRule.getBoundingClientRect();
  return { x: r.left + r.width * p.u - o.left, y: r.top - o.top };
}
function pickPerch(f) {
  const free = heroChars.filter(c => !c.frog && c.el.textContent.trim());
  if (free.length && Math.random() < 0.6) {
    const c = free[Math.floor(Math.random() * free.length)];
    c.frog = f;
    return { c, u: perchAt[c.el.textContent] ?? 0.5 };
  }
  return { u: rand(0.03, 0.97) };
}
function setFrame(f, name) {
  if (f.frame === name) return;
  f.frame = name;
  f.el.textContent = FROG[name].join("\n");
}
function squash(c, amount) {
  if (reduce) return;
  c.el.animate(
    [
      { transform: "none" },
      { transform: `translateY(${amount}%) scaleY(${1 - amount / 50})`, offset: 0.16 },
      { transform: `translateY(${-amount / 6}%) scaleY(${1 + amount / 300})`, offset: 0.5 },
      { transform: "none" },
    ],
    { duration: 950, easing: "cubic-bezier(0.2, 0, 0, 1)" }
  );
}
function initFrogs() {
  measureInk();
  frogLayer = document.createElement("div");
  frogLayer.className = "frogs";
  frogLayer.setAttribute("aria-hidden", "true");
  heroInner.append(frogLayer);
  const n = innerWidth < 760 ? 2 : 3;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("pre");
    el.className = "frog";
    frogLayer.append(el);
    const f = { el, state: "sit", perch: { u: (i + 0.5) / n + rand(-0.08, 0.08) }, next: performance.now() + 900 + i * 1400, blink: 0 };
    setFrame(f, "sit");
    f.w = el.offsetWidth; f.h = el.offsetHeight;
    frogs.push(f);
  }
  tickFrogs(performance.now());
  requestAnimationFrame(() => frogLayer.classList.add("in"));
}
function tickFrogs(now) {
  if (!frogLayer) return;
  const o = heroInner.getBoundingClientRect();
  for (const f of frogs) {
    let pos;
    if (f.state === "sit") {
      pos = perchPos(f.perch, o);
      const near = fine && mouse.moved && Math.hypot(mouse.x - (pos.x + o.left), mouse.y - (pos.y + o.top - f.h / 2)) < 70;
      if (!reduce && (now > f.next || near)) {
        f.state = "crouch"; f.t0 = now;
        if (f.perch.c) squash(f.perch.c, 1.5);
      } else {
        if (now > f.blink) f.blink = now + rand(2200, 6000);
        setFrame(f, f.blink - now < 140 ? "blink" : "sit");
      }
    }
    if (f.state === "crouch") {
      pos = perchPos(f.perch, o);
      setFrame(f, "crouch");
      if (now - f.t0 > 170) {
        if (f.perch.c) { f.perch.c.frog = null; f.perch.c.hold = false; }
        f.from = pos;
        f.perch = pickPerch(f);
        const to = perchPos(f.perch, o);
        const dist = Math.hypot(to.x - pos.x, to.y - pos.y);
        f.dur = clamp(420 + dist * 0.55, 520, 1250);
        f.arc = Math.max(70, dist * 0.3);
        f.state = "leap"; f.t0 = now;
      }
    }
    if (f.state === "leap") {
      const p = clamp((now - f.t0) / f.dur);
      const to = perchPos(f.perch, o);
      pos = { x: lerp(f.from.x, to.x, p), y: lerp(f.from.y, to.y, p) - f.arc * 4 * p * (1 - p) };
      setFrame(f, "leap");
      if (p >= 1) {
        f.state = "land"; f.t0 = now;
        if (f.perch.c) { f.perch.c.hold = true; squash(f.perch.c, 4); }
      }
    }
    if (f.state === "land") {
      pos = perchPos(f.perch, o);
      setFrame(f, "crouch");
      if (now - f.t0 > 190) { f.state = "sit"; f.next = now + rand(1600, 5200); }
    }
    f.el.style.transform = `translate3d(${(pos.x - f.w / 2).toFixed(1)}px, ${(pos.y - f.h + 1).toFixed(1)}px, 0)`;
  }
}

/* ---------- Footer: a meadow of large ASCII flowers ----------
   Big blossoms in a back row, smaller ones in front, all on stems that come up out of the ground.
   x: where the blossom sits across the meadow (0 left, 1 right), y: how far down (0 top, 1 ground),
   size: blossom size as a share of the meadow's height, bend: stem curve. */
const MEADOW = [
  { src: "waterlily",     x: 0.12, y: 0.5,  size: 0.78, bend: 0.4,  back: true },
  { src: "lotus",         x: 0.37, y: 0.4,  size: 0.66, bend: -0.4, back: true },
  { src: "magnolia",      x: 0.63, y: 0.52, size: 0.74, bend: 0.35, back: true },
  { src: "violet-lily",   x: 0.88, y: 0.42, size: 0.7,  bend: -0.4, back: true },
  { src: "chrysanthemum", x: 0.25, y: 0.68, size: 0.46, bend: 0.4 },
  { src: "dahlia",        x: 0.5,  y: 0.72, size: 0.4,  bend: -0.3 },
  { src: "waterlily",     x: 0.77, y: 0.7,  size: 0.42, bend: 0.35 },
];
const MEADOW_SMALL = [0, 1, 3, 4, 6]; // phones: fewer, so each one is still large
const meadow = { el: $("[data-meadow]"), fls: [], ready: false, visible: false, t0: Infinity, done: false, grass: [] };
async function initMeadow() {
  const m = meadow;
  if (!m.el) return;
  m.cv = { back: $(".foot__back canvas", m.el), front: $(".foot__front canvas", m.el) };
  m.cx = { back: m.cv.back.getContext("2d"), front: m.cv.front.getContext("2d") };
  const specs = innerWidth < 760 ? MEADOW_SMALL.map(i => MEADOW[i]) : MEADOW;
  try {
    await Promise.all(specs.map(sp => getPhoto(sp.src)));
    await document.fonts.load('400 10px "DM Mono"');
  } catch { return; }
  for (const spec of specs) {
    const f = { ...(await getPhoto(spec.src)), spec, ink: inkNow(), invert: true, g: 0 };
    f.el = document.createElement("div");
    f.el.className = "bloom";
    const sway = document.createElement("div");
    sway.className = "bloom__sway";
    sway.style.animationDuration = rand(7, 11).toFixed(1) + "s";
    sway.style.animationDelay = -rand(0, 8).toFixed(1) + "s";
    f.sway = sway;
    f.canvas = document.createElement("canvas");
    f.canvas.className = "bloom__ascii";
    f.ctx = f.canvas.getContext("2d");
    sway.append(f.canvas);
    f.el.append(sway);
    $(spec.back ? ".foot__back" : ".foot__front", m.el).append(f.el);
    f.glow = document.createElement("canvas"); // its colour, blurred, behind everything
    f.glow.className = "foot__glow";
    f.glow.width = f.bw; f.glow.height = f.bh;
    f.glow.getContext("2d").putImageData(f.crop, 0, 0);
    $(".foot__glows", m.el).append(f.glow);
    m.fls.push(f);
  }
  m.ready = true;
  sizeMeadow();
  if (reduce) { m.t0 = -Infinity; m.done = true; m.fls.forEach(f => { f.g = 1; drawFlower(f, 1); f.el.style.scale = 1; f.glow.style.opacity = 0.36; }); drawMeadowStems(performance.now()); return; }
  new IntersectionObserver(([e]) => {
    m.visible = e.isIntersecting;
    if (e.isIntersecting && m.t0 === Infinity) {
      const now = performance.now() + 250;
      m.t0 = now;
      // they come up from the middle outward
      m.fls.forEach(f => { f.t0 = now + Math.abs(f.spec.x - 0.5) * 1400 + (f.spec.back ? 0 : 500) + rand(0, 200); f.stemDur = 700 + f.len * 1.6; });
    }
  }, { threshold: 0.2 }).observe(m.el);
}
function sizeMeadow() {
  const m = meadow;
  if (!m.ready) return;
  const W = m.el.clientWidth, H = m.el.clientHeight;
  for (const k of ["back", "front"]) { m.cv[k].width = Math.round(W * dpr); m.cv[k].height = Math.round(H * dpr); }
  const unit = Math.min(H, W * (W < 760 ? 0.62 : 0.36)); // blossoms scale with the meadow, but never crowd a narrow screen
  for (const f of m.fls) {
    const s = f.spec, size = s.size * unit;
    f.w = size * Math.sqrt(f.aspect); f.h = size / Math.sqrt(f.aspect);
    f.cx = s.x * W; f.cy = s.y * H;
    const tx = f.cx, ty = f.cy + f.h * 0.28, ax = f.cx - s.bend * f.w * 0.5, ay = H + 6;
    const len = Math.max(10, ay - ty);
    f.len = len;
    f.geo = { ax, ay, tx, ty, mx: (ax + tx) / 2 + s.bend * len * 0.22, my: (ay + ty) / 2, dx: 0, dy: -1, len };
    const left = f.cx - f.w / 2, top = f.cy - f.h / 2;
    Object.assign(f.el.style, { left: left.toFixed(1) + "px", top: top.toFixed(1) + "px", width: f.w.toFixed(1) + "px", height: f.h.toFixed(1) + "px" });
    f.el.style.transformOrigin = f.sway.style.transformOrigin = `${(tx - left).toFixed(1)}px ${(ty - top).toFixed(1)}px`;
    f.el.style.rotate = (s.bend * 14).toFixed(1) + "deg";
    const gw = f.w * 1.7, gh = f.h * 1.7;
    Object.assign(f.glow.style, { left: (f.cx - gw / 2).toFixed(1) + "px", top: (f.cy - gh / 2).toFixed(1) + "px", width: gw.toFixed(1) + "px", height: gh.toFixed(1) + "px" });
    buildGrid(f, clamp(Math.round(f.w / CELL), 22, 90));
    f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
    if (f.g > 0) drawFlower(f, f.g);
    if (f.stemDur) f.stemDur = 700 + len * 1.6;
  }
  // a strip of grass along the ground
  m.grass = [];
  const tufts = ",.;:'`\"^", blades = "|/\\";
  for (let x = 4; x < W; x += 5.2) {
    m.grass.push({ x, y: H - 6, ch: tufts[Math.floor(Math.random() * tufts.length)], a: rand(0.35, 0.75) });
    if (Math.random() < 0.35) m.grass.push({ x: x + rand(-2, 2), y: H - 15, ch: blades[Math.floor(Math.random() * 3)], a: rand(0.3, 0.6) });
    if (Math.random() < 0.08) m.grass.push({ x: x + rand(-2, 2), y: H - 24, ch: blades[Math.floor(Math.random() * 3)], a: rand(0.25, 0.5) });
  }
  drawMeadowStems(performance.now());
}
function drawMeadowStems(now) {
  const m = meadow;
  for (const k of ["back", "front"]) {
    const cx = m.cx[k];
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, m.el.clientWidth, m.el.clientHeight);
    cx.font = '400 8px "DM Mono", monospace';
    cx.textAlign = "center"; cx.textBaseline = "middle";
    cx.fillStyle = inkNow();
    if (k === "front") {
      const p = reduce ? 1 : clamp((now - m.t0) / 1400);
      for (const g of m.grass) if (g.x / m.el.clientWidth < p * 1.2) { cx.globalAlpha = g.a; cx.fillText(g.ch, g.x, g.y); }
    }
    cx.globalAlpha = k === "back" ? 0.5 : 0.7;
    for (const f of m.fls) {
      if (!!f.spec.back !== (k === "back")) continue;
      const p = reduce ? 1 : clamp((now - f.t0) / f.stemDur);
      if (!(p > 0)) continue;
      const pts = stemPoints(f, f.ox || 0, f.oy || 0);
      const n = Math.floor((1 - Math.pow(1 - p, 2)) * pts.length);
      for (let i = 0; i < n; i++) cx.fillText(pts[i].ch, pts[i].x, pts[i].y);
    }
  }
}
function tickMeadow(now) {
  const m = meadow;
  if (!m.ready || !m.visible) return;
  const r = m.el.getBoundingClientRect();
  let redraw = !m.done;
  let growing = false;
  for (const f of m.fls) {
    if (f.g < 1 && now > f.t0) {
      growing = true;
      const p = clamp((now - f.t0 - f.stemDur * 0.75) / 2200);
      if (p > 0) {
        const g = 1 - Math.pow(1 - p, 3);
        f.g = p >= 1 ? 1 : g;
        drawFlower(f, f.g);
        f.el.style.scale = (0.12 + 0.88 * g).toFixed(3);
        f.glow.style.opacity = (0.36 * g * g).toFixed(3);
      }
    } else if (f.g < 1) growing = true;
    // the cursor brushes them aside, as in the hero
    if (f.g > 0.5 && fine && spring(f, r.left + f.cx, r.top + f.cy, Math.max(f.w, f.h) * 0.7, brushV.x, brushV.y, brushV.s)) {
      f.el.style.translate = `${f.ox.toFixed(1)}px ${f.oy.toFixed(1)}px`;
      redraw = true;
    }
  }
  if (!growing && !m.done) { m.done = now - m.t0 > 1600; redraw = true; }
  if (redraw) drawMeadowStems(now);
}

/* ---------- About: a flower that grows as you read ----------
   Scroll progress through the paragraph drives it: the stem climbs first, then the bloom opens. */
const PLANT_STEM = [0, 1, 0, 2, 0, 1, 3, 0, 4, 0, 5, 1, 0, 2, 0, 3, 1, 0, 0, 2, 0, 1].map(i => ["   |   ", "   |   ", "  \\|   ", "   |/  ", "   )   ", "   (   "][i]);
let plant, scrubP = 0;
async function initPlant() {
  const host = $("[data-plant]");
  if (!host || !host.clientWidth) return; // hidden on small screens
  let photo;
  try { photo = await getPhoto("spider-lily"); } catch { return; }
  const f = (plant = { ...photo, ink: inkNow(), invert: dark, done: false, g: -1, stemRows: -1 });
  f.el = document.createElement("div");
  f.el.className = "plant__bloom";
  const sway = document.createElement("div");
  sway.className = "bloom__sway";
  f.glow = document.createElement("canvas");
  f.glow.className = "bloom__glow";
  f.glow.width = f.bw; f.glow.height = f.bh;
  f.glow.getContext("2d").putImageData(f.crop, 0, 0);
  f.canvas = document.createElement("canvas");
  f.canvas.className = "bloom__ascii";
  f.ctx = f.canvas.getContext("2d");
  sway.append(f.glow, f.canvas);
  f.el.append(sway);
  f.stemEl = document.createElement("pre");
  f.stemEl.className = "plant__stem";
  host.append(f.el, f.stemEl);
  f.w = Math.min(host.clientWidth, 340); f.h = f.w / f.aspect;
  f.el.style.width = f.w.toFixed(1) + "px"; f.el.style.height = f.h.toFixed(1) + "px";
  buildGrid(f, clamp(Math.round(f.w / 3.2), 22, 116)); // fine enough to hold the thin stamens
  f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
}
function tickPlant() {
  const f = plant;
  if (!f) return;
  const p = reduce ? 1 : scrubP;
  const n = Math.round(clamp(p / 0.5) * PLANT_STEM.length);
  if (n !== f.stemRows) { f.stemRows = n; f.stemEl.textContent = PLANT_STEM.slice(PLANT_STEM.length - n).join("\n"); }
  const g = clamp((p - 0.28) / 0.62);
  if (Math.abs(g - f.g) < 0.004) return;
  f.g = g; f.done = g >= 1;
  drawFlower(f, g >= 1 ? 1 : g);
  f.el.style.scale = (0.3 + 0.7 * g).toFixed(3);
  f.glow.style.opacity = (glowNow() * g * g).toFixed(3);
}

/* ---------- Posters develop from ASCII ----------
   A poster is first typed out as characters in its own colours, top to bottom,
   then the characters dissolve into the real image. */
// The ASCII "developing" layer. Each cell averages a small block of the thumbnail
// (not one pixel), and the glyph follows how far the cell is from the background,
// over the whole ramp, so fine edges and soft gradients both read.
function posterAscii(svgText, cols = 92, src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onerror = () => resolve(null);
    img.onload = () => {
      const W = 300, H = 400, cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const cx = cv.getContext("2d", { willReadFrequently: true });
      cx.drawImage(img, 0, 0, W, H);
      const d = cx.getImageData(0, 0, W, H).data, bg = [d[0], d[1], d[2]];
      const cw = W / cols, ch = cw / 0.6, rows = Math.floor(H / ch), cells = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        let R = 0, G = 0, B = 0, n = 0;
        for (let y = Math.floor(r * ch); y < Math.min(H, Math.floor((r + 1) * ch)); y++)
          for (let x = Math.floor(c * cw); x < Math.min(W, Math.floor((c + 1) * cw)); x++) { const i = (y * W + x) * 4; R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
        R /= n; G /= n; B /= n;
        const dist = Math.hypot(R - bg[0], G - bg[1], B - bg[2]) / 255;
        if (dist < 0.06) continue;
        cells.push({ c, r, ch: RAMP[Math.round(clamp(0.12 + dist * 1.1) * (RAMP.length - 1))], color: `rgb(${R | 0},${G | 0},${B | 0})`, t: (r / rows) * 0.72 + Math.random() * 0.28 });
      }
      resolve({ cols, rows, cells, bg: `rgb(${bg})` });
    };
    img.src = src || "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
  });
}
const posterData = projects.map(p => posterAscii(p.poster, 92, p.thumb));
const develops = [];
function develop(host, i, delay = 0) {
  if (reduce) return;
  let d = host._dev;
  if (!d) {
    const cv = document.createElement("canvas");
    cv.className = "develop";
    d = host._dev = { cv, ctx: cv.getContext("2d") };
    develops.push(d);
  }
  if (!d.cv.isConnected) host.append(d.cv);
  d.cv.classList.remove("is-out");
  d.data = null; d.active = true; d.t0 = performance.now() + delay;
  posterData[i].then(data => (data ? (d.data = data) : (d.active = false)));
}
function tickDevelop(now) {
  for (const d of develops) {
    if (!d.active || !d.data) continue;
    const w = d.cv.clientWidth, h = d.cv.clientHeight;
    if (!w) continue;
    if (d.cv.width !== Math.round(w * dpr)) { d.cv.width = Math.round(w * dpr); d.cv.height = Math.round(h * dpr); }
    const p = clamp((now - d.t0) / 700), cx = d.ctx, cw = w / d.data.cols, ch = h / d.data.rows;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.fillStyle = d.data.bg;
    cx.fillRect(0, 0, w, h);
    cx.font = `500 ${(cw / 0.6).toFixed(2)}px "DM Mono", monospace`;
    cx.textBaseline = "top";
    for (const cell of d.data.cells) {
      if (cell.t > p * 1.05) continue;
      cx.fillStyle = cell.color;
      cx.fillText(cell.ch, cell.c * cw, cell.r * ch);
    }
    if (now - d.t0 > 1000) { d.cv.classList.add("is-out"); d.active = false; }
  }
}

/* ---------- About text decodes from ASCII glyphs as each word lights up ---------- */
const GLYPHS = "/\\|()[]{}<>*+=-~:;.#%&@";
const scrambling = new Map();
let scrFrame = 0;
function lockWords() { // fix each word's width so scrambled glyphs never re-wrap the paragraph
  const fs = parseFloat(getComputedStyle(scrub).fontSize);
  words.forEach(w => (w.style.width = ""));
  const widths = words.map(w => w.getBoundingClientRect().width / fs);
  words.forEach((w, i) => (w.style.width = widths[i].toFixed(4) + "em"));
}
function tickScramble(now) {
  if (!scrambling.size || scrFrame++ % 3) return;
  for (const [w, t0] of scrambling) {
    const text = w.dataset.t, p = clamp((now - t0) / 460);
    if (p <= 0) continue;
    if (p >= 1) { w.textContent = text; scrambling.delete(w); continue; }
    let out = text.slice(0, Math.floor(p * text.length));
    for (let i = out.length; i < text.length; i++) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    w.textContent = out;
  }
}

/* ---------- Work: the bouquet ----------
   Six flowers, one per project, gathered at a knot. On entering view the stems
   rise as one tight bundle, a bow is tied around them, the bundle loosens and
   fans open, and the blossoms open from the middle outward.
   ang: how far each stem leans from vertical, len: stem length, size: blossom size. */
const BQ = [
  { src: "magnolia",    ang: -45, len: 0.42, size: 0.98 },
  { src: "dahlia",      ang: -23, len: 0.57, size: 1.05, p: 1 },
  { src: "waterlily",   ang: 0,   len: 0.64, size: 1.14, p: 0 }, // p: the project this flower holds
  { src: "violet-lily", ang: 23,  len: 0.5,  size: 1.0, p: 2 },
  { src: "lotus",       ang: 45,  len: 0.55, size: 0.92 },
];
// thin filler stems topped with a scatter of small characters, like baby's breath
const BQ_SPRIGS = [{ ang: -34, len: 0.6 }, { ang: -11, len: 0.38 }, { ang: 12, len: 0.72 }, { ang: 34, len: 0.4 }].map(s => ({
  ...s, dots: Array.from({ length: 10 }, () => ({ x: rand(-17, 17), y: rand(-20, 10), ch: "*.o'*"[Math.floor(Math.random() * 5)] })),
}));
const BOW = [" .--.   .--. ", "(    \\ /    )", " '--. X .--' ", "    /   \\    ", "   /     \\   "].join("\n");
const bqSpec = i => BQ.find(s => s.p === i) || BQ[0];
const BQ_ORDER = [2, 1, 3, 0, 4]; // blossoms open from the middle outward
const bq = { el: $("[data-bouquet]"), flowers: [], sprigs: [], t0: Infinity, ready: false, done: false, spread: 0, grow: 0 };
const backOut = t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); // eases past the target and settles

function pathChars(fn, length) {
  const pts = [], n = Math.max(2, Math.round(length / 5.2));
  for (let i = 0; i <= n; i++) {
    const t = i / n, [x, y] = fn(t), [x1, y1] = fn(Math.max(0, t - 0.03)), [x2, y2] = fn(Math.min(1, t + 0.03));
    const deg = ((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + 360) % 180;
    pts.push({ x, y, ch: deg < 22.5 || deg > 157.5 ? "-" : deg < 67.5 ? "\\" : deg < 112.5 ? "|" : "/" });
  }
  return pts;
}
// spread: 0 = stems bundled straight up, 1 = fanned open. grow: 0..1 stem length.
function layoutBouquet(spread, grow) {
  const { W, H } = bq, T = { x: W * 0.5, y: H * 0.8 }; // T is the knot
  const stemOf = (ang, lenRel, ox = 0, oy = 0) => {
    const fan = clamp(W / 560, 0.6, 1.12); // a narrower fan on narrow screens so nothing runs off the edge, a little wider on big ones
    const th = (ang * spread * fan * Math.PI) / 180, len = lenRel * H * grow, tail = H * 0.11 * grow;
    const tip = { x: T.x + Math.sin(th) * len + ox, y: T.y - Math.cos(th) * len + oy };
    const c = { x: T.x + (tip.x - T.x) * 0.12, y: T.y - len * 0.55 }; // stems arrive at the knot nearly upright
    const foot = { x: T.x - Math.sin(th) * H * 0.055, y: T.y + tail };   // and cross over below it
    const pts = len < 6 ? [] : [
      ...pathChars(t => { const q = 1 - t; return [q * q * tip.x + 2 * q * t * c.x + t * t * T.x, q * q * tip.y + 2 * q * t * c.y + t * t * T.y]; }, len),
      ...pathChars(t => [lerp(T.x, foot.x, t), lerp(T.y, foot.y, t)], tail),
    ];
    return { th, tip, pts };
  };
  for (const f of bq.flowers) {
    const s = stemOf(f.spec.ang, f.spec.len, f.ox || 0, f.oy || 0), side = f.spec.ang < 0 ? -1 : 1;
    f.pts = s.pts; f.cx = s.tip.x; f.cy = s.tip.y - f.h * 0.12;
    f.el.style.translate = `${(s.tip.x - f.w / 2).toFixed(1)}px ${(s.tip.y - f.h * 0.62).toFixed(1)}px`;
    f.el.style.rotate = (((s.th * 180) / Math.PI) * 0.55 + (f.ox || 0) * 0.25).toFixed(2) + "deg";
    f.num.style.translate = `${(s.tip.x + side * f.w * 0.46 - (side < 0 ? 14 : 0)).toFixed(1)}px ${(s.tip.y - f.h * 0.8).toFixed(1)}px`;
  }
  bq.sprigs = BQ_SPRIGS.map(sp => ({ ...stemOf(sp.ang, sp.len), dots: sp.dots }));
  bq.bow.style.translate = `${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`;
  bq.spread = spread; bq.grow = grow;
  drawBqStems();
}
function drawBqStems() {
  const cx = bq.ctx;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, bq.W, bq.H);
  cx.font = '400 8px "DM Mono", monospace';
  cx.textAlign = "center"; cx.textBaseline = "middle";
  cx.fillStyle = inkNow();
  for (const sp of bq.sprigs) {
    cx.globalAlpha = 0.34;
    for (const p of sp.pts) cx.fillText(p.ch, p.x, p.y);
    cx.globalAlpha = 0.8 * clamp((bq.spread - 0.5) * 2);
    if (cx.globalAlpha > 0.02) for (const d of sp.dots) cx.fillText(d.ch, sp.tip.x + d.x, sp.tip.y + d.y);
  }
  for (const f of bq.flowers) { // the active project's stem stands out
    cx.globalAlpha = active < 0 || !bq.done ? 0.62 : f.spec.p === active ? 0.95 : 0.3;
    for (const p of f.pts) cx.fillText(p.ch, p.x, p.y);
  }
}
function markBouquet() {
  if (!bq.ready) return;
  bq.el.classList.toggle("has-active", active >= 0);
  bq.flowers.forEach(f => { f.el.classList.toggle("is-active", f.spec.p === active); f.num.classList.toggle("is-active", f.spec.p === active); });
  drawBqStems();
}
function sizeBouquet() {
  if (!bq.stems) return;
  // the drawing area's height comes from CSS (--bq-h), so text can sit below it on small screens
  bq.W = bq.el.clientWidth; bq.H = parseFloat(getComputedStyle(bq.el).getPropertyValue("--bq-h")) || bq.el.clientHeight;
  bq.stems.style.height = bq.H + "px";
  bq.stems.width = Math.round(bq.W * dpr); bq.stems.height = Math.round(bq.H * dpr);
  const S = clamp(Math.min(bq.W, bq.H * 1.25) * 0.2, 78, 184);
  for (const f of bq.flowers) {
    const size = S * f.spec.size;
    f.w = size * Math.sqrt(f.aspect); f.h = size / Math.sqrt(f.aspect);
    f.el.style.width = f.w.toFixed(1) + "px"; f.el.style.height = f.h.toFixed(1) + "px";
    buildGrid(f, clamp(Math.round(f.w / 3.4), 22, 84));
    f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
    if (f.done) drawFlower(f, 1);
  }
}
async function initBouquet() {
  if (!bq.el) return;
  const photos = {};
  try { await Promise.all(BQ.map(async s => (photos[s.src] = await getPhoto(s.src)))); } catch { return; }
  bq.stems = document.createElement("canvas");
  bq.stems.className = "bq__stems";
  bq.ctx = bq.stems.getContext("2d");
  bq.bow = document.createElement("pre");
  bq.bow.className = "bq__bow";
  bq.el.prepend(bq.stems);
  BQ.forEach((spec, i) => {
    const f = { ...photos[spec.src], spec, i, ink: inkNow(), invert: dark, done: false };
    f.el = document.createElement("div");
    f.el.className = "bq__flower";
    const p = spec.p, holds = p !== undefined;
    if (holds) f.el.dataset.cursor = "view";
    else f.el.classList.add("bq__flower--empty");
    const lift = document.createElement("div");
    lift.className = "bq__lift";
    const sway = document.createElement("div");
    sway.className = "bloom__sway";
    sway.style.animationDuration = rand(7, 11).toFixed(1) + "s";
    sway.style.animationDelay = -rand(0, 8).toFixed(1) + "s";
    f.glow = document.createElement("canvas");
    f.glow.className = "bloom__glow";
    f.glow.width = f.bw; f.glow.height = f.bh;
    f.glow.getContext("2d").putImageData(f.crop, 0, 0);
    f.canvas = document.createElement("canvas");
    f.canvas.className = "bloom__ascii";
    f.ctx = f.canvas.getContext("2d");
    sway.append(f.glow, f.canvas);
    lift.append(sway);
    f.el.append(lift);
    f.num = document.createElement("span");
    f.num.className = "bq__num mono";
    f.num.textContent = holds ? pad(p + 1) + (wide() ? (projects[p].real ? " — Client" : " — Concept") : "") : "";
    if (holds && fine) f.el.addEventListener("mouseenter", () => setActive(p));
    // with a mouse, hovering previews and a click opens. On touch the first tap previews
    // (a tap also fires a hover, which used to count as the preview and open at once);
    // a second tap on the same flower opens it.
    if (holds) f.el.addEventListener("click", () => {
      if (fine || !wide() || bq.armed === p) { bq.armed = -1; openCase(p, rowEls[p].querySelector("button")); }
      else { bq.armed = p; setActive(p); }
    });
    bq.el.append(f.el, f.num);
    bq.flowers.push(f);
  });
  bq.el.append(bq.bow);
  if (!fine) { const hint = $(".bq__note .stage__hint"); if (hint) hint.textContent = wide() ? "Three flowers hold a project. Tap one to preview, tap again to open." : "Three flowers hold a project. Tap one, or pick from the list."; }
  // leaving the bouquet puts it back together: nothing selected, nothing dimmed
  if (fine) bq.el.addEventListener("mouseleave", () => { active = -1; rowEls.forEach(r => r.classList.remove("is-active")); markBouquet(); });
  sizeBouquet();
  bq.ready = true;
  if (reduce) {
    bq.flowers.forEach(f => { f.done = true; drawFlower(f, 1); f.glow.style.opacity = glowNow(); f.el.style.scale = 1; });
    bq.bow.textContent = BOW;
    bq.done = true;
    bq.el.classList.add("is-open");
    layoutBouquet(1, 1);
    markBouquet();
    return;
  }
  layoutBouquet(0, 0);
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { bq.t0 = performance.now() + 150; io.disconnect(); }
  }, { threshold: 0.3 }).observe(bq.el);
}
function tickBouquet(now) {
  if (!bq.ready) return;
  if (!bq.done) {
    if (now < bq.t0) return;
    const t = (now - bq.t0) / 1000;
    const grow = 1 - Math.pow(1 - clamp(t / 0.9), 3);           // 1. the bundle rises
    const shown = Math.round(clamp((t - 0.55) / 0.7) * BOW.length); // 2. the bow is tied, character by character
    if (shown !== bq.bowShown) { bq.bowShown = shown; bq.bow.textContent = BOW.slice(0, shown); }
    const spread = backOut(clamp((t - 0.95) / 1.6));             // 3. it loosens and fans open
    let all = true;
    for (const f of bq.flowers) {                                // 4. blossoms open from the middle outward
      const p = clamp((t - 1.1 - BQ_ORDER.indexOf(f.i) * 0.17) / 2.0), g = 1 - Math.pow(1 - p, 3);
      if (p > 0 && !f.done) {
        drawFlower(f, p >= 1 ? 1 : g);
        f.el.style.scale = (0.15 + 0.85 * g).toFixed(3);
        f.glow.style.opacity = (glowNow() * g * g).toFixed(3);
        if (p >= 1) f.done = true;
      }
      if (!f.done) all = false;
    }
    layoutBouquet(spread, grow);
    if (all && t > 2.6) { bq.done = true; bq.el.classList.add("is-open"); layoutBouquet(1, 1); markBouquet(); } // 5. number tags appear
    return;
  }
  if (reduce) return;
  const r = bq.el.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  let moved = false;
  for (const f of bq.flowers) {
    if (spring(f, r.left + f.cx - (f.ox || 0), r.top + f.cy - (f.oy || 0), Math.max(f.w, f.h) * 0.6, brushV.x, brushV.y, brushV.s)) moved = true;
  }
  if (moved) layoutBouquet(1, 1);
}

/* ---------- Bees ----------
   A few bees work the bouquet once it has opened. They fly from blossom to
   blossom (the blossom nods when one lands), drift toward the flower you are
   pointing at, and keep clear of the cursor itself. */
const BEE = {
  r: [[" \\/ ", "(|||>"], [" -- ", "(|||>"]],
  l: [[" \\/ ", "<|||)"], [" -- ", "<|||)"]],
};
const bees = [];
function pickBeeTarget(b, mustBeFlower) {
  if (!mustBeFlower && Math.random() < 0.25) { // sometimes just wander
    b.flower = null;
    b.target = { x: rand(0.12, 0.88) * bq.W, y: rand(0.04, 0.55) * bq.H };
  } else {
    const free = bq.flowers.filter(f => f !== b.prev && !bees.some(o => o !== b && o.flower === f));
    const fav = active >= 0 && Math.random() < 0.6 ? bq.flowers[active] : null; // curious about the selected flower
    b.flower = fav && fav !== b.prev ? fav : free[Math.floor(Math.random() * free.length)] || bq.flowers[0];
    b.off = { x: rand(-0.22, 0.22), y: rand(-0.25, 0.05) };
  }
  b.state = "fly";
}
function initBees() {
  const n = innerWidth < 760 ? 2 : 3;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("pre");
    el.className = "bee";
    el.setAttribute("aria-hidden", "true");
    bq.el.append(el);
    const b = { el, x: i % 2 ? bq.W + 40 : -40, y: rand(0, bq.H * 0.4), vx: 0, vy: 0, phase: rand(0, 6), face: i % 2 ? "l" : "r", frame: "", prev: null, wait: performance.now() + i * 900 };
    bees.push(b);
    pickBeeTarget(b, true);
  }
}
function tickBees(now) {
  if (reduce || !bq.done) return;
  if (!bees.length) initBees();
  const r = bq.el.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const mx = mouse.x - r.left, my = mouse.y - r.top, shy = fine && mouse.moved;
  for (const b of bees) {
    if (now < b.wait) continue;
    const f = b.flower;
    const tx = f ? f.cx + b.off.x * f.w : b.target.x, ty = f ? f.cy + b.off.y * f.h : b.target.y;
    let tilt = 0;
    if (b.state === "land") {
      b.x = tx; b.y = ty + Math.sin(now / 300 + b.phase) * 0.6;
      if (now > b.until || (shy && Math.hypot(mx - b.x, my - b.y) < 34)) { b.prev = f; pickBeeTarget(b); b.vy = -1.6; }
    } else {
      const dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy) || 1, sp = Math.min(2.4, 0.4 + d * 0.05);
      b.vx = lerp(b.vx, (dx / d) * sp, 0.05); b.vy = lerp(b.vy, (dy / d) * sp, 0.05);
      if (shy) {
        const cd = Math.hypot(b.x - mx, b.y - my) || 1;
        if (cd < 70) { b.vx += ((b.x - mx) / cd) * 0.5; b.vy += ((b.y - my) / cd) * 0.5; }
      }
      b.x += b.vx; b.y += b.vy + Math.sin(now / 90 + b.phase) * 0.45; // a little bob in flight
      b.face = b.vx >= 0 ? "r" : "l";
      tilt = clamp(b.vy * 7, -20, 20) * (b.face === "r" ? 1 : -1);
      if (d < 7) {
        if (f) {
          b.state = "land"; b.until = now + rand(1600, 4200);
          if (f.ox === undefined) f.ox = f.oy = f.vx = f.vy = 0;
          f.vy += 1.1; f.vx += b.vx * 0.5; f.live = true; // the blossom dips under the bee
        } else pickBeeTarget(b, true);
      }
    }
    const flap = b.state === "land" ? (Math.floor(now / 400 + b.phase) % 5 === 0 ? 0 : 1) : Math.floor(now / 55) % 2;
    if (b.face + flap !== b.frame) { b.frame = b.face + flap; b.el.textContent = BEE[b.face][flap].join("\n"); }
    b.el.style.transform = `translate3d(${(b.x - 13).toFixed(1)}px, ${(b.y - 9).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
  }
}

/* ---------- Project view: the picked flower ----------
   Opening a project "picks" its flower from the bouquet: the same species grows
   large beside the project, stem first, then the bloom. */
const FLOWER_NAMES = { magnolia: "Magnolia", dahlia: "Dahlia", "violet-lily": "Blue water lily", waterlily: "Water lily", chrysanthemum: "Chrysanthemum", lotus: "Lotus" };
const cf = { f: null, t0: Infinity, done: true, rows: -1 };
function showCaseFlower(i, delay) {
  getPhoto(bqSpec(i).src).then(photo => {
    if (!cf.el) {
      cf.el = document.createElement("div");
      cf.el.className = "case__bloom";
      const sway = document.createElement("div");
      sway.className = "bloom__sway";
      cf.glow = document.createElement("canvas");
      cf.glow.className = "bloom__glow";
      cf.canvas = document.createElement("canvas");
      cf.canvas.className = "bloom__ascii";
      cf.ctx = cf.canvas.getContext("2d");
      sway.append(cf.glow, cf.canvas);
      cf.el.append(sway);
      cf.stem = document.createElement("pre");
      cf.stem.className = "case__stem";
      cs.specimen.append(cf.el, cf.stem);
    }
    const f = (cf.f = { ...photo, ink: "#f1f1ee", invert: true, canvas: cf.canvas, ctx: cf.ctx });
    const box = cs.specimen.getBoundingClientRect();
    let size = Math.min(box.height * 0.54, 380);
    if (size * Math.sqrt(f.aspect) > box.width * 0.9) size = (box.width * 0.9) / Math.sqrt(f.aspect);
    f.w = size * Math.sqrt(f.aspect); f.h = size / Math.sqrt(f.aspect);
    cf.el.style.width = f.w.toFixed(1) + "px"; cf.el.style.height = f.h.toFixed(1) + "px";
    cf.canvas.width = Math.round(f.w * dpr); cf.canvas.height = Math.round(f.h * dpr);
    cf.glow.width = f.bw; cf.glow.height = f.bh;
    cf.glow.getContext("2d").putImageData(f.crop, 0, 0);
    buildGrid(f, clamp(Math.round(f.w / 4.2), 22, 116));
    cf.stemRows = Math.max(4, Math.min(PLANT_STEM.length, Math.floor((box.height - f.h) / 10)));
    if (reduce) {
      drawFlower(f, 1); cf.el.style.scale = 1; cf.glow.style.opacity = 0.5;
      cf.stem.textContent = PLANT_STEM.slice(0, cf.stemRows).join("\n"); cf.done = true;
      return;
    }
    cf.el.style.scale = 0.2; cf.glow.style.opacity = 0; cf.stem.textContent = ""; cf.rows = -1;
    cf.t0 = performance.now() + delay; cf.done = false;
  }).catch(() => {});
}
function tickCaseFlower(now) {
  if (cf.done || !cf.f || now < cf.t0) return;
  const t = (now - cf.t0) / 1000, f = cf.f;
  const n = Math.round(clamp(t / 0.7) * cf.stemRows); // the stem climbs first
  if (n !== cf.rows) { cf.rows = n; cf.stem.textContent = PLANT_STEM.slice(0, cf.stemRows).slice(cf.stemRows - n).join("\n"); }
  const p = clamp((t - 0.4) / 2.3), g = 1 - Math.pow(1 - p, 3);
  if (p > 0) {
    drawFlower(f, p >= 1 ? 1 : g);
    cf.el.style.scale = (0.2 + 0.8 * g).toFixed(3);
    cf.glow.style.opacity = (0.5 * g * g).toFixed(3);
  }
  if (p >= 1) cf.done = true;
}

/* ---------- About: a field of red spider lilies ----------
   A ground plane tilted in real 3D carries rows of red spider lilies standing
   upright on their stalks, swaying, with the far rows fading into the distance.
   A few white lilies stand among the red. Those are the ones
   that carry the facts: point at one and it says its line.
   FIELD_SAYS: one line per white flower. */
// short: the whisper beside the flower on hover. full: the line that takes over the centre when you click it.
const FIELD_SAYS = [
  { short: "two years in", full: "Two years into my design journey, and still having fun." },
  { short: "worked at Boutik Studio", full: "I worked at Boutik Studio." },
  { short: "studied multimedia design", full: "I studied multimedia design, so I like a bit of everything." },
  { short: "Portugal, working from anywhere", full: "I’m in Portugal, but I can work with you wherever you are." },
];
const FIELD_TILT = 64;
const field = { el: $("[data-field]"), fls: [], ready: false, visible: false, open: false, rx: 0, rz: 0, frame: 0, hover: null, pinned: null };
// one flower drawn once, then copied to every canvas in the field
function masterFlower(photo, size, ink) {
  const f = { ...photo, ink, invert: true };
  f.w = size * Math.sqrt(f.aspect); f.h = size / Math.sqrt(f.aspect);
  f.canvas = document.createElement("canvas");
  f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
  f.ctx = f.canvas.getContext("2d");
  buildGrid(f, clamp(Math.round(f.w / 3.1), 22, 110));
  drawFlower(f, 1);
  return f;
}
// hovering a white flower shows its short line beside it; clicking pins it and brings its full line
// into focus in the centre, with the main statement falling out of focus behind it
function sayFlower(fl) { field.hover = fl; showSaying(); }
function pinFlower(fl) {
  field.pinned = field.pinned === fl ? null : fl;
  if (field.pinned) field.focusText.textContent = field.pinned.say.full;
  field.el.classList.toggle("is-said", !!field.pinned);
  showSaying();
}
function showSaying() {
  const cur = field.hover || field.pinned;
  field.el.classList.toggle("has-focus", !!cur);
  field.fls.forEach(f => f.el.classList.toggle("is-on", f === cur || f === field.pinned));
}
function sizeField() {
  if (!field.plane) return;
  const W = (field.W = field.plane.offsetWidth), H = (field.H = field.plane.offsetHeight);
  for (const f of field.fls) { f.x = f.u * W; f.y = f.v * H; f.h = f.el.offsetHeight; }
  // the ground: a scatter of small marks that thins toward the edges, so the plane reads as a surface
  const cv = field.ground, cx = cv.getContext("2d");
  cv.width = W; cv.height = H;
  cx.font = '500 13px "DM Mono", monospace';
  cx.fillStyle = "#f1f1ee";
  for (let i = 0; i < 1300; i++) {
    const x = Math.random() * W, y = Math.random() * H, ex = (x - W / 2) / (W / 2), ey = (y - H / 2) / (H / 2), e = ex * ex + ey * ey;
    if (e > 1) continue;
    cx.globalAlpha = (1 - e) * 0.34;
    cx.fillText(",.'`\"".charAt(Math.floor(Math.random() * 5)), x, y);
  }
}
async function initField() {
  if (!field.el) return;
  let red, white;
  try { [red, white] = await Promise.all([getPhoto("spider-lily"), getPhoto("white-lily")]); } catch { return; }
  field.plane = $(".field__plane", field.el);
  field.ground = $(".field__ground", field.el);
  field.text = $(".field__text", field.el);
  field.focusText = $(".field__focus", field.el);
  const small = innerWidth < 760, S = small ? 112 : 178;
  const mr = masterFlower(red, S, "#ff9c8a"), mw = masterFlower(white, S * 0.92, "#f6f6f1");
  // rows from far to near; [row, column] of the white flowers
  const rows = small ? [4, 5, 5, 5] : [8, 9, 10, 10, 9];
  const says = small ? [[1, 0], [2, 4], [3, 1], [3, 3]] : [[2, 1], [2, 8], [4, 2], [4, 6]]; // out at the sides and the front, clear of the text
  let sayI = 0;
  rows.forEach((n, r) => {
    for (let c = 0; c < n; c++) {
      const depth = r / (rows.length - 1);
      const v = 0.18 + depth * 0.64 + rand(-0.04, 0.04);
      const u = ((c + 0.5 + rand(-0.3, 0.3)) / n) * (small ? 0.66 : 0.86) + (small ? 0.17 : 0.07); // kept further from the edges on phones
      const telling = says.some(([a, b]) => a === r && b === c), m = telling ? mw : mr;
      const el = document.createElement(telling ? "button" : "div");
      el.className = "fl" + (telling ? " fl--say" : "") + (u < 0.5 ? " fl--l" : " fl--r");
      const stemRows = Math.round(telling ? rand(4, 7) : rand(9, 16));
      el.innerHTML = '<span class="fl__glow"></span><canvas class="fl__head"></canvas><pre class="fl__stem">' + Array(stemRows).fill("|").join("\n") + "</pre>";
      const cv = el.querySelector("canvas");
      cv.width = m.canvas.width; cv.height = m.canvas.height;
      cv.style.width = m.w.toFixed(1) + "px"; cv.style.height = m.h.toFixed(1) + "px";
      cv.getContext("2d").drawImage(m.canvas, 0, 0);
      el.style.setProperty("--d", (r * 0.2 + rand(0, 0.3)).toFixed(2) + "s"); // far rows come up first
      el.style.setProperty("--fade", (0.38 + 0.62 * depth).toFixed(2));        // and stay fainter
      const fl = { el, u, v, telling, w: m.w, phase: rand(0, 6), ga: 0, gv: 0, sx: -9999, sy: -9999, behind: false };
      if (telling) {
        fl.say = FIELD_SAYS[sayI++];
        const say = document.createElement("span");
        say.className = "fl__say";
        say.textContent = fl.say.short;
        el.append(say);
        el.setAttribute("aria-label", fl.say.full);
        el.dataset.cursor = "link";
        el.addEventListener("mouseenter", () => sayFlower(fl));
        el.addEventListener("mouseleave", () => sayFlower(null));
        el.addEventListener("focus", () => sayFlower(fl));
        el.addEventListener("blur", () => sayFlower(null));
        el.addEventListener("click", e => { e.stopPropagation(); pinFlower(fl); });
      } else el.setAttribute("aria-hidden", "true");
      field.plane.append(el);
      field.fls.push(fl);
    }
  });
  sizeField();
  field.el.addEventListener("click", () => field.pinned && pinFlower(field.pinned)); // click anywhere else to return
  addEventListener("keydown", e => { if (e.key === "Escape" && field.pinned) pinFlower(field.pinned); });
  field.ready = true;
  new IntersectionObserver(([e]) => {
    field.visible = e.isIntersecting;
    if (e.isIntersecting && !field.el.classList.contains("is-open")) {
      field.el.classList.add("is-open");
      setTimeout(() => (field.open = true), reduce ? 0 : 2600);
    }
  }, { threshold: 0.15 }).observe(field.el);
}
function tickField(now) {
  if (!field.ready || !field.visible) return;
  const t = now / 1000, r = field.el.getBoundingClientRect(), live = !reduce;
  const lean = live && fine && mouse.moved;
  const mxn = clamp((mouse.x - r.left) / r.width) - 0.5, myn = clamp((mouse.y - r.top) / r.height) - 0.5;
  field.rx = lerp(field.rx, lean ? -myn * 5 : 0, 0.04); field.rz = lerp(field.rz, lean ? -mxn * 5 : 0, 0.04);
  field.plane.style.setProperty("--rx", field.rx.toFixed(2) + "deg");
  field.plane.style.setProperty("--rz", field.rz.toFixed(2) + "deg");
  const measure = field.frame++ % 30 === 0; // where each flower is on screen, refreshed twice a second
const gust = lean && brushV.s > 0.4;
const tr = measure ? (field.text.firstElementChild || field.text).getBoundingClientRect() : null;
for (const f of field.fls) {
  if (measure) {
    const b = f.el.getBoundingClientRect();
    f.sx = b.left + b.width / 2; f.sy = b.top + b.height * 0.25;
    // red flowers that stand behind the words drop out of focus, so the text reads without a backing
    const behind = !f.telling && f.sx > tr.left - 40 && f.sx < tr.right + 40 && f.sy > tr.top - 60 && f.sy < tr.bottom + 50;
    if (behind !== f.behind) { f.behind = behind; f.el.classList.toggle("is-behind", behind); }
  }
    if (gust) { // the cursor passing is a gust of wind
      const dx = Math.abs(mouse.x - f.sx), dy = Math.abs(mouse.y - f.sy);
      if (dx < 150 && dy < 190) f.gv += clamp(brushV.x, -14, 14) * 0.014 * (1 - dx / 150);
    }
    f.gv = (f.gv - 0.011 * f.ga) * 0.95;
    f.ga = clamp(f.ga + f.gv, -9, 9);
    const sway = live ? Math.sin(t * 0.9 + f.phase) * 2.6 + Math.sin(t * 0.37 + f.phase * 2) * 1.6 + f.ga : 0;
    f.el.style.transform = `translate3d(${(f.x - f.w / 2).toFixed(1)}px, ${(f.y - f.h).toFixed(1)}px, 0) rotateX(${-FIELD_TILT}deg) rotateZ(${sway.toFixed(2)}deg)`;
  }
}

/* ---------- About: red spider lily and lily of the valley ----------
   The spider lily grows beside the statement as you read (see the plant above).
   Once it is open it sheds petals that drift across the section and swirl away
   from the cursor. The lily of the valley stands by the fact sheet and its
   bells swing when you run down the list. */
function valleyStem(cx, g) { // the arching stem the bells hang from, drawn over the photo's bells
  if (g < 0.25) return;
  const f = this, p0 = [f.w * 0.1, f.h * 0.05], c = [f.w * 0.66, -f.h * 0.04], p1 = [f.w * 0.9, f.h];
  cx.font = '400 8px "DM Mono", monospace';
  cx.globalAlpha = 0.5 * clamp((g - 0.25) * 2);
  for (const p of pathChars(t => { const q = 1 - t; return [q * q * p0[0] + 2 * q * t * c[0] + t * t * p1[0], q * q * p0[1] + 2 * q * t * c[1] + t * t * p1[1]]; }, f.h * 1.1)) cx.fillText(p.ch, p.x, p.y);
}
$$(".facts > div").forEach(row => row.addEventListener("mouseenter", () => {
  const f = colBlooms.find(b => b.extra);
  if (!f || !f.done) return;
  if (f.ox === undefined) f.ox = f.oy = f.vx = f.vy = 0;
  f.vx += 1.5; f.live = true; // the bells swing
}));
const petals = { el: $(".statement"), list: [], next: 0, W: 0, H: 0 };
function initPetals() {
  if (reduce || !petals.el) return;
  petals.cv = document.createElement("canvas");
  petals.cv.className = "petals";
  petals.cv.setAttribute("aria-hidden", "true");
  petals.ctx = petals.cv.getContext("2d");
  petals.el.prepend(petals.cv);
}
function tickPetals(now) {
  if (!petals.cv || !field.open) return;
  const r = petals.el.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  if (Math.abs(petals.W - r.width) > 1 || Math.abs(petals.H - r.height) > 1) {
    petals.W = r.width; petals.H = r.height;
    petals.cv.width = Math.round(r.width); petals.cv.height = Math.round(r.height);
  }
  if (now > petals.next && petals.list.length < 26) { // a petal lets go of one of the red flowers
    const reds = field.fls.filter(f => !f.telling && f.sx > -999), src = reds[Math.floor(Math.random() * reds.length)];
    if (src) petals.list.push({ x: src.sx - r.left + rand(-24, 24), y: src.sy - r.top + rand(-16, 16), vx: rand(0.15, 0.6), vy: rand(0.25, 0.6), ph: rand(0, 6), ch: "',`~)("[Math.floor(rand(0, 6))], born: now, life: rand(9000, 15000) });
    petals.next = now + rand(600, 1500);
  }
  const cx = petals.ctx, mx = mouse.x - r.left, my = mouse.y - r.top, shy = fine && mouse.moved;
  cx.clearRect(0, 0, petals.W, petals.H);
  if (!petals.list.length) return;
  cx.font = '500 13px "DM Mono", monospace';
  cx.fillStyle = "#ea5442";
  petals.list = petals.list.filter(p => {
    const age = now - p.born;
    if (age > p.life || p.y > petals.H + 20 || p.x > petals.W + 20) return false;
    if (shy) { const d = Math.hypot(p.x - mx, p.y - my) || 1; if (d < 90) { p.vx += ((p.x - mx) / d) * 0.08; p.vy += ((p.y - my) / d) * 0.08; } }
    p.vx = lerp(p.vx, 0.35, 0.01); p.vy = lerp(p.vy, 0.45, 0.01); // a light breeze carries them across and down
    p.x += p.vx + Math.sin(now / 900 + p.ph) * 0.5; p.y += p.vy + Math.cos(now / 1300 + p.ph) * 0.15;
    cx.globalAlpha = Math.min(1, age / 800) * Math.min(1, (p.life - age) / 2000) * 0.85;
    cx.fillText(p.ch, p.x, p.y);
    return true;
  });
}

/* ---------- Practice: the pond ----------
   A tilted plane in real 3D (CSS perspective) is the water surface. The water is
   ASCII drawn on that plane, so it recedes with distance. Three water flowers
   float on it; pointing at one lifts it toward you and brings it into focus with
   its text, while the others fall out of focus. Ripples spread from the flowers
   and from wherever the cursor touches the water.
   u / v: where each flower floats (across / into the distance). */
const POND = [
  { src: "waterlily",   u: 0.29, v: 0.58 },
  { src: "lotus",       u: 0.54, v: 0.3 },
  { src: "violet-lily", u: 0.74, v: 0.55 },
];
const pond = { el: $("[data-pond]"), lilies: [], ripples: [], focus: -1, ready: false, visible: false, rx: 0, rz: 0, frame: 0, drawn: false, lastRip: { x: -999, y: -999 } };
function addRipple(x, y, amp) {
  pond.ripples.push({ x, y, amp, t0: performance.now() / 1000 });
  if (pond.ripples.length > 16) pond.ripples.shift();
}
function focusLily(i) {
  if (i === pond.focus) return;
  pond.focus = i;
  pond.el.classList.toggle("has-focus", i >= 0);
  pond.lilies.forEach(f => f.el.classList.toggle("is-focus", f.i === i));
  pond.cards.forEach((c, j) => c.classList.toggle("is-on", j === i));
  if (i >= 0) addRipple(pond.lilies[i].wx, pond.lilies[i].wy, 1.3); // it stirs the water as it lifts
}
function sizePond() {
  if (!pond.plane) return;
  pond.W = pond.plane.offsetWidth; pond.H = pond.plane.offsetHeight;
  pond.water.width = pond.W; pond.water.height = pond.H;
  const S = clamp(pond.W * 0.135, 96, 200);
  for (const f of pond.lilies) {
    f.w = S * Math.sqrt(f.aspect); f.h = S / Math.sqrt(f.aspect);
    f.el.style.width = f.w.toFixed(1) + "px"; f.el.style.height = f.h.toFixed(1) + "px";
    buildGrid(f, clamp(Math.round(f.w / 3.6), 22, 84));
    f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
    if (f.done) drawFlower(f, 1);
  }
  pond.drawn = false;
}
async function initPond() {
  if (!pond.el) return;
  pond.plane = $(".pond__plane", pond.el);
  pond.water = $(".pond__water", pond.el);
  pond.ctx = pond.water.getContext("2d");
  pond.cards = $$("[data-card]", pond.el);
  const els = $$("[data-lily]", pond.el);
  for (let i = 0; i < POND.length; i++) {
    let photo;
    try { photo = await getPhoto(POND[i].src); } catch { return; }
    const f = { ...photo, spec: POND[i], i, el: els[i], ink: "#f1f1ee", invert: true, done: false, t0: Infinity, phase: i * 2.1, nextRipple: 0, wx: 0, wy: 0 };
    f.bloom = document.createElement("span");
    f.bloom.className = "lily__bloom";
    f.glow = document.createElement("canvas");
    f.glow.className = "bloom__glow";
    f.glow.width = f.bw; f.glow.height = f.bh;
    f.glow.getContext("2d").putImageData(f.crop, 0, 0);
    f.canvas = document.createElement("canvas");
    f.canvas.className = "bloom__ascii";
    f.ctx = f.canvas.getContext("2d");
    f.bloom.append(f.glow, f.canvas);
    f.el.firstElementChild.append(f.bloom);
    f.el.addEventListener("mouseenter", () => fine && focusLily(i));
    f.el.addEventListener("mouseleave", () => fine && focusLily(-1));
    f.el.addEventListener("focus", () => (fine || f.el.matches(":focus-visible")) && focusLily(i)); // a tap also focuses, and the click below would undo it
    f.el.addEventListener("blur", () => focusLily(-1));
    f.el.addEventListener("click", () => { if (!fine) focusLily(pond.focus === i ? -1 : i); }); // tap to focus on touch screens
    pond.lilies.push(f);
  }
  sizePond();
  // the cursor disturbs the water. offsetX/Y on a 3D-transformed element are already in its own flat coordinates.
  pond.water.addEventListener("pointermove", e => {
    if (Math.hypot(e.offsetX - pond.lastRip.x, e.offsetY - pond.lastRip.y) < 70) return;
    pond.lastRip = { x: e.offsetX, y: e.offsetY };
    addRipple(e.offsetX, e.offsetY, 0.75);
  });
  pond.water.addEventListener("click", () => focusLily(-1));
  pond.ready = true;
  new IntersectionObserver(([e]) => {
    pond.visible = e.isIntersecting;
    if (e.isIntersecting && !pond.started) { pond.started = true; pond.lilies.forEach(f => (f.t0 = performance.now() + 250 + f.i * 320)); }
  }, { threshold: 0.12 }).observe(pond.el);
}
function drawWater(t) {
  const { ctx, W, H } = pond, cw = 13, ch = 16;
  ctx.clearRect(0, 0, W, H);
  ctx.font = '500 13px "DM Mono", monospace';
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f1f1ee";
  pond.ripples = pond.ripples.filter(r => t - r.t0 < 5.5);
  const hw = W / 2, hh = H / 2;
  for (let y = 0; y < H; y += ch) {
    for (let x = 0; x < W; x += cw) {
      const ex = (x - hw) / hw, ey = (y - hh) / hh;
      if (ex * ex + ey * ey > 1) continue; // the pond is an ellipse
      let v = 0.2 * Math.sin(x * 0.016 + t * 0.8 + Math.sin(y * 0.008) * 2) * Math.sin(y * 0.02 - t * 0.5); // slow swell
      for (const r of pond.ripples) { // each ripple is a ring that widens and fades
        const age = t - r.t0, k = (Math.hypot(x - r.x, y - r.y) - age * 120) / 32;
        if (k * k < 12) v += r.amp * Math.exp(-k * k * 0.6) * Math.exp(-age * 0.45) * Math.cos(k * 1.9);
      }
      const a = Math.abs(v);
      if (a < 0.11) continue;
      ctx.globalAlpha = Math.min(0.95, 0.24 + a * 0.9);
      ctx.fillText(a < 0.2 ? "." : a < 0.34 ? "-" : a < 0.52 ? "~" : a < 0.75 ? "=" : "*", x, y);
    }
  }
  pond.drawn = true;
}
function tickPond(now) {
  if (!pond.ready || !pond.visible) return;
  const t = now / 1000, r = pond.el.getBoundingClientRect(), live = !reduce;
  // the camera leans a little with the pointer, which is what sells the depth
  const mxn = clamp((mouse.x - r.left) / r.width) - 0.5, myn = clamp((mouse.y - r.top) / r.height) - 0.5, lean = live && fine && mouse.moved;
  pond.rx = lerp(pond.rx, lean ? -myn * 6 : 0, 0.04); pond.rz = lerp(pond.rz, lean ? -mxn * 5 : 0, 0.04);
  pond.plane.style.setProperty("--rx", pond.rx.toFixed(2) + "deg");
  pond.plane.style.setProperty("--rz", pond.rz.toFixed(2) + "deg");
  for (const f of pond.lilies) {
    if (!f.done && now >= f.t0) { // open on arrival
      const p = reduce ? 1 : clamp((now - f.t0) / 2200), g = 1 - Math.pow(1 - p, 3);
      drawFlower(f, p >= 1 ? 1 : g);
      f.bloom.style.scale = (0.3 + 0.7 * g).toFixed(3);
      f.glow.style.opacity = (0.5 * g * g).toFixed(3);
      if (p >= 1) f.done = true;
    }
    // each flower drifts and bobs on the water
    // two slow waves at different speeds, so the path never visibly repeats
    const x = (f.spec.u + (live ? Math.sin(t * 0.17 + f.phase) * 0.045 + Math.sin(t * 0.07 + f.phase * 2) * 0.02 : 0)) * pond.W;
    const y = (f.spec.v + (live ? Math.cos(t * 0.13 + f.phase) * 0.032 + Math.cos(t * 0.05 + f.phase * 3) * 0.014 : 0)) * pond.H;
    f.wx = x; f.wy = y;
    const bob = live ? Math.sin(t * 0.9 + f.phase) * 8 : 0, turn = live ? Math.sin(t * 0.33 + f.phase) * 7 : 0;
    const rock = live ? Math.sin(t * 0.7 + f.phase * 1.7) * 5 : 0, roll = live ? Math.cos(t * 0.55 + f.phase) * 4 : 0; // rocking on the swell
    f.el.style.transform = `translate3d(${(x - f.w / 2).toFixed(1)}px, ${(y - f.h * 0.85).toFixed(1)}px, ${bob.toFixed(1)}px) rotateZ(${turn.toFixed(2)}deg) rotateX(${rock.toFixed(2)}deg) rotateY(${roll.toFixed(2)}deg)`;
    if (live && f.done && t > f.nextRipple) { addRipple(x, y, 1.1); f.nextRipple = t + 2.2 + rand(0, 1.2); }
  }
  if (pond.focus >= 0) { // the text sits beside the lifted flower
    const card = pond.cards[pond.focus], lr = pond.lilies[pond.focus].el.firstElementChild.getBoundingClientRect();
    const cw = card.offsetWidth, chh = card.offsetHeight;
    let x, y;
    if (innerWidth < 760) { x = (r.width - cw) / 2; y = r.height - chh - 18; }
    else {
      x = lr.left + lr.width / 2 < r.left + r.width / 2 ? lr.right - r.left + 34 : lr.left - r.left - cw - 34;
      y = clamp(lr.top - r.top + lr.height * 0.05, 12, r.height - chh - 12);
      x = clamp(x, 12, r.width - cw - 12);
    }
    card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }
  if (reduce ? !pond.drawn : pond.frame++ % 2 === 0) drawWater(t); // water at half the frame rate
}

/* ---------- Practice: one flower per discipline ----------
   Same photo-to-ASCII flowers as the hero. Each opens when its column scrolls into view. */
const colBlooms = [];
async function initColBlooms() {
  for (const host of $$("[data-bloom]")) {
    let photo;
    try { photo = await getPhoto(host.dataset.bloom); } catch { continue; }
    const f = { ...photo, ink: inkNow(), invert: dark, done: false, t0: Infinity };
    if (host.dataset.bloom === "valley") f.extra = valleyStem;
    f.el = document.createElement("div");
    f.el.className = "col__flower";
    const sway = document.createElement("div");
    sway.className = "bloom__sway";
    f.glow = document.createElement("canvas");
    f.glow.className = "bloom__glow";
    f.glow.width = f.bw; f.glow.height = f.bh;
    f.glow.getContext("2d").putImageData(f.crop, 0, 0);
    f.canvas = document.createElement("canvas");
    f.canvas.className = "bloom__ascii";
    f.ctx = f.canvas.getContext("2d");
    sway.append(f.glow, f.canvas);
    f.el.append(sway);
    host.append(f.el);
    f.h = Math.min(host.clientHeight || 150, host.clientWidth / f.aspect); f.w = f.h * f.aspect;
    f.el.style.width = f.w.toFixed(1) + "px"; f.el.style.height = f.h.toFixed(1) + "px";
    buildGrid(f, clamp(Math.round(f.w / 3.2), 22, 84));
    f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
    const n = colBlooms.push(f);
    if (reduce) { f.done = true; drawFlower(f, 1); f.glow.style.opacity = glowNow(); f.el.style.scale = 1; continue; }
    new IntersectionObserver(([e], io) => {
      if (e.isIntersecting) { f.t0 = performance.now() + 150 + n * 280; io.disconnect(); }
    }, { threshold: 0.6 }).observe(host);
  }
}
function tickColBlooms(now) {
  for (const f of colBlooms) {
    if (f.done || now < f.t0) continue;
    const p = clamp((now - f.t0) / 2400), g = 1 - Math.pow(1 - p, 3);
    drawFlower(f, p >= 1 ? 1 : g);
    f.el.style.scale = (0.4 + 0.6 * g).toFixed(3);
    f.glow.style.opacity = (glowNow() * g * g).toFixed(3);
    if (p >= 1) f.done = true;
  }
}

/* ---------- Between sections ----------
   A single stem grows down through the gap as you scroll, ending in a bud, so one
   section leads into the next. Each section also fades up as it arrives and
   fades back as it leaves, instead of being cut off by the edge of the screen. */
const seams = $$(".seam").map(el => {
  const rows = Math.max(8, Math.floor(el.clientHeight / 10) - 2);
  const lines = Array.from({ length: rows }, (_, i) => PLANT_STEM[(i * 3) % PLANT_STEM.length]);
  return { el, pre: el.firstElementChild, lines, shown: -1 };
});
const fadeSections = $$(".statement, .work, .practice").map(el => ({ el, o: -1 }));
function tickSeams() {
  for (const s of seams) {
    const r = s.el.getBoundingClientRect();
    if (r.bottom < -40 || r.top > innerHeight + 40) continue;
    const p = reduce ? 1 : clamp((innerHeight * 0.92 - r.top) / (r.height + innerHeight * 0.22));
    const n = Math.round(p * s.lines.length);
    if (n === s.shown) continue;
    s.shown = n;
    s.pre.textContent = n ? s.lines.slice(0, n).join("\n") + "\n" + (n < s.lines.length ? "   '   " : "  (*)  ") : "";
  }
  if (reduce) return;
  if (root.classList.contains("park")) return;
  for (const f of fadeSections) {
    const r = f.el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    const arrive = smooth(innerHeight * 0.98 - r.top, 0, innerHeight * 0.45), leave = smooth(r.bottom, innerHeight * 0.04, innerHeight * 0.42);
    const o = Math.min(arrive, leave);
    if (Math.abs(o - f.o) < 0.004) continue;
    f.o = o;
    f.el.style.opacity = o.toFixed(3);
  }
}

/* ---------- The park ----------
   No scrolling: the whole site is one park at night, a painted image (made with Nano Banana 3)
   redrawn as living ASCII in WebGL. Every 5x7 cell becomes a small stroke that follows the grain of
   the picture, in the picture's own colour, and the grass, lilies and water keep moving. The idea
   comes from living-ascii (yusen-dev, MIT); this is a small rewrite for one canvas.
   Hover a spot to hear what it is, click it to open that part of the site over the park. */
const park = { ready: false, spots: [], hover: null, open: null, fx: 0.5, fxT: 0.5, drag: null, mx: -1e4, my: -1e4 };
const PARK_IMG = window.PARK_DATA || "assets/park/park.jpg";
// spots, as boxes in the picture (0..1 across, 0..1 down)
const PARK_SPOTS = [
  { id: "work", room: ".work", label: "(02) Work", say: "Someone left a bouquet on the bench", box: [0.12, 0.49, 0.43, 0.92] },
  { id: "practice", room: ".practice", label: "(03) Practice", say: "The lotus pond: what I make", box: [0.67, 0.41, 1.0, 0.71] },
  { id: "about", room: ".statement", label: "(01) About", say: "The red lilies: who I am", box: [0.0, 0.21, 0.58, 0.5] },
  { id: "contact", room: ".contact", label: "(04) Contact", say: "Say hi", box: [0.36, 0.38, 0.48, 0.64] },
];
const PARK_SIGN = [0.386, 0.424, 0.455, 0.5]; // the board on the signpost
/* ---------- The road home ----------
   The stone walkway is the way back to the regular portfolio. Point at it and a warm
   light flows along the stones into the distance; click it and you follow it out. */
const ROAD = [[0.47, 1.0], [0.515, 0.837], [0.559, 0.706], [0.544, 0.588], [0.515, 0.51], [0.559, 0.431], [0.618, 0.379], [0.632, 0.333]]; // near -> far, picture space
const ROAD_W = [0.1, 0.075, 0.05, 0.036, 0.026, 0.018, 0.012, 0.008];  // half the road's width at each point
const ROAD_BOX = [0.455, 0.62, 0.66, 1.0];                              // the part you can click
const road = { on: false, t0: 0, leaving: false, k: 0 };
function roadAt(s) { // s: 0 (near) .. 1 (far), by length along the road
  const seg = []; let tot = 0;
  for (let i = 1; i < ROAD.length; i++) { const l = Math.hypot((ROAD[i][0] - ROAD[i - 1][0]) * 16, ROAD[i][1] - ROAD[i - 1][1]); seg.push(l); tot += l; }
  let d = s * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = Math.min(1, d / seg[i]), a = ROAD[i], b = ROAD[i + 1];
      return { u: a[0] + (b[0] - a[0]) * k, v: a[1] + (b[1] - a[1]) * k, w: ROAD_W[i] + (ROAD_W[i + 1] - ROAD_W[i]) * k, du: b[0] - a[0], dv: b[1] - a[1] };
    }
    d -= seg[i];
  }
}
/* ---------- A wish in the pond (easter egg) ----------
   A coin glints on the bank. Toss it in: it plinks, the water rings, and a wish
   floats on the surface for a moment. */
const COIN_AT = [0.75, 0.695], COIN_TO = [0.86, 0.56];
const WISHES = ["may your next client pay on time", "may every font load on the first try", "may the website you need find you",
  "may your inbox be kind today", "may your coffee stay warm", "may every launch go smoothly"];
const wish = { state: "rest", t0: 0, n: Math.floor(Math.random() * WISHES.length) };
function markSecret(id) { // shares the counter with the regular portfolio
  try { const a = JSON.parse(localStorage.getItem("akira-secrets")) || []; if (!a.includes(id)) { a.push(id); localStorage.setItem("akira-secrets", JSON.stringify(a)); } } catch {}
}
// a worn brass coin with a little flower stamped on it, lying flat in the grass (seen at an angle)
function paintCoin() {
  const W = 26, H = 17, k = Math.min(3, devicePixelRatio || 1), c = document.createElement("canvas");
  c.width = W * k; c.height = H * k; c.style.width = W + "px"; c.style.height = H + "px";
  const x = c.getContext("2d"); x.scale(k, k);
  const cx = W / 2, cy = H / 2 - 1, rx = 11.5, ry = 6.2;
  // the edge (its thickness shows below the face)
  x.fillStyle = "#5a4218"; x.beginPath(); x.ellipse(cx, cy + 1.6, rx, ry, 0, 0, 7); x.fill();
  // the face
  let g = x.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
  g.addColorStop(0, "#f1d48a"); g.addColorStop(0.45, "#b88a3a"); g.addColorStop(1, "#6e5122");
  x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill();
  // the raised rim
  x.strokeStyle = "rgba(255, 236, 180, 0.55)"; x.lineWidth = 0.8; x.beginPath(); x.ellipse(cx, cy, rx - 1.4, ry - 0.9, 0, Math.PI * 0.95, Math.PI * 1.85); x.stroke();
  x.strokeStyle = "rgba(60, 40, 10, 0.55)"; x.beginPath(); x.ellipse(cx, cy, rx - 1.4, ry - 0.9, 0, Math.PI * -0.1, Math.PI * 0.85); x.stroke();
  // the stamped flower: five petals, lit on top, shadowed below
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 - Math.PI / 2, px = cx + Math.cos(a) * 3.4, py = cy + Math.sin(a) * 1.8;
    x.fillStyle = "rgba(70, 48, 14, 0.55)"; x.beginPath(); x.ellipse(px + 0.3, py + 0.35, 1.7, 1.0, a, 0, 7); x.fill();
    x.fillStyle = "rgba(255, 232, 170, 0.6)"; x.beginPath(); x.ellipse(px - 0.15, py - 0.2, 1.5, 0.85, a, 0, 7); x.fill();
  }
  x.fillStyle = "#6b4c1c"; x.beginPath(); x.ellipse(cx, cy, 1.1, 0.7, 0, 0, 7); x.fill();
  // wear and tarnish
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * 7, r = Math.sqrt(Math.random());
    x.fillStyle = Math.random() < 0.5 ? "rgba(40, 60, 30, 0.18)" : "rgba(255, 240, 200, 0.12)";
    x.fillRect(cx + Math.cos(a) * r * (rx - 1), cy + Math.sin(a) * r * (ry - 0.6), 0.7, 0.7);
  }
  // evening light catching the far edge
  g = x.createRadialGradient(cx + 6, cy - 4, 0, cx + 6, cy - 4, 6);
  g.addColorStop(0, "rgba(255, 250, 225, 0.85)"); g.addColorStop(1, "rgba(255, 250, 225, 0)");
  x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill();
  return c;
}
function initWish() {
  const b = document.createElement("button");
  b.className = "park__coin"; b.dataset.cursor = "link";
  b.append(paintCoin());
  b.setAttribute("aria-label", "A coin on the bank. Toss it in the pond");
  b.addEventListener("click", e => {
    e.stopPropagation();
    if (wish.state !== "rest" || park.open) return;
    sfxInit(); wish.state = "toss"; wish.t0 = performance.now();
  });
  const w = document.createElement("p");
  w.className = "park__wish mono"; w.setAttribute("aria-live", "polite");
  wish.btn = b; wish.text = w; park.layer.append(b, w);
}
function tickWish(now, toX, toY) {
  if (!wish.btn) return;
  const t = now - wish.t0, hidden = park.open || park.focus;
  let u = COIN_AT[0], v = COIN_AT[1];
  if (wish.state === "toss") {
    const k = Math.min(1, t / 750);
    u = COIN_AT[0] + (COIN_TO[0] - COIN_AT[0]) * k; v = COIN_AT[1] + (COIN_TO[1] - COIN_AT[1]) * k - 0.12 * 4 * k * (1 - k);
    if (k >= 1) {
      wish.state = "wish"; wish.t0 = now;
      (park.rips = park.rips || []).push([COIN_TO[0], COIN_TO[1], park.t], [COIN_TO[0] + 0.015, COIN_TO[1] + 0.008, park.t + 0.3]);
      play("drop", false);
      wish.text.textContent = "✧ " + WISHES[wish.n++ % WISHES.length];
      wish.text.classList.add("is-on");
      markSecret("wish");
    }
  } else if (wish.state === "wish" && t > 5200) { wish.text.classList.remove("is-on"); wish.state = "gone"; wish.t0 = now; }
  else if (wish.state === "gone" && t > 9000) wish.state = "rest";   // another coin turns up
  const show = !hidden && (wish.state === "rest" || wish.state === "toss");
  wish.btn.style.opacity = show ? (wish.state === "toss" ? 1 : "") : 0;
  wish.btn.style.pointerEvents = show && wish.state === "rest" ? "auto" : "none";
  const cx = Math.min(innerWidth - 34, Math.max(34, toX(u)));   // on a narrow phone the bank can be off to the side: keep the coin on screen
  wish.btn.style.transform = `translate(${cx.toFixed(1)}px, ${toY(v).toFixed(1)}px) translate(-50%, -50%) scaleY(${wish.state === "toss" ? Math.cos(t / 60).toFixed(2) : 1})`;
  const ww = wish.text.offsetWidth / 2 + 16, wx = Math.min(innerWidth - ww, Math.max(ww, toX(COIN_TO[0])));   // kept on screen
  wish.text.style.transform = `translate(${wx.toFixed(1)}px, ${toY(COIN_TO[1] - 0.06).toFixed(1)}px) translate(-50%, -50%)`;
  if (hidden) wish.text.classList.remove("is-on");
}
function initRoad() {
  const b = document.createElement("button");
  b.className = "park__road"; b.dataset.cursor = "link";
  b.setAttribute("aria-label", "Follow the road back to the portfolio");
  b.addEventListener("mouseenter", () => { road.on = true; road.t0 = performance.now(); });
  b.addEventListener("mouseleave", () => { road.on = false; });
  b.addEventListener("focus", () => { road.on = true; road.t0 = performance.now(); });
  b.addEventListener("blur", () => { road.on = false; });
  b.addEventListener("click", () => {
    if (road.leaving) return;
    road.leaving = true; road.on = true; road.t0 = performance.now();
    document.documentElement.classList.add("park-leaving");
    setTimeout(() => (location.href = "./"), reduce ? 0 : 1300);
  });
  road.btn = b; park.layer.append(b);
  // on a phone there's no pointing, so the footsteps show themselves once, a while after you arrive
  if (!fine && !reduce) setTimeout(() => { if (!park.open) { road.on = true; road.t0 = performance.now(); setTimeout(() => (road.on = false), 4200); } }, 9000);
}
function tickRoad(now, toX, toY) {
  if (!road.btn) return;
  const b = ROAD_BOX, st = road.btn.style, x = toX(b[0]), y = toY(b[1]);
  st.left = x.toFixed(1) + "px"; st.top = y.toFixed(1) + "px";
  st.width = (toX(b[2]) - x).toFixed(1) + "px"; st.height = (toY(b[3]) - y).toFixed(1) + "px";
road.k += ((road.on && !park.open && !park.focus ? 1 : 0) - road.k) * 0.08;
const gl = park.gl; if (!gl) return;
gl.uniform1f(park.u.uRoadOn, road.k);
gl.uniform1f(park.u.uRoadSpeed, road.leaving ? 9 : 3.2);
gl.uniform2fv(park.u.uRoadP, ROAD.flat());
gl.uniform1fv(park.u.uRoadW, ROAD_W);
}
const PARK_VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const PARK_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uImg, uMap, uCarve, uPetal;
uniform float uPetalOn; uniform vec4 uPetalRect;
uniform vec2 uRes;       // canvas, device px
uniform vec4 uView;      // visible part of the picture: u0, v0, width, height
uniform float uT, uP, uLod;
uniform vec3 uMouse;     // device px, strength
uniform vec4 uHover; uniform float uHoverOn, uDim;
uniform float uGust, uCarveOn, uHoverId; uniform vec3 uRips[6]; uniform vec4 uHide;
uniform float uRoadOn, uRoadSpeed; uniform vec2 uRoadP[8]; uniform float uRoadW[8];
out vec4 o;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
const int RAMP[8] = int[8](0x000040, 0x040040, 0x04E400, 0x0A4A00, 0x069960, 0x5F5F50, 0x69BB86, 0xF99F9F);
float glyphBit(int g, vec2 q){ int b = int(q.y) * 4 + (3 - int(q.x)); return float((RAMP[g] >> (23 - b)) & 1); }
float bayerUnused(vec2 p){ p = mod(p, 4.); float x = p.x, y = p.y;
  float b = mod(x, 2.) * 2. + mod(y, 2.) * 1. ; b = mod(b + 2. * mod(y,2.) * (1. - mod(x,2.)) , 4.);
  float a = floor(x / 2.) * 2. + floor(y / 2.); return (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) * 0.35 + (b * 4. + a) / 16. * 0.65); }
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 sub = floor(fc / uP), cell = floor(sub / vec2(5., 7.)), ls = sub - cell * vec2(5., 7.);
  vec2 cc = (cell + 0.5) * vec2(5., 7.) * uP;
  vec2 uv = uView.xy + cc / uRes * uView.zw;
  // while the sign board is turned, the scene behind it shows through
  vec2 hb0 = step(uHide.xy, uv) * step(uv, uHide.zw);
  if (hb0.x * hb0.y > 0.5) uv.y -= (uHide.w - uHide.y) * 1.08;
  vec4 m = texture(uMap, uv);
  float sway = m.b, water = m.a;
  vec2 d = m.rg * 2. - 1.;
  float coh = clamp(length(d) * 1.6, 0., 1.);
  float phi = 0.5 * atan(d.y, d.x);
  float t = uT;
  // wind: a slow wave across the field, broken up by noise and the odd gust
  float n = vn(uv * vec2(14., 8.) + vec2(t * 0.45, t * 0.1));
  float wave = sin(6.2832 * (2.6 * uv.x + 0.7 * uv.y) - t * 1.5 + 2.2 * n);
  float gust = smoothstep(0.35, 0.95, vn(vec2(uv.x * 2.2 - t * 0.16, t * 0.07)));
  float bend = (0.55 * wave + 0.45 * (n - 0.5)) * (0.55 + 0.9 * gust);
  // the cursor pushes the grass aside
  vec2 dm = cc - uMouse.xy; float pr = 90. * uP;
  bend += uMouse.z * (dm.x / pr) * exp(-dot(dm, dm) / (pr * pr)) * 2.4;
  // a gust: a wave front running across the lily field
  vec3 bc = textureLod(uImg, uv, uLod + 2.5).rgb;
  float lily = smoothstep(0.035, 0.14, bc.r - max(bc.g, bc.b)) * step(0.15, uv.y) * (1. - step(0.62, uv.y));
  float gt = uT - uGust, gAmt = 0.;
  if (gt > 0. && gt < 3.6) {
    float front = -0.12 + gt * 0.34;
    gAmt = exp(-pow((uv.x - front) / 0.13, 2.)) * smoothstep(0., 0.5, gt) * (1. - smoothstep(2.8, 3.6, gt)) * lily;
    bend += gAmt * (0.85 + 0.25 * sin(uv.y * 70. + gt * 4.));
  }
  bend *= sway;
  vec2 suv = uv + vec2(bend * 0.0045 * uView.z, -abs(bend) * 0.0015 * uView.w);
  suv.x += water * 0.0022 * sin(uv.y * 520. + t * 1.7 + 4. * n) * uView.z;
  // rings spreading over the pond
  float ring = 0.;
  for (int i = 0; i < 6; i++) {
    float rt = uT - uRips[i].z;
    if (rt > 0. && rt < 3.) {
      vec2 dd = (uv - uRips[i].xy) * vec2(1.78, 4.2);
      float r = length(dd);
      ring += sin(r * 80. - rt * 8.) * smoothstep(rt * 0.14 + 0.02, rt * 0.14 - 0.04, r) * exp(-r * 6.) * (1. - smoothstep(1.8, 3., rt));
    }
  }
  ring *= water;
  suv += vec2(0.006, 0.0035) * ring * uView.zw;
  vec3 col = textureLod(uImg, suv, uLod).rgb;
  // petals from the bouquet, painted into the picture before it turns into characters
  if (uPetalOn > 0.5) {
    vec2 pq = (uv - uPetalRect.xy) / (uPetalRect.zw - uPetalRect.xy);
    if (pq.x > 0. && pq.x < 1. && pq.y > 0. && pq.y < 1.) {
      vec4 pc = texture(uPetal, pq);
      if (pc.a > 0.02) { col = mix(col, pc.rgb / pc.a * 0.8, clamp(pc.a * 1.25, 0., 1.)); sway *= 1. - pc.a; }
    }
  }
  col = pow(max(col - 0.012, 0.) * 1.5, vec3(0.9));
  col = max(mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.55), 0.);   // richer colour, like the picture
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  float v = smoothstep(0.0, 0.7, lum);
  // the glyph: a stroke along the grain, or a dither for flat areas
  float lit = 0.;
  if (ls.x < 3.5 && ls.y > 0.5) {
    vec2 p = ls - vec2(1.5, 3.5);
    float ang = phi + bend * 0.9;
    ang = mix(ang, 0., water * 0.85);              // water reads as flat ripples
    float sky0 = 1. - smoothstep(0.2, 0.27, uv.y);
    float c2 = max(coh * (1. - sky0), water);
    if (c2 > 0.22 && v > 0.05) {
      float L = v < 0.14 ? 0.9 : v < 0.38 ? 1.7 : 2.6;
      float th = v < 0.62 ? 0.5 : 0.85;
      vec2 dir = vec2(cos(ang), sin(ang));
      lit = step(abs(dot(p, dir)), L) * step(abs(dot(p, vec2(-dir.y, dir.x))), th);
    } else {
      int g = int(clamp(floor(pow(v, 1.15) * 8.5), 0., 7.));
      lit = v < 0.04 ? 0. : glyphBit(g, vec2(ls.x, ls.y - 1.));
    }
  }
  vec3 ink = col * (1.9 + 0.6 * (1. - v));
  vec3 c = mix(col * 0.1, ink, lit);
c *= 1. + 0.16 * gAmt * sway + 1.1 * abs(ring);
// the road home: pointing at it sends a warm light flowing along the stones, off into the distance
if (uRoadOn > 0.001) {
  vec2 P = vec2(uv.x * 1.78, uv.y);
  float best = 1e9, sAt = 0., wAt = 0., acc = 0.;
  for (int i = 0; i < 7; i++) {
    vec2 A = vec2(uRoadP[i].x * 1.78, uRoadP[i].y), B = vec2(uRoadP[i + 1].x * 1.78, uRoadP[i + 1].y), ab = B - A;
    float L = length(ab), h = clamp(dot(P - A, ab) / (L * L), 0., 1.), dd = length(P - A - ab * h);
    if (dd < best) { best = dd; sAt = acc + h * L; wAt = mix(uRoadW[i], uRoadW[i + 1], h) * 1.78; }
    acc += L;
  }
  float inside = 1. - smoothstep(wAt * 0.7, wAt * 1.05, best);
  float flow = pow(0.5 + 0.5 * sin(sAt * 22. - uT * uRoadSpeed), 2.);
  float fade = smoothstep(0., 0.05, sAt);   // eases in from the bottom of the screen
  float g = inside * fade * uRoadOn * (0.18 + 0.82 * flow);
  c = mix(c, vec3(1.0, 0.72, 0.42) * (0.3 + 1.15 * lit), g * 0.8);   // warm bands running up the path
}
  // stars breathe
  float sky = 1. - smoothstep(0.18, 0.26, uv.y);
  c *= 1. + sky * 0.5 * (vn(cell * 0.9 + t * 0.6) - 0.5);
  // the spot you point at lights up, the rest steps back a little
  // pointing at a spot: a soft light on just that thing
  if (uHoverOn > 0.001) {
    float hl = 0.;
    if (uHoverId < 1.5) {        // the bouquet on the seat
      vec2 e = (uv - vec2(0.31, 0.648)) / vec2(0.062, 0.042);
      hl = exp(-dot(e, e) * 1.4) * 0.55;
    } else if (uHoverId < 2.5) { // the pond
      hl = water * 0.28;
    } else if (uHoverId < 3.5) { // the red lilies bloom a little
      hl = lily * 0.32;
      c += textureLod(uImg, uv, uLod + 3.5).rgb * vec3(1.0, 0.35, 0.3) * lily * 0.35 * uHoverOn;
    } else {                     // the signpost
      vec2 e = (uv - vec2(0.421, 0.5)) / vec2(0.045, 0.1);
      hl = exp(-dot(e, e) * 1.6) * 0.45;
    }
    c *= 1. + hl * uHoverOn;
  }
  // words carved into the wood: dark cuts with a lit lower lip, at full resolution
  vec2 puv = uView.xy + fc / uRes * uView.zw;
  float cut = texture(uCarve, puv).r * uCarveOn;
  float lip = texture(uCarve, puv - vec2(0., 0.0016)).r * uCarveOn;
  c *= 1. - 0.85 * cut;
  c += max(lip - cut, 0.) * vec3(0.55, 0.5, 0.42) * (0.6 + 0.4 * lit);
  // vignette
  vec2 q = fc / uRes - 0.5; c *= 1. - 0.55 * dot(q, q);
  c *= 1. - uDim * 0.3;
  o = vec4(c, 1.);
}`;
// the bench's three back slats and the signpost board, as lines across the picture (0..1)
const PARK_CARVE = [
];
function parkCarve() {
  const W = 3072, H = Math.round(W * (park.ih / park.iw)), c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d"), font = getComputedStyle(root).getPropertyValue("--mono") || "monospace";
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
  for (const k of PARK_CARVE) {
    const ax = k.a[0] * W, ay = k.a[1] * H, bx = k.b[0] * W, by = k.b[1] * H, len = Math.hypot(bx - ax, by - ay);
    let fs = k.h * H * 0.62;
    x.font = `${k.weight} ${fs}px ${font}`;
    const w = x.measureText(k.text).width;
    if (w > len * k.fill) fs *= (len * k.fill) / w;
    x.font = `${k.weight} ${fs}px ${font}`;
    x.save(); x.translate((ax + bx) / 2, (ay + by) / 2); x.rotate(Math.atan2(by - ay, bx - ax));
    x.fillText(k.text, 0, fs * 0.04); x.restore();
  }
  return c;
}
function parkMaps(img) { // per-pixel grain direction, how much it sways, where the water is
  const W = 800, H = Math.round((W * img.height) / img.width);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
  const px = x.getImageData(0, 0, W, H).data, N = W * H;
  const L = new Float32Array(N), sat = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = px[i * 4] / 255, g = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    L[i] = 0.299 * r + 0.587 * g + 0.114 * b; sat[i] = mx > 0.01 ? (mx - mn) / mx : 0;
  }
  const blur = (a, r) => { // two box passes
    const t = new Float32Array(N), out = new Float32Array(N);
    for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const u = xx + k; if (u >= 0 && u < W) { s += a[y * W + u]; n++; } } t[y * W + xx] = s / n; }
    for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) { let s = 0, n = 0; for (let k = -r; k <= r; k++) { const v = y + k; if (v >= 0 && v < H) { s += t[v * W + xx]; n++; } } out[y * W + xx] = s / n; }
    return out;
  };
  const Lb = blur(L, 1);
  let Jxx = new Float32Array(N), Jyy = new Float32Array(N), Jxy = new Float32Array(N);
  for (let y = 1; y < H - 1; y++) for (let xx = 1; xx < W - 1; xx++) {
    const i = y * W + xx, gx = Lb[i + 1] - Lb[i - 1], gy = Lb[i + W] - Lb[i - W];
    Jxx[i] = gx * gx; Jyy[i] = gy * gy; Jxy[i] = gx * gy;
  }
  Jxx = blur(blur(Jxx, 1), 1); Jyy = blur(blur(Jyy, 1), 1); Jxy = blur(blur(Jxy, 1), 1);
  const sway = new Float32Array(N), water = new Float32Array(N);
  const inBox = (u, v, b) => u > b[0] && u < b[2] && v > b[1] && v < b[3];
  for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) {
    const i = y * W + xx, u = xx / W, v = y / H;
    let s = clamp((v - 0.22) / 0.08) * clamp((sat[i] - 0.06) / 0.12);     // grey stones, wood and sky stay put
    if (inBox(u, v, [0.12, 0.5, 0.43, 0.93])) s *= 0.15;                  // the bench
    if (inBox(u, v, [0.38, 0.4, 0.46, 0.62])) s *= 0.1;                   // the signpost
    const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
    const w = inBox(u, v, [0.66, 0.42, 1.0, 0.72]) && b > r + 4 && b >= g - 2 ? 1 : 0;
    sway[i] = s * (1 - w); water[i] = w;
  }
  const sw = blur(sway, 2), wa = blur(water, 2);
  const out = new Uint8Array(N * 4);
  for (let i = 0; i < N; i++) {
    const a = Jxx[i] - Jyy[i], bb = 2 * Jxy[i], tr = Jxx[i] + Jyy[i] + 1e-6;
    const coh = Math.sqrt(a * a + bb * bb) / tr;
    // strokes run across the gradient: turn the doubled angle half a turn
    const c2 = -a / Math.hypot(a, bb || 1e-9), s2 = -bb / Math.hypot(a, bb || 1e-9);
    out[i * 4] = Math.round((c2 * coh * 0.5 + 0.5) * 255);
    out[i * 4 + 1] = Math.round((s2 * coh * 0.5 + 0.5) * 255);
    out[i * 4 + 2] = Math.round(clamp(sw[i]) * 255);
    out[i * 4 + 3] = Math.round(clamp(wa[i]) * 255);
  }
  return { W, H, data: out };
}
async function initPark() {
  root.classList.add("park");
  const cv = document.createElement("canvas"); cv.className = "park__scene"; cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  park.cv = cv;
  // the clickable spots: real buttons, laid over the scene, so they work with a keyboard too
  park.layer = document.createElement("div"); park.layer.className = "park__spots";
  for (const s of PARK_SPOTS) {
    const b = document.createElement("button");
    b.className = "park__spot"; b.dataset.cursor = "link";
    b.setAttribute("aria-label", `${s.label.replace(/^\(\d+\) /, "")}: ${s.say}`);
    b.innerHTML = `<span class="park__tag mono"><span class="park__n">${s.label}</span> ${s.say}</span>`;
    b.addEventListener("mouseenter", () => { park.hover = s.id; hoverMoment(s); });
    b.addEventListener("mouseleave", () => park.hover === s.id && (park.hover = null));
    b.addEventListener("focus", () => (park.hover = s.id));
    b.addEventListener("blur", () => park.hover === s.id && (park.hover = null));
    b.addEventListener("click", e => { if (!park.dragged) visitSpot(s, e); });
    s.btn = b; park.layer.append(b);
  }
  park.sign = document.createElement("span"); park.sign.className = "park__sign mono"; park.sign.setAttribute("aria-hidden", "true"); park.sign.textContent = "say hi →";
  park.layer.append(park.sign);
  park.hint = document.createElement("p"); park.hint.className = "park__hint mono"; park.hint.setAttribute("aria-hidden", "true"); park.hint.textContent = "Drag to look around";
park.layer.append(park.hint);
initRoad();
initWish();
  document.body.append(park.layer);
  // the sign: email and where else to find me, nothing more
  const mail = $(".foot__mail");
  if (mail) {
    mail.classList.remove("roll"); delete mail.dataset.t;
    const so = document.createElement("p"); so.className = "room__socials mono";
    so.innerHTML = `<a href="https://www.instagram.com/u.akira_/" target="_blank" rel="noopener">Instagram ↗</a><a href="https://x.com/akira_uriel_" target="_blank" rel="noopener">X (Twitter) ↗</a>`;
    mail.after(so);
  }
  // the lily field is where I introduce myself
  const ft = $(".field__text");
  if (ft) {
    ft.innerHTML = `
      <h2 class="intro__name">Hi, I’m Akira Uriel.</h2>
      <p class="intro__lead">I’m a designer from Portugal, and I make websites for whatever you need. A startup with a big idea, the café down the street, a studio just getting going. Big or small, you get a site that feels like you.</p>
      <ul class="room__says">
        <li>I’m two years into my design journey.</li>
        <li>I worked at Boutik Studio.</li>
        <li>I studied multimedia design, so I like a bit of everything.</li>
        <li>I’m in Portugal, but I can work with you wherever you are.</li>
      </ul>
      <p class="intro__sign">Let me, help you.</p>`;
    const lab = $(".statement__label"); if (lab) lab.textContent = "(01) Hi";
  }
  // Work: the project in a line or two under the list
  const rl = $("[data-rows]");
  if (rl && projects.length === 1) { const p = projects[0], d = document.createElement("p"); d.className = "room__blurb"; d.innerHTML = p.blurb + soonTag(p); rl.after(d); }
  // each section becomes a room that opens over the park, with its own way out
  for (const s of PARK_SPOTS) {
    const el = $(s.room); if (!el) continue;
    s.el = el; el.classList.add("room"); el.setAttribute("role", "dialog"); el.setAttribute("aria-label", s.label.replace(/^\(\d+\) /, ""));
    const close = document.createElement("button");
    close.className = "room__close mono"; close.innerHTML = "<span>← Back to the park</span>";
    close.addEventListener("click", closeRoom);
    el.prepend(close);
  }
  // the nav and footer links open rooms instead of scrolling
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = { "#work": "work", "#about": "about", "#practice": "practice", "#contact": "contact" }[a.getAttribute("href")];
    if (id) { e.preventDefault(); openRoom(id); } else if (a.getAttribute("href") === "#top") { e.preventDefault(); closeRoom(); }
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && park.open && !$(".case:not([hidden])")) closeRoom(); });
  // look around: the mouse leans the view a little; on a phone you drag it
  addEventListener("pointermove", e => {
    park.mx = e.clientX; park.my = e.clientY;
    if (park.drag) {
      const dx = e.clientX - park.drag.x;
      if (Math.abs(dx) > 6) park.dragged = true;
      park.fxT = park.fx = clamp(park.drag.fx - dx / Math.max(1, park.W * (1 / park.vw - 1)));
    } else if (e.pointerType === "mouse") park.fxT = clamp(0.5 + (e.clientX / innerWidth - 0.5) * 0.9);
  });
  addEventListener("pointerdown", e => { if (park.open || e.pointerType === "mouse" || park.vw > 0.92) return; park.drag = { x: e.clientX, fx: park.fx }; park.dragged = false; root.classList.add("park-looked"); });
  addEventListener("pointerup", () => { park.drag = null; setTimeout(() => (park.dragged = false), 0); });
  addEventListener("pointercancel", () => (park.drag = null));
  document.addEventListener("mouseleave", () => { park.mx = park.my = -1e4; });
  // the picture and the GL scene
  const img = new Image(); img.decoding = "async"; img.src = PARK_IMG;
  await img.decode().catch(() => {});
  park.img = img; park.iw = img.naturalWidth; park.ih = img.naturalHeight;
  park.fx = park.fxT = innerWidth < 760 ? 0.12 : 0.5; // a phone starts at the bench, name in view
  const gl = cv.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) { root.classList.add("park--flat"); cv.replaceWith(Object.assign(img, { className: "park__scene park__scene--flat", alt: "" })); sizePark(); park.ready = true; return; }
  park.gl = gl;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pg = gl.createProgram();
  gl.attachShader(pg, sh(gl.VERTEX_SHADER, PARK_VERT)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, PARK_FRAG)); gl.linkProgram(pg);
  if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pg));
  gl.useProgram(pg); park.pg = pg;
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pg, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = (unit, setup) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); setup(); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  tex(0, () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  });
  const mp = parkMaps(img);
  tex(1, () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, mp.W, mp.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, mp.data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  });
  await document.fonts.ready;
  tex(2, () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, parkCarve());
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  });
  park.u = {};
  for (const n of ["uCarve", "uImg", "uMap", "uRes", "uView", "uT", "uP", "uLod", "uMouse", "uHover", "uHoverOn", "uDim", "uGust", "uRip", "uHide", "uCarveOn", "uHoverId", "uRips", "uPetal", "uPetalOn", "uPetalRect", "uRoadOn", "uRoadSpeed", "uRoadP", "uRoadW"]) park.u[n] = gl.getUniformLocation(pg, n);
  gl.uniform1i(park.u.uImg, 0); gl.uniform1i(park.u.uMap, 1); gl.uniform1i(park.u.uCarve, 2);
  park.hoverOn = 0; park.hb = [0, 0, 0, 0];
  sizePark();
  soundToggle();
  park.ready = true;
}
/* ---------- Park sounds ----------
   Designed with the mjsfx-sound-design recipes, built straight in Web Audio so they ship with the page:
   wind = pink noise through a band-pass that swells open and closed (soft pad swell shape),
   petals = a particle burst of tiny high band-passed noise clicks, pond = single pops (a short
   rising sine) plus a filtered noise splash, sign = a sine thump under a resonant wooden pluck.
   Everything goes through one quiet room reverb so the family sits together. */
const sfx = { on: localStorage.getItem("park-sound") !== "off" };
function sfxInit() {
  if (sfx.ac) { if (sfx.ac.state === "suspended") sfx.ac.resume(); return sfx.ac; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  const ac = sfx.ac = new AC();
  sfx.out = ac.createGain(); sfx.out.gain.value = sfx.on ? 0.9 : 0; sfx.out.connect(ac.destination);
  // a night-air reverb: decaying noise as the impulse
  const len = Math.round(ac.sampleRate * 2.2), ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  sfx.verb = ac.createConvolver(); sfx.verb.buffer = ir;
  const wet = ac.createGain(); wet.gain.value = 0.32; sfx.verb.connect(wet).connect(sfx.out);
  // pink noise, made once
  const nl = ac.sampleRate * 3, nb = ac.createBuffer(1, nl, ac.sampleRate), nd = nb.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < nl; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
    nd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
  }
  sfx.noise = nb;
  return ac;
}
function sfxBus(dry = 1, wet = 1) { // a voice's own gain, sent dry and to the reverb
  const ac = sfx.ac, g = ac.createGain(); g.gain.value = sfx.lv || 1;
  const d = ac.createGain(); d.gain.value = dry; g.connect(d).connect(sfx.out);
  const w = ac.createGain(); w.gain.value = wet; g.connect(w).connect(sfx.verb);
  return g;
}
function sfxNoise(t, dur, { type = "bandpass", f0 = 800, f1 = f0, q = 1, vol = 0.2, attack = 0.01, curve = "exp", dry = 1, wet = 1, pan = 0 } = {}) {
  const ac = sfx.ac, src = ac.createBufferSource(); src.buffer = sfx.noise; src.loop = true;
  const f = ac.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  if (curve === "exp") g.gain.exponentialRampToValueAtTime(0.0001, t + dur); else g.gain.linearRampToValueAtTime(0.0001, t + dur);
  const p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  src.connect(f).connect(g);
  if (p) { p.pan.value = pan; g.connect(p).connect(sfxBus(dry, wet)); } else g.connect(sfxBus(dry, wet));
  src.start(t, Math.random() * 2); src.stop(t + dur + 0.05);
  return f;
}
function sfxTone(t, { wave = "sine", f0 = 440, f1 = f0, sweep = 0.1, dur = 0.3, vol = 0.2, attack = 0.004, dry = 1, wet = 1, pan = 0, lp = 0 } = {}) {
  const ac = sfx.ac, o = ac.createOscillator(); o.type = wave;
  o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + sweep);
  const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let node = o;
  if (lp) { const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = lp; f.Q.value = 3; node = node.connect(f); }
  const p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  node.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(sfxBus(dry, wet)); } else g.connect(sfxBus(dry, wet));
  o.start(t); o.stop(t + dur + 0.05);
}
const R = (a, b) => a + Math.random() * (b - a);
const SFX = {
  // wind through the lilies: a slow band-passed swell that rises and settles, panned left where the field is
  wind(strong) {
    const t = sfx.ac.currentTime, d = strong ? 3.2 : 2.2;
    sfxNoise(t, d, { f0: 260, f1: 520, q: 0.9, vol: strong ? 0.22 : 0.12, attack: d * 0.4, curve: "lin", pan: -0.45, wet: 0.6 });
    sfxNoise(t + 0.15, d * 0.9, { f0: 1400, f1: 2600, q: 2.2, vol: strong ? 0.05 : 0.03, attack: d * 0.45, curve: "lin", pan: -0.3, wet: 0.8 });
  },
  // petals: a particle burst of tiny rustles, high and soft
  petals(n) {
    const t = sfx.ac.currentTime, spread = n > 8 ? 1.6 : 0.6;
    for (let i = 0; i < n; i++) {
      const at = t + Math.pow(Math.random(), 1.6) * spread;
      sfxNoise(at, R(0.03, 0.09), { f0: R(2600, 6200), f1: R(1800, 3000), q: R(1.5, 4), vol: R(0.04, 0.11), attack: 0.004, pan: R(-0.5, -0.1), wet: 0.5 });
    }
    if (n > 8) { // a soft chime as the bouquet lets go: a sine and a fifth up
      sfxTone(t + 0.05, { f0: 784, dur: 1.4, vol: 0.05, wet: 1.4, pan: -0.2 });
      sfxTone(t + 0.12, { f0: 1176, dur: 1.1, vol: 0.025, wet: 1.4, pan: -0.2 });
    }
  },
  // a drop in the pond: a short rising sine (the pop) and a tiny wash of water under it
  drop(big) {
    const t = sfx.ac.currentTime, f = R(420, 760) * (big ? 0.8 : 1);
    sfxTone(t, { f0: f, f1: f * R(2.2, 3), sweep: 0.03, dur: 0.07, vol: big ? 0.16 : 0.07, pan: 0.5, wet: 0.9 });
    sfxNoise(t, big ? 0.5 : 0.18, { type: "lowpass", f0: big ? 2400 : 1600, f1: 300, q: 0.8, vol: big ? 0.1 : 0.03, attack: 0.005, pan: 0.5, wet: 0.7 });
  },
  splash() { // clicking the pond: three drops, the first one a real splash
    SFX.drop(true); setTimeout(() => SFX.drop(false), 350); setTimeout(() => SFX.drop(false), 700);
  },
  // the signpost: a knuckle on wood, a sine thump under a resonant pluck
  knock(n = 1) {
    const t0 = sfx.ac.currentTime;
    for (let i = 0; i < n; i++) {
      const t = t0 + i * 0.16;
      sfxTone(t, { f0: 190, f1: 70, sweep: 0.08, dur: 0.16, vol: 0.2, wet: 0.3 });
      sfxTone(t, { wave: "triangle", f0: R(330, 360), dur: 0.12, vol: 0.06, lp: 1400, wet: 0.4 });
      sfxNoise(t, 0.05, { type: "bandpass", f0: 1800, f1: 900, q: 1.4, vol: 0.06, attack: 0.002, wet: 0.2 });
    }
  },
  // back to the park: a soft breath out
  back() { sfxNoise(sfx.ac.currentTime, 0.7, { f0: 900, f1: 300, q: 1, vol: 0.05, attack: 0.08, curve: "lin", wet: 0.8 }); },
};
function play(name, ...a) {
  if (!sfx.on || reduce && name !== "back") return;
  if (!sfx.ac || sfx.ac.state !== "running") return; // the browser only lets sound start after a click
  // levels measured offline and evened out so the family sits together (hovers quieter than clicks)
  const LV = { wind: a[0] ? 2.4 : 2.4, petals: a[0] > 8 ? 2.4 : 4.6, drop: 0.8, splash: 0.95, knock: a[0] > 1 ? 0.75 : 0.5, back: 6 };
  sfx.lv = LV[name] || 1;
  try { SFX[name](...a); } catch (e) {}
  sfx.lv = 1;
}
// a quiet switch, bottom left
function soundToggle() {
  const b = document.createElement("button"); b.className = "park__sound mono"; b.type = "button";
  const set = () => { b.textContent = sfx.on ? "Sound on" : "Sound off"; b.setAttribute("aria-pressed", sfx.on); };
  b.addEventListener("click", e => {
    e.stopPropagation(); sfx.on = !sfx.on; localStorage.setItem("park-sound", sfx.on ? "on" : "off"); set();
    if (sfxInit() && sfx.out) sfx.out.gain.setTargetAtTime(sfx.on ? 0.9 : 0, sfx.ac.currentTime, 0.05);
  });
  set(); document.body.append(b);
  const unlock = () => sfxInit();
  addEventListener("pointerdown", unlock, { capture: true }); addEventListener("keydown", unlock, { capture: true });
}
// a small taste of each spot's moment while you point at it
function hoverMoment(s) {
  if (reduce || park.open || !park.t) return;
  if (s.id === "about" && park.t - (park.gust ?? -99) > 3.4) { park.gust = park.t; play("wind", false); }
  if (s.id === "work") { dropLeaves(4); play("petals", 4); }
  if (s.id === "contact") play("knock", 1);
}
// each spot answers before it opens: wind through the lilies, the bouquet sheds, the pond ripples
function visitSpot(s, e) {
  if (park.busy || park.open) return;
  sfxInit(); // the click is what lets the browser play sound
  if (s.id === "about") { park.gust = park.t; play("wind", true); }
  if (s.id === "work") { dropLeaves(reduce ? 0 : 26); play("petals", 22); }
  if (s.id === "contact") play("knock", 2);
  if (s.id === "practice") {
    const [u0, v0, uw, vh] = park.view;
    let pu = (PARK_SPOTS[1].box[0] + PARK_SPOTS[1].box[2]) / 2, pv = 0.56;
    if (e && e.clientX) { const cu = u0 + (e.clientX / park.W) * uw, cv = v0 + (e.clientY / park.H) * vh; if (cu > 0.68 && cv > 0.42 && cv < 0.7) { pu = cu; pv = cv; } }
    (park.rips = park.rips || []).push([pu, pv, park.t], [pu + 0.03, pv + 0.02, park.t + 0.35], [pu - 0.04, pv - 0.015, park.t + 0.7]);
    play("splash");
  }
  openRoom(s.id);
}
// petals off the bouquet: real petals (a Nano Banana sheet) painted into a patch of the picture each
// frame, so the shader turns them into ASCII along with everything else
const PETAL_RECT = [0.17, 0.5, 0.47, 0.96]; // the patch around the bench, in picture space
const PETAL_SRC = window.PETAL_DATA || "assets/park/petals.png";
async function loadPetals() {
  const img = new Image(); img.src = PETAL_SRC; await img.decode();
  const n = 4, cw = img.width / n, out = [];
  const c = document.createElement("canvas"); c.width = cw; c.height = cw;
  const x = c.getContext("2d", { willReadFrequently: true });
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    x.clearRect(0, 0, cw, cw); x.drawImage(img, i * cw, j * cw, cw, cw, 0, 0, cw, cw);
    const d = x.getImageData(0, 0, cw, cw).data;
    let x0 = cw, y0 = cw, x1 = 0, y1 = 0;
    for (let y = 0; y < cw; y++) for (let k = 0; k < cw; k++) if (d[(y * cw + k) * 4 + 3] > 40) { if (k < x0) x0 = k; if (k > x1) x1 = k; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 <= x0) continue;
    const s = document.createElement("canvas"); s.width = x1 - x0 + 1; s.height = y1 - y0 + 1;
    s.getContext("2d").drawImage(c, x0, y0, s.width, s.height, 0, 0, s.width, s.height);
    out.push(s);
  }
  return out;
}
async function dropLeaves(n) {
  const gl = park.gl; if (!gl) return;
  if (!park.petalLoad) park.petalLoad = loadPetals().catch(() => []);
  const sprites = await park.petalLoad;
  if (!sprites.length) return;
  if (!park.petals) {
    park.petals = []; park.petalSprites = sprites;
    const W = 640, H = Math.round(W * ((PETAL_RECT[3] - PETAL_RECT[1]) * park.ih) / ((PETAL_RECT[2] - PETAL_RECT[0]) * park.iw));
    park.pc = document.createElement("canvas"); park.pc.width = W; park.pc.height = H; park.px = park.pc.getContext("2d");
    park.ptex = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, park.ptex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.uniform1i(park.u.uPetal, 3);
  }
  const now = performance.now(), R = () => Math.random();
  for (let i = 0; i < n; i++) {
    const onSeat = R() < 0.45;
    park.petals.push({
      u: 0.255 + R() * 0.1, v: 0.6 + R() * 0.05, vu: (R() - 0.35) * 0.00012, vv: 0,
      floor: onSeat ? 0.69 + R() * 0.04 : 0.84 + R() * 0.1,
      size: 0.012 + R() * 0.01, rot: R() * 6.3, spin: (R() - 0.5) * 0.06, ph: R() * 6.3,
      born: now + i * (reduce ? 0 : 55) + R() * 120, sprite: park.petalSprites[(R() * park.petalSprites.length) | 0],
    });
  }
}
function tickParkPetals() { // move the petals and paint them into the patch the shader reads
  const gl = park.gl, u = park.u;
  if (!park.petals || !park.petals.length) { gl.uniform1f(u.uPetalOn, 0); return; }
  const x = park.px, W = park.pc.width, H = park.pc.height, P = PETAL_RECT, now = performance.now();
  x.clearRect(0, 0, W, H);
  park.petals = park.petals.filter(p => {
    if (now < p.born) return true;
    if (p.v < p.floor) {
      p.vv = Math.min(p.vv + 0.0000075, 0.0009);
      p.v += p.vv; p.u += p.vu + Math.sin(now / 340 + p.ph) * 0.00028; p.rot += p.spin;
    } else if (!p.landed) p.landed = now;
    const age = p.landed ? (now - p.landed) / 1000 : 0, a = clamp(1 - (age - 7) / 2);
    if (a <= 0) return false;
    const px = ((p.u - P[0]) / (P[2] - P[0])) * W, py = ((p.v - P[1]) / (P[3] - P[1])) * H;
    const sw = (p.size / (P[2] - P[0])) * W, k = sw / p.sprite.width;
    const tumble = p.landed ? 0.55 : 0.35 + 0.65 * Math.abs(Math.sin(now / 420 + p.ph)); // turning over as it falls
    x.save(); x.globalAlpha = a; x.translate(px, py); x.rotate(p.rot); x.scale(k, k * tumble);
    x.drawImage(p.sprite, -p.sprite.width / 2, -p.sprite.height / 2); x.restore();
    return true;
  });
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, park.ptex);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, park.pc);
  gl.uniform1f(u.uPetalOn, 1); gl.uniform4f(u.uPetalRect, ...P);
}
// the signpost: walk up to it and the board turns round to show where to find me
const PARK_BOARD = [0.385, 0.412, 0.457, 0.5];
function openSign() {
  const s = PARK_SPOTS.find(p => p.id === "contact");
  park.focus = s; park.signOpen = true; park.busy = true;
  if (!park.board) buildBoard();
  setTimeout(() => { park.wantSnap = true; }, reduce ? 50 : 950);
}
function buildBoard() {
  const b = document.createElement("div"); b.className = "park__board";
  b.innerHTML = `<div class="park__board-turn">
      <canvas class="park__board-face park__board-front" aria-hidden="true"></canvas>
      <div class="park__board-face park__board-back" role="dialog" aria-label="Say hi">
        <canvas aria-hidden="true"></canvas>
        <div class="park__board-words">
          <a class="park__board-mail" href="mailto:silencedakira@gmail.com">silencedakira@gmail.com</a>
          <span class="park__board-links"><a href="https://www.instagram.com/u.akira_/" target="_blank" rel="noopener">Instagram</a><a href="https://x.com/akira_uriel_" target="_blank" rel="noopener">X (Twitter)</a></span>
        </div>
      </div>
    </div>`;
  document.body.append(b); park.board = b;
  addEventListener("pointerdown", e => { if (park.signOpen && !park.busy && !b.contains(e.target)) closeSign(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && park.signOpen) closeSign(); });
}
function placeBoard() {
  const [u0, v0, uw, vh] = park.view, B = PARK_BOARD, st = park.board.style;
  const x = ((B[0] - u0) / uw) * park.W, y = ((B[1] - v0) / vh) * park.H;
  st.left = x + "px"; st.top = y + "px";
  const bw = ((B[2] - B[0]) / uw) * park.W;
  st.width = bw + "px"; st.height = ((B[3] - B[1]) / vh) * park.H + "px";
  st.fontSize = clamp(bw / 21, 11, 26) + "px";
}
function snapBoard() { // copy the board straight off the scene, then turn it
  park.wantSnap = false;
  const [u0, v0, uw, vh] = park.view, B = PARK_BOARD, cw = park.cv.width, ch = park.cv.height;
  const sx = ((B[0] - u0) / uw) * cw, sy = ((B[1] - v0) / vh) * ch, sw = ((B[2] - B[0]) / uw) * cw, sh = ((B[3] - B[1]) / vh) * ch;
  const grab = c => { c.width = Math.round(sw); c.height = Math.round(sh); c.getContext("2d").drawImage(park.cv, sx, sy, sw, sh, 0, 0, c.width, c.height); };
  grab(park.board.querySelector(".park__board-front"));
  // the back of the board is bare wood: draw once more without the carving
  const gl = park.gl; gl.uniform1f(park.u.uCarveOn, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  grab(park.board.querySelector(".park__board-back canvas"));
  gl.uniform1f(park.u.uCarveOn, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  placeBoard();
  park.board.classList.add("is-up");
  park.hide = true;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    park.board.classList.add("is-turned");
    setTimeout(() => { park.busy = false; park.board.querySelector(".park__board-mail").focus({ preventScroll: true }); }, reduce ? 0 : 900);
  }));
}
function closeSign() {
  park.busy = true;
  park.board.classList.remove("is-turned");
  setTimeout(() => {
    park.hide = false; park.board.classList.remove("is-up");
    park.focus = null; park.signOpen = false; park.busy = false;
    PARK_SPOTS.find(p => p.id === "contact").btn.focus({ preventScroll: true });
  }, reduce ? 0 : 900);
}
function openRoom(id) {
  const s = PARK_SPOTS.find(p => p.id === id); if (!s?.el) return;
  if (park.open && park.open !== s) park.open.el.classList.remove("is-open");
  park.open = s; park.focus = s; park.returnTo = document.activeElement;
  s.el.scrollTop = 0; s.el.classList.add("is-open");
  s.el.classList.toggle("room--right", (s.box[0] + s.box[2]) / 2 < 0.5); // words go on the side away from the spot
  root.classList.add("room-open");
  dispatchEvent(new Event("resize")); // sections measure themselves now they can be seen
  setTimeout(() => s.el.querySelector(".room__close")?.focus({ preventScroll: true }), 60);
}
function closeRoom() {
  if (!park.open) return;
  play("back");
  park.open.el.classList.remove("is-open");
  root.classList.remove("room-open");
  const back = park.open.btn; park.open = null; park.focus = null;
  (back || park.returnTo)?.focus?.({ preventScroll: true });
}
function sizePark() {
  if (!park.cv) return;
  if (park.board && park.signOpen) requestAnimationFrame(placeBoard);
  const W = innerWidth, H = innerHeight, r = Math.min(dpr, 2);
  park.W = W; park.H = H; park.r = r;
  if (park.gl) { park.cv.width = Math.round(W * r); park.cv.height = Math.round(H * r); }
  park.cv.style.width = W + "px"; park.cv.style.height = H + "px";
  // cover the screen, a touch larger so there is room to lean
  const iw = park.iw || 16, ih = park.ih || 9, sc = Math.max(W / iw, H / ih) * (W < 760 ? 1 : 1.05);
  park.vw = W / (iw * sc); park.vh = H / (ih * sc);
  park.P = Math.max(1, Math.round((W < 760 ? 0.7 : 0.6) * r)); // one glyph pixel, in device px
}
function parkView() {
  const s = park.focus;
  if (!s) return [park.fx * (1 - park.vw), 0.62 * (1 - park.vh), park.vw, park.vh];
  // walk up to the spot: it fills the right of the screen on a computer, the middle on a phone
  const b = s.box, small = park.W < 760;
  const vw = clamp((b[2] - b[0]) * (small ? 1.15 : 1.9), 0.18, park.vw);
  const vh = vw * (park.H / park.W) * (park.iw / park.ih);
  const cu = (b[0] + b[2]) / 2, cv = (b[1] + b[3]) / 2;
  return [clamp(cu - vw * (small ? 0.5 : cu < 0.5 ? 0.3 : 0.68), 0, 1 - vw), clamp(cv - vh * 0.5, 0, 1 - vh), vw, vh];
}
function tickPark(now) {
  if (!park.ready) return;
  park.fx = lerp(park.fx, park.fxT, park.drag ? 1 : 0.04);
  const want = parkView(), k = reduce ? 1 : 0.07;
  park.view = park.view ? park.view.map((a, i) => lerp(a, want[i], k)) : want;
  park.dim = lerp(park.dim || 0, park.open ? 1 : park.focus ? 0.35 : 0, k);
  const [u0, v0, uw, vh] = park.view, W = park.W, H = park.H;
  const toX = u => ((u - u0) / uw) * W, toY = v => ((v - v0) / vh) * H;
  // keep each button over its spot
  for (const s of PARK_SPOTS) {
    const b = s.box, st = s.btn.style, x = toX(b[0]), y = toY(b[1]);
    st.left = x.toFixed(1) + "px"; st.top = y.toFixed(1) + "px";
    st.width = (toX(b[2]) - x).toFixed(1) + "px"; st.height = (toY(b[3]) - y).toFixed(1) + "px";
    s.btn.classList.toggle("is-hover", park.hover === s.id);
    const cx = (toX(b[0]) + toX(b[2])) / 2;
    s.btn.dataset.edge = cx < W * 0.3 ? "left" : cx > W * 0.7 ? "right" : "";
  }
  const sg = PARK_SIGN, sx = toX(sg[0]), sw = toX(sg[2]) - sx;
  park.sign.style.left = sx.toFixed(1) + "px"; park.sign.style.top = toY(sg[1]).toFixed(1) + "px";
  park.sign.style.width = sw.toFixed(1) + "px"; park.sign.style.height = (toY(sg[3]) - toY(sg[1])).toFixed(1) + "px";
  park.sign.style.fontSize = (sw / 6.2).toFixed(1) + "px";
  park.sign.classList.toggle("is-hover", park.hover === "contact");
  const gl = park.gl; if (!gl) return;
  const u = park.u, r = park.r;
  gl.viewport(0, 0, park.cv.width, park.cv.height);
  gl.uniform2f(u.uRes, park.cv.width, park.cv.height);
  gl.uniform4f(u.uView, u0, v0, uw, vh);
  park.t = now / 1000;
  gl.uniform1f(u.uT, reduce ? 0 : park.t);
  gl.uniform1f(u.uP, park.P);
  const texelsPerCell = (5 * park.P * uw * park.iw) / park.cv.width;
  gl.uniform1f(u.uLod, Math.max(0, Math.log2(texelsPerCell) - 1.0));
  const on = park.mx > -1e3 && !reduce;
  park.push = lerp(park.push || 0, on ? 1 : 0, 0.08);
  gl.uniform3f(u.uMouse, park.mx * r, park.my * r, park.push);
  const hs = PARK_SPOTS.find(s => s.id === park.hover);
  if (hs) { park.hb = hs.box; park.hid = { work: 1, practice: 2, about: 3, contact: 4 }[hs.id]; }
  gl.uniform1f(u.uHoverId, park.hid || 0);
  park.hoverOn = lerp(park.hoverOn, hs ? 1 : 0, 0.12);
  gl.uniform4f(u.uHover, ...park.hb); gl.uniform1f(u.uHoverOn, park.focus ? 0 : park.hoverOn * (1 - park.dim));
  gl.uniform1f(u.uDim, park.dim * (park.W < 760 ? 1.2 : 1));
  gl.uniform1f(u.uCarveOn, 1);
  tickRoad(now, toX, toY);
  tickWish(now, toX, toY);
  gl.uniform1f(u.uGust, park.gust ?? -99);
  // the pond splashes while you point at it
  park.rips = park.rips || [];
  if (park.hover === "practice" && !park.open && !reduce && park.t - (park.lastSplash || 0) > 0.42) {
    park.lastSplash = park.t; park.rips.push([0.71 + Math.random() * 0.26, 0.47 + Math.random() * 0.19, park.t]); play("drop", false);
  }
  park.rips = park.rips.slice(-6);
  const rr = new Float32Array(18).fill(-99); park.rips.forEach((r, i) => rr.set(r, i * 3));
  gl.uniform3fv(u.uRips, rr);
  const hd = park.hide ? [PARK_BOARD[0] + 0.002, PARK_BOARD[1] + 0.003, PARK_BOARD[2] - 0.002, PARK_BOARD[3] - 0.003] : [2, 2, 2, 2]; gl.uniform4f(u.uHide, hd[0], hd[1], hd[2], hd[3]);
  tickParkPetals();
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  if (park.wantSnap) snapBoard();
}

/* ---------- Frame loop ---------- */
const contact = $(".contact");
function frame(now) {
  const y = scrollY, dy = y - lastY;
  lastY = y;
  vel = lerp(vel, dy, 0.12);
  if (Math.abs(dy) > 0.5) mdir = dy > 0 ? 1 : -1;

  tickKinetic(now);
  if (kinetics[0].visible) { tickGarden(now); tickFrogs(now); }
  tickScrub();
  tickScramble(now);
  tickDevelop(now);
  tickPlant();
  tickBrush();
  tickMeadow(now);
  tickColBlooms(now);
  tickBouquet(now);
  tickBees(now);
  tickCaseFlower(now);
  tickPond(now);
  tickField(now);
  tickPetals(now);
  tickSeams();
  tickPark(now);

  if (!reduce) {
    // hero drifts away slower than the page
    if (y < innerHeight * 1.2) {
      heroInner.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      heroInner.style.opacity = clamp(1 - y / (innerHeight * 0.9)).toFixed(3);
    }
    // cursor + preview follow with different lag
  }

  // ink floods the page as the contact section arrives
  root.classList.toggle("is-dark", dark || park.open?.id === "contact" || (!root.classList.contains("park") && contact.getBoundingClientRect().top < innerHeight * 0.55));
  requestAnimationFrame(frame);
}

/* ---------- Reveal on view ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.target.matches("[data-kinetic]")) kinetics.find(k => k.el === e.target).visible = e.isIntersecting;
    if (e.isIntersecting && !e.target.classList.contains("in")) e.target.classList.add("in");
  });
}, { threshold: 0.12 });

/* ---------- Clock ---------- */
const clock = $("[data-clock]");
const tz = new Intl.DateTimeFormat([], { timeZoneName: "short" }).formatToParts(new Date()).find(p => p.type === "timeZoneName")?.value || "";
const tock = () => (clock.textContent = `${new Date().toLocaleTimeString("en-GB")} ${tz}`);
tock(); setInterval(tock, 1000);

/* ---------- Boot: count up, lift the curtain, let the letters rise ---------- */
function start() {
  fit();
  lockWords();
  initMeadow();
  initPlant();
  initColBlooms();
  initBouquet();
  initPond();
  initPetals();
  initField();
  initPark();
  $$(".frogs").forEach(f => f.remove());
  root.classList.remove("is-loading");
  $$("[data-reveal], [data-kinetic], [data-rows]").forEach(el => io.observe(el));
  requestAnimationFrame(frame);
  // (lab) the field behind the page stands in for the hero garden
  // setTimeout(initGarden, reduce ? 0 : 1500); // flowers start as the letters settle
  setTimeout(initFrogs, reduce ? 0 : 4200);
}
(function boot() {
  history.scrollRestoration = "manual";
  scrollTo(0, 0);
  const count = $(".loader__count"), bar = $(".loader__bar");
  const drawBar = v => (bar.textContent = `[${"#".repeat(Math.round(v * 28))}${".".repeat(28 - Math.round(v * 28))}]`);
  const fonts = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
  if (reduce) { root.classList.remove("is-loading"); fonts.then(start); return; }
  root.classList.add("is-loading");
  const t0 = performance.now(), dur = 1900;
  let ready = false;
  fonts.then(() => (ready = true));
  (function step(now) {
    const p = clamp((now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    count.textContent = String(Math.round(eased * (ready ? 100 : 92))).padStart(3, "0");
    drawBar(eased * (ready ? 1 : 0.92));
    if (p < 1 || !ready) return requestAnimationFrame(step);
    count.textContent = "100";
    drawBar(1);
    setTimeout(start, 220);
  })(t0);
})();

addEventListener("resize", () => { fit(); half = 0; if (garden) { measureInk(); placeGarden(); } sizeMeadow(); lockWords(); sizeBouquet(); if (bq.done) layoutBouquet(1, 1); sizePond(); sizeField(); sizePark(); });

