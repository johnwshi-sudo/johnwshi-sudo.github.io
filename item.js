// Builds a detail page from content.js, based on ?id= in the address.
(function () {
  const id = new URLSearchParams(location.search).get("id");
  const groups = [
    ["projects", "Projects"],
    ["experiences", "Experience"],
    ["hobbies", "Hobbies"],
  ];

  let item = null, group = null, list = [];
  if (id === STORY.id) {
    item = STORY;
  } else {
    for (const [key] of groups) {
      const found = (CONTENT[key] || []).find((x) => x.id === id);
      if (found) { item = found; group = key; list = CONTENT[key]; break; }
    }
  }

  const $ = (sel) => document.getElementById(sel);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  if (!item) {
    $("item-title").textContent = "Page not found";
    $("item-blurb").textContent = "This page doesn’t exist. Head back to the home page.";
    return;
  }

  document.title = `${item.title} · John Shi`;
  $("back").href = group ? `index.html#${group}` : "index.html";
  $("back").textContent = group ? `← ${groups.find((g) => g[0] === group)[1]}` : "← Home";
  $("item-tagline").textContent = item.tagline || "";
  $("item-title").textContent = item.title;
  $("item-blurb").textContent = item.summary || item.blurb || "";

  // Facts (dates, role, tools)
  const facts = $("item-facts");
  (item.facts || []).forEach(([k, v]) => {
    const row = el("div");
    row.appendChild(el("dt", "", k));
    row.appendChild(el("dd", "", v));
    facts.appendChild(row);
  });
  if (!facts.children.length) facts.remove();

  // Links
  const links = $("item-links");
  (item.links || []).forEach((l) => {
    const a = el("a", "", l.label + " ↗");
    a.href = l.url; a.target = "_blank"; a.rel = "noopener";
    links.appendChild(a);
  });
  if (!links.children.length) links.remove();

  // Cover image (empty box if missing, except on the story page)
  const hero = $("item-hero");
  if (item.image) {
    const img = el("img"); img.src = item.image; img.alt = item.title;
    hero.appendChild(img);
  } else if (group) {
    hero.classList.add("empty");
    hero.textContent = "Image";
  } else {
    hero.remove();
  }

  // Write-up
  const body = $("item-body");
  (item.sections || []).forEach((s) => {
    const sec = el("section");
    if (s.h) sec.appendChild(el("h2", "", s.h));
    (s.body || []).forEach((b) => {
      if (typeof b === "string") sec.appendChild(el("p", "", b));
      else if (b.list) {
        const ul = el("ul");
        b.list.forEach((li) => ul.appendChild(el("li", "", li)));
        sec.appendChild(ul);
      }
    });
    body.appendChild(sec);
  });

  // 3D models
  if (item.models && item.models.length) {
    const wrap = el("div", "models");
    const viewer = el("div", "model-viewer");
    const tabs = el("div", "model-tabs");
    item.models.forEach((m, i) => {
      const b = el("button", i === 0 ? "active" : "", m.label);
      b.dataset.src = m.src;
      tabs.appendChild(b);
    });
    wrap.appendChild(viewer);
    wrap.appendChild(tabs);
    body.appendChild(wrap);
    window.__MODEL_VIEWER__ = { viewer, tabs };
    const s = document.createElement("script");
    s.type = "module"; s.src = "stl-viewer.js";
    document.body.appendChild(s);
  }

  // Video and gallery
  const media = $("item-media");
  // Hide a video whose file isn't uploaded yet instead of showing a broken player
  const dropIfMissing = (v, box) => v.addEventListener("error", () => {
    box.remove();
    if (!media.children.length) media.remove();
  });
  if (item.video) {
    const v = el("video");
    v.controls = true; v.muted = true; v.playsInline = true; v.preload = "metadata";
    dropIfMissing(v, v);
    v.src = item.video;
    media.appendChild(v);
  }
  (item.gallery || []).forEach((g) => {
    const fig = el("figure");
    if (g.video) {
      const v = el("video");
      v.controls = true; v.muted = true; v.playsInline = true; v.preload = "metadata";
      dropIfMissing(v, fig);
      v.src = g.video;
      fig.appendChild(v);
    } else {
      const img = el("img"); img.src = g.src; img.alt = g.caption || ""; img.loading = "lazy";
      fig.appendChild(img);
    }
    if (g.caption) fig.appendChild(el("figcaption", "", g.caption));
    media.appendChild(fig);
  });
  if (!media.children.length) media.remove();

  // Previous / next in the same section
  const next = $("next");
  if (group && list.length > 1) {
    const i = list.indexOf(item);
    const prev = list[(i - 1 + list.length) % list.length];
    const nxt = list[(i + 1) % list.length];
    const mk = (x, label, cls) => {
      const a = el("a", cls);
      a.href = `item.html?id=${encodeURIComponent(x.id)}`;
      a.appendChild(el("span", "", label));
      a.appendChild(el("strong", "", x.title));
      return a;
    };
    next.appendChild(mk(prev, "← Previous", "prev"));
    next.appendChild(mk(nxt, "Next →", "nxt"));
  } else {
    next.remove();
  }
})();
