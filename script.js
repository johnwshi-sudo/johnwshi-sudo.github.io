// ---------- Home page: build the cards from content.js ----------
function setImage(el, src, stat) {
  if (src) {
    el.style.backgroundImage = `url("${src}")`;
    el.textContent = "";
  } else if (stat) {
    // No photo yet: show the hobby's number instead of an empty box
    el.classList.add("stat");
    el.textContent = "";
    const v = document.createElement("strong");
    v.textContent = stat.value;
    const l = document.createElement("span");
    l.textContent = stat.label;
    el.append(v, l);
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
    setImage(card.querySelector(".card-image"), item.image, item.stat);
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

function buildThread() {
  if (!svg) return;
  const w = document.documentElement.clientWidth;
  const h = document.documentElement.scrollHeight;
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

  // Swing left and right down the page, mostly in the side margins.
  // On detail pages the line stays in the right margin so it never crosses the text.
  const itemPage = document.body.classList.contains("item-page");
  if (itemPage && w < 1100) { svg.style.display = "none"; return; }
  svg.style.display = "";
  const left = itemPage ? w * 0.86 : (w < 700 ? w * 0.06 : w * 0.1);
  const right = itemPage ? w * 0.96 : (w < 700 ? w * 0.94 : w * 0.9);
  const step = 900;
  let x = right, y = 90;
  let d = `M ${x} ${y}`;
  let toRight = false;
  while (y < h - 200) {
    const ny = Math.min(y + step, h - 120);
    const nx = toRight ? right : left;
    d += ` C ${x} ${y + (ny - y) * 0.55}, ${nx} ${ny - (ny - y) * 0.55}, ${nx} ${ny}`;
    x = nx; y = ny; toRight = !toRight;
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
