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
    setImage(card.querySelector(".card-image"), item.cardImage || item.image);
    card.querySelector(".tagline").textContent = item.tagline || "";
    card.querySelector("h3").textContent = item.title;
    card.querySelector(".blurb").textContent = item.blurb;
    grid.appendChild(card);
  });
});

// ---------- Hobbies: listed on the home page, no detail pages ----------
// Featured hobbies open in place (a dropdown) instead of going to a new page.
const hobbyList = document.getElementById("hobby-list");
if (hobbyList) {
  const mk = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  // Plain text with *italic*, built as DOM nodes
  const para = (text) => {
    const p = mk("p");
    text.split(/\*(.+?)\*/).forEach((part, i) => {
      p.appendChild(i % 2 ? mk("em", "", part) : document.createTextNode(part));
    });
    return p;
  };
  const statBox = (stat) => {
    const st = mk("div", "hobby-stat");
    st.append(mk("strong", "", stat.value), mk("span", "", stat.label));
    return st;
  };
  const block = (b) => {
    if (typeof b === "string") return para(b);
    const wrap = mk("div", "hobby-media");
    if (b.title) wrap.appendChild(mk("h4", "", b.title));
    const grid = mk("div", b.videos ? "hobby-grid videos" : "hobby-grid photos");
    (b.videos || []).forEach((v) => {
      const fig = mk("figure");
      const vid = mk("video");
      vid.controls = true; vid.muted = true; vid.playsInline = true; vid.preload = "none";
      if (v.poster) vid.poster = v.poster;
      vid.src = v.src;
      vid.setAttribute("aria-label", v.caption || "");
      fig.append(vid, mk("figcaption", "", v.caption));
      grid.appendChild(fig);
    });
    (b.photos || []).forEach((ph) => {
      const fig = mk("figure");
      const img = mk("img");
      img.src = ph.src; img.alt = ph.caption || ""; img.loading = "lazy";
      img.tabIndex = 0;
      fig.append(img, mk("figcaption", "", ph.caption));
      grid.appendChild(fig);
    });
    wrap.appendChild(grid);
    return wrap;
  };

  (CONTENT.hobbies || []).forEach((h) => {
    const li = mk("li", h.featured ? "hobby featured reveal" : "hobby reveal");
    if (h.featured) {
      const det = mk("details");
      const sum = mk("summary");
      const head = mk("div", "hobby-head");
      head.appendChild(mk("h3", "", h.name));
      if (h.teaser) head.appendChild(mk("p", "teaser", h.teaser));
      head.appendChild(mk("span", "hobby-toggle", ""));
      sum.appendChild(head);
      if (h.stat) sum.appendChild(statBox(h.stat));
      det.appendChild(sum);
      const body = mk("div", "hobby-body");
      if (h.link) {
        const a = mk("a", "hobby-link", h.link.label + " ↗");
        a.href = h.link.url; a.target = "_blank"; a.rel = "noopener";
        body.appendChild(a);
      }
      (h.body || []).forEach((b) => body.appendChild(block(b)));
      det.appendChild(body);
      det.addEventListener("toggle", () => {
        if (!det.open) det.querySelectorAll("video").forEach((v) => v.pause());
        if (typeof buildThread === "function") buildThread();
      });
      li.appendChild(det);
    } else {
      li.appendChild(mk("h3", "", h.name));
      const main = mk("div", "hobby-main");
      (h.body || []).forEach((b) => main.appendChild(block(b)));
      li.appendChild(main);
      if (h.stat) li.appendChild(statBox(h.stat));
    }
    hobbyList.appendChild(li);
  });

  // Click a food photo to see it large
  const box = mk("div", "lightbox");
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Enlarged photo");
  const shut = mk("button", "lightbox-close", "×");
  shut.setAttribute("aria-label", "Close");
  const stage = mk("div", "lightbox-stage");
  const cap = mk("p", "lightbox-cap");
  box.append(shut, stage, cap);
  document.body.appendChild(box);
  const close = () => { box.classList.remove("open"); document.body.classList.remove("no-scroll"); stage.textContent = ""; };
  box.addEventListener("click", (e) => { if (e.target === box || e.target === stage) close(); });
  shut.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) close(); });
  hobbyList.querySelectorAll(".photos img").forEach((img) => {
    img.classList.add("zoomable");
    const go = () => {
      const big = mk("img"); big.src = img.src; big.alt = img.alt;
      stage.textContent = ""; stage.appendChild(big);
      cap.textContent = img.alt;
      box.classList.add("open"); document.body.classList.add("no-scroll"); shut.focus();
    };
    img.addEventListener("click", go);
    img.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  });
}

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
  // Swing back and forth in evenly spaced arcs until reaching `end`
  const swingTo = (end) => {
    const n = Math.max(1, Math.round((end - y) / step));
    const seg = (end - y) / n;
    for (let i = 0; i < n; i++) {
      const ny = y + seg;
      const nx = toRight ? right : left;
      d += ` C ${x} ${y + (ny - y) * 0.55}, ${nx} ${ny - (ny - y) * 0.55}, ${nx} ${ny}`;
      x = nx; y = ny; toRight = !toRight;
    }
  };

  // Hobbies: instead of crossing the text, the line draws the rule under
  // the "Hobbies" heading, then runs quietly down the side margin.
  const hob = !itemPage && document.getElementById("hobbies");
  if (hob) {
    // Page positions from offsetTop, which ignores the fade-in slide
    const pageTop = (el) => { let t = 0; for (; el; el = el.offsetParent) t += el.offsetTop; return t; };
    const headEl = hob.querySelector(".section-head");
    const listEl = document.getElementById("hobby-list");
    const box = headEl.getBoundingClientRect();
    const hy = pageTop(headEl) + headEl.offsetHeight - 0.5;   // the heading's underline
    const L = box.left, R = box.right;
    const endY = pageTop(listEl) + listEl.offsetHeight - 40;
    swingTo(hy - 320);
    const fromLeft = x < w / 2;
    const a = fromLeft ? L : R, b = fromLeft ? R : L;
    const gx = fromLeft ? R + (w - R) / 2 : L / 2;  // middle of the side margin
    const dir = fromLeft ? 1 : -1;
    d += ` C ${x} ${y + (hy - y) * 0.7}, ${a - dir * 90} ${hy}, ${a} ${hy}`;
    d += ` L ${b} ${hy}`;
    d += ` C ${b + (gx - b) * 0.9} ${hy}, ${gx} ${hy + 30}, ${gx} ${hy + 110}`;
    d += ` L ${gx} ${endY}`;
    x = gx; y = endY; toRight = !fromLeft;
  }
  swingTo(h - 120);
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
