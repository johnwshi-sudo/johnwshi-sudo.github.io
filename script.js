// ---------- Home page: build the cards from content.js ----------
function setImage(el, src) {
  if (src) {
    el.style.backgroundImage = `url("${src}")`;
    el.textContent = "";
  } else {
    el.style.backgroundImage = "";
    el.textContent = "Image";
  }
}

document.querySelectorAll("[data-list]").forEach((grid) => {
  (CONTENT[grid.dataset.list] || []).forEach((item) => {
    const card = document.createElement("a");
    card.className = "card reveal";
    card.href = `item.html?id=${encodeURIComponent(item.id)}`;
    card.innerHTML = `
      <div class="card-image"></div>
      <div class="card-body">
        <p class="tagline"></p>
        <h3></h3>
        <p class="blurb"></p>
        <span class="more">Read more <span aria-hidden="true">→</span></span>
      </div>`;
    setImage(card.querySelector(".card-image"), item.image);
    card.querySelector(".tagline").textContent = item.tagline || "";
    card.querySelector("h3").textContent = item.title;
    card.querySelector(".blurb").textContent = item.blurb;
    grid.appendChild(card);
  });
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Fade cards and headings in as they enter the screen ----------
document.querySelectorAll(".section-head").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- The curved line that follows your scroll ----------
const svg = document.getElementById("thread");
const path = document.getElementById("thread-path");
let samples = [];   // [{y, len}] so we can map a scroll position to a length along the curve
let total = 0;

// Small repeatable "random" numbers, so the line has the same shape on every visit
function wobble(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Smooth curve through a list of points (Catmull-Rom turned into cubic Béziers)
function smoothPath(pts) {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const dy = (p2[1] - p1[1]) / 3;
    // Points marked as anchors leave and arrive straight down, so the long
    // swings between sections stay soft instead of overshooting
    const c1 = p1[2] ? [p1[0], p1[1] + dy] : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = p2[2] ? [p2[0], p2[1] - dy] : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

// Home page: the line winds down the side margins next to each block of content,
// so cards never cover it, and only swings across the page in the open space
// between sections.
function homeThread(w, h) {
  const main = document.querySelector("main");
  const mr = main.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle(main).paddingLeft) || 0;
  const contentL = mr.left + pad;
  const contentR = mr.right - pad;
  const sy = window.scrollY;
  const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + sy, bottom: r.bottom + sy }; };

  // Each block the line has to go around, top to bottom
  const blocks = [];
  const intro = document.querySelector(".intro");
  if (intro) blocks.push(box(intro));
  document.querySelectorAll("main > .section").forEach((sec) => {
    const head = sec.querySelector(".section-head");
    const last = sec.lastElementChild;
    if (head && last) blocks.push({ top: box(head).top, bottom: box(last).bottom });
  });
  if (!blocks.length) return null;

  // Where the line sits in each margin, and how far it can wiggle
  const gutterL = contentL, gutterR = w - contentR;
  const xL = Math.max(gutterL * 0.5, 6), xR = w - Math.max(gutterR * 0.5, 6);
  const ampL = Math.min(gutterL * 0.3, 42), ampR = Math.min(gutterR * 0.3, 42);

  const pts = [];
  blocks.forEach((b, i) => {
    const right = i % 2 === 0;          // start on the right, next to the photo
    const cx = right ? xR : xL;
    const amp = right ? ampR : ampL;
    const top = i === 0 ? Math.min(b.top, 110) : b.top - 10;
    const bottom = b.bottom + 10;
    const span = bottom - top;
    const waves = Math.max(1, Math.round(span / (300 + wobble(i) * 140)));
    const steps = waves * 4;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      // squiggle that eases in and out at the ends of the block, with uneven bumps
      const env = Math.sin(Math.PI * t);
      const bump = 0.65 + 0.55 * wobble(i * 31 + Math.floor(k / 2));
      const swing = Math.sin(t * waves * 2 * Math.PI) * amp * bump * (0.35 + 0.65 * env);
      pts.push([cx + (right ? -1 : 1) * swing, top + span * t, k === 0 || k === steps]);
    }
  });

  // Run off the bottom of the page
  const last = pts[pts.length - 1];
  pts.push([last[0], Math.min(h - 40, last[1] + 80)]);

  // Between blocks there are two neighbouring points (end of one block, start of
  // the next) on opposite sides; the smoothing turns that into one long, soft S.
  return smoothPath(pts);
}

function buildThread() {
  if (!svg) return;
  const w = document.documentElement.clientWidth;
  const h = document.documentElement.scrollHeight;
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

  const itemPage = document.body.classList.contains("item-page");
  if (itemPage && w < 1100) { svg.style.display = "none"; return; }
  svg.style.display = "";

  let d;
  if (!itemPage) {
    d = homeThread(w, h);
  }
  if (!d) {
    // Detail pages: the line stays in the right margin so it never crosses the text.
    const left = w * 0.86, right = w * 0.96;
    const step = 900;
    let x = right, y = 90;
    d = `M ${x} ${y}`;
    let toRight = false;
    while (y < h - 200) {
      const ny = Math.min(y + step, h - 120);
      const nx = toRight ? right : left;
      d += ` C ${x} ${y + (ny - y) * 0.55}, ${nx} ${ny - (ny - y) * 0.55}, ${nx} ${ny}`;
      x = nx; y = ny; toRight = !toRight;
    }
  }
  path.setAttribute("d", d);

  total = path.getTotalLength();
  path.style.strokeDasharray = total;
  samples = [];
  for (let len = 0; len <= total; len += 20) {
    samples.push({ y: path.getPointAtLength(len).y, len });
  }
  drawThread();
}

function drawThread() {
  if (!total) return;
  const target = window.scrollY + window.innerHeight * 0.7;
  let len = 0;
  for (const s of samples) { if (s.y <= target) len = s.len; else break; }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) len = total;
  path.style.strokeDashoffset = total - len;
}

window.addEventListener("scroll", () => requestAnimationFrame(drawThread), { passive: true });
if (!svg) { /* no line on this page */ }
let resizeTimer;
window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(buildThread, 150); });
window.addEventListener("load", buildThread);
document.fonts && document.fonts.ready.then(buildThread);
