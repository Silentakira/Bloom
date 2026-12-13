/* Akira Uriel — easter eggs.
   Kept apart from main.js so they're easy to move, add to or switch off.
   1. Secrets: a small counter that appears once you find your first one, and remembers.
   2. A note in the browser console for anyone who opens the dev tools.
   3. A butterfly that lands on your cursor if you leave the page alone for 15 seconds. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Secrets ---------- */
  const SECRETS = [
    { id: "scenic", name: "the scenic route" },
    { id: "console", name: "said hi in the console" },
    { id: "butterfly", name: "the butterfly" },
    { id: "bees", name: "the bee whisperer" },
    { id: "note", name: "the lotus's note" },
    { id: "trail", name: "followed a bee" },
    { id: "bow", name: "the curtain call" },
    { id: "wish", name: "made a wish" },
    { id: "night", name: "stayed till dark" },
    { id: "seed", name: "planted a seed" },
  ];
  const KEY = "akira-secrets";
  let found = [];
  try { found = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
  found = found.filter(id => SECRETS.some(s => s.id === id));

  const box = document.createElement("div");
  box.className = "secrets mono";
  box.innerHTML = `
    <div class="secrets__bar"><button class="secrets__count" type="button" aria-expanded="false"><span class="secrets__mark" aria-hidden="true">✿</span><span class="secrets__n" data-n></span></button><button class="secrets__hide" type="button" aria-label="Hide the secrets counter">×</button></div>
    <div class="secrets__list"></div>
    <p class="secrets__toast" role="status" aria-live="polite"></p>`;
  document.body.append(box);
  const countEl = box.querySelector("[data-n]"), listEl = box.querySelector(".secrets__list"),
        toast = box.querySelector(".secrets__toast"), btn = box.querySelector(".secrets__count"), hideBtn = box.querySelector(".secrets__hide");
  // hidden away: it folds down to a small ✿ you can tap to bring it back (remembered between visits)
  let min = false; try { min = localStorage.getItem(KEY + "-min") === "1"; } catch {}
  function setMin(v) {
    min = v; box.classList.toggle("is-min", v); box.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", v ? "Show the secrets counter" : "");
    try { localStorage.setItem(KEY + "-min", v ? "1" : "0"); } catch {}
  }
  hideBtn.addEventListener("click", () => setMin(true));
  // drawn line by line; each character is coloured by what it is (petals, centres, leaves, stems, ribbon)
  const BOUQUET_ART = String.raw`
         _       .-.       _
       _(_)_    ( * )    _(_)_
  .-. (_)@(_)  .-'|'-.  (_)@(_) .-.
 ( o )  (_)\  ( @ | @ )  /(_)  ( o )
  '-'\   ,  \  '-.|.-'  /  ,   /'-'
   ,  \ (*)  \    |    /  (*) /  ,
  (@)  \ |\   \ \ | / /   /| /  (@)
   \ \_ \| \_  \ \|/ /  _/ |/ _/ /
    \  '-\    '-\ | /-'    /-'  /
  ~  '.   \  ~   \|/   ~  /   .'  ~
     ~ '-. '._ ~ \|/ ~ _.' .-' ~
          '-._'.  |  .'_.-'
              '-.\|/.-'
                >=o=<
                / | \
               /  |  \
              /   |   \
             '    '    '`.slice(1).split("\n");
  const INK = { petal: ["#f6a5c0", "#ffcf6b", "#f1f1ee", "#ff9a6b", "#b9a6ff"], centre: "#ffe9a8", leaf: "#9fd27a", stem: "#5f9a4c", ribbon: "#ff7a4d" };
  function colourBouquet() {
    const ribbonRow = BOUQUET_ART.findIndex(l => l.includes(">=o=<"));
    return BOUQUET_ART.map((line, y) => `<span class="bq-row" style="--i:${y}">` + [...line].map((ch, x) => {
      if (ch === " ") return " ";
      let c;
      if (y >= ribbonRow && y <= ribbonRow) c = INK.ribbon;
      else if (ch === "~") c = INK.leaf;
      else if (ch === "@" || ch === "*" || ch === "o") c = INK.centre;
      else if (y <= 6 && "()_.-'|".includes(ch)) c = INK.petal[Math.min(4, Math.floor(x / 7.5))];  // a different flower in each part of the bunch
      else c = y >= ribbonRow ? INK.stem : x % 3 ? INK.stem : INK.leaf;
      const e = ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "&" ? "&amp;" : ch;
      return `<i style="color:${c}">${e}</i>`;
    }).join("") + "</span>").join("\n");
  }
  const BOUQUET = colourBouquet();
  function render() {
    box.classList.toggle("is-on", found.length > 0);
    box.inert = !found.length; // out of the way of keyboards and screen readers until the first find
    const all = found.length === SECRETS.length;
    countEl.innerHTML = all ? "all found" : `${found.length}<span class="secrets__long"> of ${SECRETS.length} secrets found</span><span class="secrets__short">/${SECRETS.length}</span>`;
    // with everything found, the list becomes a bouquet and a thank-you, only seen if you open it
    listEl.innerHTML = all
      ? `<pre class="secrets__bouquet" aria-hidden="true">${BOUQUET}</pre><p class="secrets__thanks">You found every one. Thank you for playing around in here, it means a lot. ✿ Akira</p>`
      : "<ul>" + SECRETS.map(s => found.includes(s.id) ? `<li class="is-found">✿ ${s.name}</li>` : `<li>? ? ?</li>`).join("") + "</ul>";
    box.classList.toggle("is-all", all);
  }
  btn.addEventListener("click", () => {
    if (min) { setMin(false); return; }
    const open = !box.classList.contains("is-open");
    box.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open);
  });
  let toastT;
  function find(id) {
    if (found.includes(id)) return false;
    found.push(id);
    try { localStorage.setItem(KEY, JSON.stringify(found)); } catch {}
    render();
    const s = SECRETS.find(x => x.id === id);
    toast.textContent = found.length === SECRETS.length ? `That's all ${SECRETS.length}. Open the counter ✿` : `Secret found: ${s.name}`;
    box.classList.remove("is-toast"); void box.offsetWidth; box.classList.add("is-toast", "is-pop");
    clearTimeout(toastT); toastT = setTimeout(() => box.classList.remove("is-toast", "is-pop"), 3600);
    return true;
  }
  window.akiraSecrets = { find, reset() { found = []; try { localStorage.removeItem(KEY); } catch {} render(); } };
  render(); if (min) setMin(true);
  // the white lily that takes the scenic route (it navigates a moment after the click, so this lands first)
  document.addEventListener("click", e => {
    const fl = e.target.closest(".fl--say");
    if (fl && /scenic route/i.test(fl.getAttribute("aria-label") || "")) find("scenic");
  }, true);

  /* ---------- 2. A note for anyone who opens the console ---------- */
  const FLOWER = [
    "       _ _",
    "     _{ ' }_",
    "    { `.!.` }",
    "    ',_/Y\\_,'",
    "      {_,_}",
    "        |",
    "      (\\|  /)",
    "       \\| //",
    "        |//",
    "        |/",
  ].join("\n");
  console.log("%c" + FLOWER, "color:#ff7a4d; font: 12px/1.15 monospace;");
  console.log("%chi, fellow inspector.", "font: 600 15px system-ui, sans-serif; color:#f1f1ee; background:#0d0d0c; padding:4px 8px; border-radius:4px;");
  console.log("%cLike poking around under the hood? Me too.\nType  hi()  and press Enter to say hello back.", "font: 12px/1.5 monospace; color:#b9b9b2;");
  // a getter, so it counts whether someone types hi, hi() or hello
  function greet() {
    const first = find("console");
    console.log("%c" + (first ? "hey! you found a secret ✿" : "hi again ✿"), "font: 600 14px system-ui, sans-serif; color:#ff7a4d;");
    console.log("%cIf you want to make something together: silencedakira@gmail.com", "font: 12px monospace; color:#b9b9b2;");
    return () => "✿";
  }
  for (const name of ["hi", "hello", "hey"]) Object.defineProperty(window, name, { configurable: true, get: greet });

  /* ---------- 3. The butterfly ----------
     Painted in code (wings, veins, scales, spots), then turned into living ASCII the
     same way as the park: each cell is a stroke along the grain of the picture where
     it has one, or a density glyph where it's flat, in the picture's own colour. */
  const IDLE = 15000;
  const dpr = Math.min(devicePixelRatio || 1, 2);

  function paintButterfly() {
    const W = 600, H = 500, cx = 300, cy = 250;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d");
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const bez = (t, a, b, cc, d) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * cc + t * t * t * d; };
    const fore = [[6, -28], [60, -150, 170, -235, 262, -212], [292, -150, 272, -70, 238, -18], [170, 6, 80, 14, 8, 4]];
    const hind = [[8, 6], [110, -6, 215, 24, 222, 92], [228, 168, 160, 226, 96, 232], [60, 236, 34, 214, 22, 170], [14, 120, 8, 60, 6, 20]];
    const path = segs => { const p = new Path2D(); p.moveTo(...segs[0]); for (const s of segs.slice(1)) p.bezierCurveTo(...s); p.closePath(); return p; };
    // points along an edge, nudged in toward the body, for the white spots
    const edge = (segs, from, to, n, inset) => {
      const out = [];
      for (let k = from; k < to; k++) {
        const s0 = k === 1 ? segs[0] : segs[k - 1].slice(4), s = segs[k];
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n, x = bez(t, s0[0], s[0], s[2], s[4]), y = bez(t, s0[1], s[1], s[3], s[5]);
          const L = Math.hypot(x, y) || 1; out.push([x - (x / L) * inset, y - (y / L) * inset]);
        }
      }
      return out;
    };
    function wing(segs, veinFrom, veinTo, spots, eyes) {
      const p = path(segs);
      g.save(); g.clip(p);
      // colour: deep violet-blue at the body, electric blue, violet, then magenta, orange and gold at the edge
      const rg = g.createRadialGradient(0, 0, 10, 0, 0, 300);
      [[0, "#4a1a06"], [0.16, "#9a400e"], [0.32, "#d8661a"], [0.55, "#f08a2c"], [0.78, "#f5a03c"], [0.92, "#e2791f"]]
        .forEach(([o, col]) => rg.addColorStop(o, col));
      g.fillStyle = rg; g.fillRect(-20, -260, 340, 520);
      // scales: fine light and dark flecks
      for (let i = 0; i < 9000; i++) {
        const x = rnd() * 300, y = -250 + rnd() * 500;
        g.fillStyle = rnd() < 0.5 ? `rgba(255,255,255,${0.05 + rnd() * 0.12})` : `rgba(0,0,0,${0.08 + rnd() * 0.18})`;
        g.fillRect(x, y, 1.6, 1.6);
      }
      // veins, fanning out from the base
      g.strokeStyle = "rgba(8,4,18,0.9)"; g.lineCap = "round";
      for (let i = 0; i <= 7; i++) {
        const a = (veinFrom + (veinTo - veinFrom) * (i / 7)) * Math.PI / 180, r = 330;
        g.lineWidth = 5.5 - i * 0.25;
        g.beginPath(); g.moveTo(4, 0);
        g.quadraticCurveTo(Math.cos(a - 0.12) * r * 0.45, Math.sin(a - 0.12) * r * 0.45, Math.cos(a) * r, Math.sin(a) * r);
        g.stroke();
      }
      // a dark velvet base by the body
      const base = g.createRadialGradient(0, 0, 0, 0, 0, 70);
      base.addColorStop(0, "rgba(10,6,24,0.95)"); base.addColorStop(1, "rgba(10,6,24,0)");
      g.fillStyle = base; g.fillRect(-20, -100, 120, 200);
      // the black margin, with white spots in it
      g.strokeStyle = "#07050d"; g.lineWidth = 44; g.stroke(p);
      g.fillStyle = "#fffaf0";
      for (const [x, y] of spots) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
      // eyespots
      for (const [x, y, r] of eyes) {
        [[r, "#07050d"], [r * 0.74, "#ffcf3a"], [r * 0.5, "#ff3d6e"], [r * 0.3, "#07050d"]].forEach(([rr, col]) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); });
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - r * 0.1, y - r * 0.12, r * 0.12, 0, 7); g.fill();
      }
      g.restore();
    }
    function tip() { // the black wingtip of a monarch, painted under the spots
      g.save(); g.clip(path(fore));
      g.fillStyle = "#07050d"; g.beginPath(); g.ellipse(236, -168, 70, 58, -0.5, 0, 7); g.fill();
      g.fillStyle = "#fff4e0"; for (const [x, y, r] of [[214, -176, 6], [236, -156, 5.5], [204, -150, 5], [246, -130, 4.5], [222, -132, 4]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      g.restore();
    }
    function half() {
      wing(hind, -5, 85, [...edge(hind, 2, 4, 6, 8), ...edge(hind, 2, 4, 5, 16)], []);
      wing(fore, -105, -8, [...edge(fore, 2, 3, 7, 9), ...edge(fore, 1, 2, 4, 9).slice(-2), [214, -172], [232, -150], [200, -140], [240, -120]], []);
    }
    g.translate(cx, cy); half(); tip();
    g.save(); g.scale(-1, 1); half(); tip(); g.restore();
    // body and antennae
    g.strokeStyle = "#3a2c22"; g.lineWidth = 3; g.lineCap = "round";
    for (const s of [1, -1]) {
      g.beginPath(); g.moveTo(3 * s, -48); g.quadraticCurveTo(22 * s, -110, 58 * s, -150); g.stroke();
      g.fillStyle = "#3a2c22"; g.beginPath(); g.ellipse(60 * s, -153, 5, 7, 0.6 * s, 0, 7); g.fill();
    }
    const bodyG = g.createLinearGradient(-10, 0, 10, 0);
    bodyG.addColorStop(0, "#120d0a"); bodyG.addColorStop(0.5, "#4a3a30"); bodyG.addColorStop(1, "#120d0a");
    g.fillStyle = bodyG;
    g.beginPath(); g.ellipse(0, 52, 8, 50, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(0, -10, 10, 28, 0, 0, 7); g.fill();
    g.beginPath(); g.arc(0, -42, 9, 0, 7); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.25)"; g.lineWidth = 1.2;
    for (let y = 14; y < 96; y += 9) { g.beginPath(); g.moveTo(-6, y); g.lineTo(6, y); g.stroke(); }
    return c;
  }

  // picture -> living ASCII (5x7 cells of glyph pixels, as in the park)
  const RAMP = [0x000040, 0x040040, 0x04E400, 0x0A4A00, 0x069960, 0x5F5F50, 0x69BB86, 0xF99F9F];
  function asciify(pic, dw, dh, P) {
    const cols = Math.floor(dw / (5 * P)), rows = Math.floor(dh / (7 * P));
    const s = document.createElement("canvas"); s.width = cols; s.height = rows;
    const sg = s.getContext("2d", { willReadFrequently: true });
    // step down in halves so each cell is a true average of its patch
    let src = pic, w = pic.width, h = pic.height;
    while (w / 2 > cols * 2) { const t = document.createElement("canvas"); t.width = Math.round(w / 2); t.height = Math.round(h / 2); t.getContext("2d").drawImage(src, 0, 0, t.width, t.height); src = t; w = t.width; h = t.height; }
    sg.imageSmoothingQuality = "high"; sg.drawImage(src, 0, 0, cols, rows);
    const px = sg.getImageData(0, 0, cols, rows).data;
    const N = cols * rows, lum = new Float32Array(N), cr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      let r = px[i * 4] / 255, gg = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255;
      [r, gg, b] = [r, gg, b].map(x => Math.pow(Math.max(x - 0.012, 0) * 1.5, 0.9));
      const l0 = 0.299 * r + 0.587 * gg + 0.114 * b;
      [r, gg, b] = [r, gg, b].map(x => Math.max(l0 + (x - l0) * 1.2, 0)); // a little richer
      cr[i * 3] = r; cr[i * 3 + 1] = gg; cr[i * 3 + 2] = b;
      lum[i] = 0.299 * r + 0.587 * gg + 0.114 * b;
    }
    // the grain: a smoothed structure tensor of the brightness
    const L = (x, y) => lum[Math.min(rows - 1, Math.max(0, y)) * cols + Math.min(cols - 1, Math.max(0, x))];
    const jxx = new Float32Array(N), jyy = new Float32Array(N), jxy = new Float32Array(N);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const gx = (L(x + 1, y - 1) + 2 * L(x + 1, y) + L(x + 1, y + 1)) - (L(x - 1, y - 1) + 2 * L(x - 1, y) + L(x - 1, y + 1));
      const gy = (L(x - 1, y + 1) + 2 * L(x, y + 1) + L(x + 1, y + 1)) - (L(x - 1, y - 1) + 2 * L(x, y - 1) + L(x + 1, y - 1));
      const i = y * cols + x; jxx[i] = gx * gx; jyy[i] = gy * gy; jxy[i] = gx * gy;
    }
    const out = new ImageData(cols * 5 * P, rows * 7 * P), od = out.data, OW = cols * 5 * P;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      let a = 0, b = 0, c = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const j = Math.min(rows - 1, Math.max(0, y + dy)) * cols + Math.min(cols - 1, Math.max(0, x + dx));
        a += jxx[j]; b += jyy[j]; c += jxy[j];
      }
      const v = Math.min(1, Math.max(0, lum[i] / 0.7)), vs = v * v * (3 - 2 * v);
      if (vs < 0.04) continue;
      const tr = a + b + 1e-6, coh = Math.min(1, Math.hypot(a - b, 2 * c) / tr * 1.6);
      const phi = 0.5 * Math.atan2(2 * c, a - b) + Math.PI / 2; // strokes run along the grain, across the gradient
      const dir = [Math.cos(phi), Math.sin(phi)];
      const stroke = coh > 0.22 && vs > 0.05;
      const Ls = vs < 0.14 ? 0.9 : vs < 0.38 ? 1.7 : 2.6, th = vs < 0.62 ? 0.5 : 0.85;
      const gi = Math.min(7, Math.floor(Math.pow(vs, 1.15) * 8.5));
      const k = 1.25 + 0.3 * (1 - vs); // just enough lift to glow, without turning orange into yellow
      const R = Math.min(255, cr[i * 3] * k * 255), G = Math.min(255, cr[i * 3 + 1] * k * 255), B = Math.min(255, cr[i * 3 + 2] * k * 255);
      for (let ly = 1; ly < 7; ly++) for (let lx = 0; lx < 4; lx++) {
        let lit;
        if (stroke) {
          const p0 = lx - 1.5, p1 = ly - 3.5;
          lit = Math.abs(p0 * dir[0] + p1 * dir[1]) <= Ls && Math.abs(-p0 * dir[1] + p1 * dir[0]) <= th;
        } else {
          const bit = (ly - 1) * 4 + (3 - lx);
          lit = (RAMP[gi] >> (23 - bit)) & 1;
        }
        if (!lit) continue;
        for (let sy = 0; sy < P; sy++) for (let sx = 0; sx < P; sx++) {
          const o = (((y * 7 + ly) * P + sy) * OW + (x * 5 + lx) * P + sx) * 4;
          od[o] = R; od[o + 1] = G; od[o + 2] = B; od[o + 3] = 255;
        }
      }
    }
    return out;
  }

  const bf = { el: null, state: "hidden", t0: 0, from: null, to: null, c1: null, c2: null, x: 0, y: 0, rot: 0, last: performance.now(), mx: innerWidth * 0.62, my: innerHeight * 0.42, hasMouse: false };
  function buildButterfly() {
    const small = innerWidth < 760;
    const cssW = small ? 50 : 66, cssH = Math.round(cssW * 500 / 600);
    const P = 1; // one glyph pixel per device pixel: at 2x that's about 70 columns across the wings
    const art = asciify(paintButterfly(), Math.round(cssW * dpr), Math.round(cssH * dpr), P);
    const full = document.createElement("canvas"); full.width = art.width; full.height = art.height;
    full.getContext("2d").putImageData(art, 0, 0);
    const el = document.createElement("div");
    el.className = "bfly"; el.setAttribute("aria-hidden", "true");
    el.style.width = cssW + "px"; el.style.height = cssH + "px";
    el.innerHTML = '<span class="bfly__shade"></span><div class="bfly__body"><canvas class="bfly__w bfly__w--l"></canvas><canvas class="bfly__w bfly__w--r"></canvas></div>';
    const hw = Math.floor(full.width / 2);
    [["l", 0], ["r", hw]].forEach(([side, sx]) => {
      const cv = el.querySelector(".bfly__w--" + side);
      cv.width = side === "l" ? hw : full.width - hw; cv.height = full.height;
      cv.getContext("2d").drawImage(full, sx, 0, cv.width, full.height, 0, 0, cv.width, full.height);
    });
    document.body.append(el);
    bf.el = el; bf.w = cssW; bf.h = cssH;
    bf.wl = el.querySelector(".bfly__w--l"); bf.wr = el.querySelector(".bfly__w--r"); bf.body = el.querySelector(".bfly__body");
  }
  const bz = (t, a, b, c, d) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
  function offscreen() {
    const side = Math.floor(Math.random() * 3), m = 160; // left, right or top
    return side === 0 ? [-m, innerHeight * (0.1 + Math.random() * 0.6)] : side === 1 ? [innerWidth + m, innerHeight * (0.1 + Math.random() * 0.6)] : [innerWidth * Math.random(), -m];
  }
  function target() { return bf.hasMouse ? [bf.mx, bf.my] : [innerWidth * 0.66, innerHeight * 0.4]; }
  function fly(from, to, dur, state) {
    bf.from = from; bf.to = to; bf.dur = dur; bf.state = state; bf.t0 = performance.now();
    const dx = to[0] - from[0], dy = to[1] - from[1], n = [-dy, dx], j = () => (Math.random() - 0.5) * 0.9;
    bf.c1 = [from[0] + dx * 0.3 + n[0] * j(), from[1] + dy * 0.3 + n[1] * j()];
    bf.c2 = [from[0] + dx * 0.7 + n[0] * j(), from[1] + dy * 0.7 + n[1] * j()];
  }
  function arrive() {
    if (!bf.el) buildButterfly();
    bf.el.classList.add("is-on");
    const to = target();
    fly(offscreen(), to, reduce ? 10 : 3600, "arriving");
  }
  function leave() {
    if (bf.state === "hidden" || bf.state === "leaving") return;
    const away = bf.x < innerWidth / 2 ? [-220, bf.y - 200 - Math.random() * 200] : [innerWidth + 220, bf.y - 200 - Math.random() * 200];
    fly([bf.x, bf.y], away, reduce ? 10 : 1500, "leaving");
  }
  function active(e) {
    if (e && e.type === "pointermove") { bf.mx = e.clientX; bf.my = e.clientY; bf.hasMouse = e.pointerType === "mouse"; }
    bf.last = performance.now();
    if (bf.state === "arriving" || bf.state === "perched") leave();
  }
  ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(ev => addEventListener(ev, active, { passive: true }));

  function tick(now) {
    requestAnimationFrame(tick);
    if (bf.state === "hidden") {
      if (document.visibilityState === "visible" && now - bf.last > IDLE && !document.documentElement.classList.contains("is-loading")) arrive();
      return;
    }
    let flap, x, y, vx = 0, vy = -1;
    if (bf.state === "arriving" || bf.state === "leaving") {
      const raw = Math.min(1, (now - bf.t0) / bf.dur);
      const t = bf.state === "arriving" ? 1 - Math.pow(1 - raw, 2.2) : raw * raw;
      x = bz(t, bf.from[0], bf.c1[0], bf.c2[0], bf.to[0]); y = bz(t, bf.from[1], bf.c1[1], bf.c2[1], bf.to[1]);
      const wob = Math.sin(now / 140) * 5 * (1 - t * (bf.state === "arriving" ? 1 : 0));
      y += wob;
      vx = x - bf.x; vy = y - bf.y;
      flap = 38 + 36 * Math.sin(now / 1000 * Math.PI * 2 * (bf.state === "leaving" ? 9 : 7));
      if (raw >= 1) {
        if (bf.state === "arriving") { bf.state = "perched"; bf.t0 = now; }
        else { bf.state = "hidden"; bf.el.classList.remove("is-on"); bf.last = now; return; }
      }
    } else { // perched: wings rest open, closing slowly now and then
      x = bf.to[0]; y = bf.to[1];
      const pt = (now - bf.t0) / 1000;
      const cyc = (pt % 3.2) / 3.2;
      flap = reduce ? 10 : cyc < 0.5 ? 6 + 58 * Math.sin(cyc * 2 * Math.PI) ** 2 : 6;
      if (pt > 1.2 && !bf.counted) { bf.counted = true; find("butterfly"); }
    }
    const heading = (bf.state === "perched" ? -14 : Math.atan2(vx, -vy) * 180 / Math.PI);
    let d = heading - bf.rot; d = ((d + 540) % 360) - 180;
    bf.rot += d * (bf.state === "perched" ? 0.05 : 0.12);
    bf.x = x; bf.y = y;
    // it sits just above the pointer, perched on its tip
    bf.el.style.transform = `translate3d(${(x - bf.w / 2).toFixed(1)}px, ${(y - bf.h * 0.92).toFixed(1)}px, 0) rotate(${bf.rot.toFixed(1)}deg)`;
    bf.wl.style.transform = `rotateY(${(-flap).toFixed(1)}deg)`;
    bf.wr.style.transform = `rotateY(${flap.toFixed(1)}deg)`;
  }

  /* ---------- 4. The lotus's scrambled name ----------
     The lotus in the bouquet holds no project. Its label is a jumble of glyphs that
     only sorts itself out while you rest on the flower, one letter at a time. */
  const NOTE = "thanks for stopping by";
  const JUMBLE = "#%&@*+=~/\\|<>{}[]";
  function initNote() {
    const empties = document.querySelectorAll(".bq__flower--empty");
    const lotus = empties[empties.length - 1], label = lotus && lotus.nextElementSibling;
    if (!label || !label.classList.contains("bq__num")) return false;
    label.classList.add("bq__num--note");
    const st = { n: 0, on: false, done: false, last: 0 };
    const jumble = () => JUMBLE[Math.floor(Math.random() * JUMBLE.length)];
    const draw = () => { label.textContent = NOTE.slice(0, st.n) + [...NOTE.slice(st.n)].map(c => (c === " " ? " " : jumble())).join("") + (st.done ? " ✿" : ""); };
    lotus.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") st.on = true; });
    lotus.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") st.on = false; });
    lotus.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") st.on = !st.on; }); // on touch, a tap starts it
    (function step(now) {
      requestAnimationFrame(step);
      if (now - st.last < (st.on ? 120 : 60)) return;
      st.last = now;
      if (st.on && st.n < NOTE.length) st.n++;
      else if (!st.on && st.n > 0 && !st.done) st.n--;
      if (st.n === NOTE.length && !st.done) { st.done = true; label.classList.add("is-read"); find("note"); }
      draw();
    })(0);
    return true;
  }
  (function waitForBouquet() { if (!initNote()) setTimeout(waitForBouquet, 500); })();

  /* ---------- 7. ↑ ↑ ↓ ↓: a curtain call ----------
     Every flower on screen bows once, in a wave from left to right. */
  const CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown"];
  let keys = [];
  function curtainCall() {
    const heads = [...document.querySelectorAll(".bloom__ascii, .fl__head")].filter(el => {
      const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0;
    });
    heads.forEach(el => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--bow-d", ((r.left + r.width / 2) / innerWidth * 0.7).toFixed(2) + "s");
      el.classList.remove("is-bowing"); void el.offsetWidth; el.classList.add("is-bowing");
      setTimeout(() => el.classList.remove("is-bowing"), 2600);
    });
    if (heads.length) find("bow");
  }
  addEventListener("keydown", e => {
    keys = [...keys, e.key].slice(-CODE.length);
    if (keys.join() !== CODE.join()) return;
    keys = []; curtainCall();
  });
  // on a phone: swipe up, up, down, down (quick flicks, within a few seconds)
  let sw = [], t0 = null;
  addEventListener("touchstart", e => { const t = e.touches[0]; t0 = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, t: performance.now() } : null; }, { passive: true });
  addEventListener("touchend", e => {
    if (!t0) return;
    const t = e.changedTouches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y, now = performance.now();
    if (Math.abs(dy) < 40 || Math.abs(dy) < Math.abs(dx) * 1.5 || now - t0.t > 1000) return;
    sw = [...sw.filter(s => now - s.t < 3500), { d: dy < 0 ? "ArrowUp" : "ArrowDown", t: now }].slice(-CODE.length);
    if (sw.map(s => s.d).join() === CODE.join()) { sw = []; setTimeout(curtainCall, 350); } // let the scroll settle first
  }, { passive: true });


  /* ---------- Night shift ----------
     Stay on the page for 3 minutes and night slowly falls. The only light left is a
     handful of fireflies; a few of them drift over to keep you company wherever your
     cursor is. Click (or tap) anywhere and morning comes back. */
  const NIGHT_AFTER = 180000;
  const night = { state: "day", k: 0, t0: performance.now(), flies: [], mx: -1e4, my: -1e4, done: false };
  const ncv = document.createElement("canvas");
  ncv.className = "night"; ncv.setAttribute("aria-hidden", "true");
  const nhint = document.createElement("p");
  nhint.className = "night__hint mono"; nhint.textContent = "click anywhere for morning";
  document.body.append(ncv, nhint);
  const nx = ncv.getContext("2d");
  function sizeNight() { ncv.width = innerWidth; ncv.height = innerHeight; }
  sizeNight(); addEventListener("resize", sizeNight);
  for (let i = 0; i < 18; i++) night.flies.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, a: Math.random() * 6.28, ph: Math.random() * 6.28, sp: 0.7 + Math.random() * 1.3, follow: i < 5 });
  addEventListener("pointermove", e => { night.mx = e.clientX; night.my = e.clientY; }, { passive: true });
  addEventListener("pointerdown", () => { if (night.state === "dusk" || night.state === "night") { night.since = performance.now() - (1 - night.k) * 2500; night.state = "dawn"; nhint.classList.remove("is-on"); } });
  window.akiraNight = () => { night.t0 = -Infinity; }; // for testing
  (function tickNight(now) {
    requestAnimationFrame(tickNight);
    if (night.state === "day") {
      if (!night.done && document.visibilityState === "visible" && now - night.t0 > NIGHT_AFTER) { night.state = "dusk"; night.since = now; }
      if (night.k <= 0.001) { if (ncv.style.opacity !== "0") ncv.style.opacity = 0; return; }
    }
    if (night.state === "dusk") {
      night.k = Math.min(1, (now - night.since) / 9000);
      if (night.k >= 1) { night.state = "night"; nhint.classList.add("is-on"); }
    } else if (night.state === "dawn") {
      night.k = Math.max(0, 1 - (now - night.since) / 2500);
      if (night.k <= 0) { night.state = "day"; night.done = true; find("night"); } // once per visit; the toast waits for morning
    }
    ncv.style.opacity = 1;
    const W = ncv.width, H = ncv.height, t = now / 1000;
    nx.globalCompositeOperation = "source-over";
    nx.clearRect(0, 0, W, H);
    nx.fillStyle = `rgba(3, 4, 9, ${(0.97 * night.k).toFixed(3)})`;
    nx.fillRect(0, 0, W, H);
    const hasMouse = night.mx > -1e3;
    for (const f of night.flies) {
      // wander; the followers drift toward the cursor and hover around it
      f.a += (Math.random() - 0.5) * 0.35;
      let vx = Math.cos(f.a) * f.sp * 0.6, vy = Math.sin(f.a) * f.sp * 0.45;
      if (f.follow && hasMouse) {
        const dx = night.mx + Math.cos(t * 0.7 + f.ph) * 70 - f.x, dy = night.my + Math.sin(t * 0.9 + f.ph) * 50 - f.y;
        vx += dx * 0.02; vy += dy * 0.02;
      }
      f.x += vx; f.y += vy;
      if (f.x < -40) f.x = W + 40; if (f.x > W + 40) f.x = -40; if (f.y < -40) f.y = H + 40; if (f.y > H + 40) f.y = -40;
      f.glow = Math.pow(0.5 + 0.5 * Math.sin(t * (1.2 + f.sp * 0.6) + f.ph), 2);
    }
    // each firefly lights up a little patch of the page around it
    nx.globalCompositeOperation = "destination-out";
    for (const f of night.flies) {
      const R = (f.follow ? 120 : 80) * (0.55 + 0.45 * f.glow);
      const g = nx.createRadialGradient(f.x, f.y, 0, f.x, f.y, R);
      g.addColorStop(0, `rgba(0,0,0,${0.85 * f.glow + 0.1})`); g.addColorStop(1, "rgba(0,0,0,0)");
      nx.fillStyle = g; nx.beginPath(); nx.arc(f.x, f.y, R, 0, 7); nx.fill();
    }
    // and the fireflies themselves
    nx.globalCompositeOperation = "source-over";
    for (const f of night.flies) {
      const a = night.k * (0.25 + 0.75 * f.glow);
      const g = nx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 14);
      g.addColorStop(0, `rgba(255, 246, 170, ${a})`); g.addColorStop(0.25, `rgba(220, 255, 120, ${a * 0.5})`); g.addColorStop(1, "rgba(200, 255, 100, 0)");
      nx.fillStyle = g; nx.beginPath(); nx.arc(f.x, f.y, 14, 0, 7); nx.fill();
    }
  })(0);

  /* ---------- A seed in the footer ----------
     Click the bare ground along the very bottom of the page to plant a seed. It
     grows into a tiny flower, and it's still there the next time you visit. */
  const foot = document.querySelector(".contact");
  if (foot) {
    const GKEY = "akira-garden", HEADS = ["@", "*", "o", "&", "%"], INKS = ["#ff9a6b", "#ffcf6b", "#f6a5c0", "#b9a6ff", "#f1f1ee"];
    let garden = [];
    try { garden = JSON.parse(localStorage.getItem(GKEY)) || []; } catch {}
    const ground = document.createElement("div");
    ground.className = "ground"; ground.dataset.cursor = "link";
    ground.setAttribute("role", "button"); ground.setAttribute("aria-label", "Plant a seed");
    (foot.querySelector(".foot__scene") || foot).append(ground); // along the bottom of the meadow
    const FRAMES = h => [["", "", "."], ["", "", "|"], ["", "|", "|"], ["", "|/", "|"], [".", "|/", "|"], [h, "|/", "|"]];
    function sprout(s, grow) {
      const el = document.createElement("pre");
      el.className = "sprout"; el.setAttribute("aria-hidden", "true");
      el.style.left = (s.x * 100).toFixed(2) + "%"; el.style.color = INKS[s.c];
      ground.append(el);
      const fr = FRAMES(HEADS[s.h]);
      if (!grow || reduce) { el.textContent = fr[fr.length - 1].join("\n"); return; }
      fr.forEach((f, i) => setTimeout(() => (el.textContent = f.join("\n")), i * 420));
    }
    garden.forEach(s => sprout(s, false));
    ground.addEventListener("click", e => {
      const r = ground.getBoundingClientRect();
      const s = { x: Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width)), h: Math.floor(Math.random() * HEADS.length), c: Math.floor(Math.random() * INKS.length) };
      garden.push(s);
      if (garden.length > 12) { garden.shift(); ground.querySelector(".sprout")?.remove(); } // room for a dozen
      try { localStorage.setItem(GKEY, JSON.stringify(garden)); } catch {}
      sprout(s, true);
      find("seed");
    });
  }

  window.akiraButterfly = () => { bf.last = -Infinity; }; // for testing: makes it come now
  requestAnimationFrame(tick);
})();

/* ---------- The back door to the lab ----------
   Click the name in the menu five times in a row and you're taken to the lab:
   the version of this site I'm working on next. Each click knocks a little harder. */
(() => {
  const mark = document.querySelector(".nav__mark");
  if (!mark) return;
  let n = 0, last = 0;
  mark.addEventListener("click", e => {
    const now = performance.now();
    n = now - last < 1200 ? n + 1 : 1;
    last = now;
    if (n > 1) e.preventDefault(); // the first click still goes back to the top
    mark.style.setProperty("--knock", n);
    mark.classList.remove("is-knocked"); void mark.offsetWidth; mark.classList.add("is-knocked");
    if (n < 5) return;
    n = 0;
    document.documentElement.classList.add("is-to-lab");
    setTimeout(() => { location.href = "portfolio-lab/"; }, reduce ? 0 : 700);
  });
})();
