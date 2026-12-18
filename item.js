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

  // Text with a little markup: __key phrase__ (underlined for skimmers),
  // **bold**, and [label](url) links. Built as DOM nodes, never innerHTML.
  const rich = (tag, text) => {
    const node = el(tag);
    const re = /__(.+?)__|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) node.appendChild(document.createTextNode(text.slice(last, m.index)));
      if (m[1] !== undefined) node.appendChild(el("span", "key", m[1]));
      else if (m[2] !== undefined) node.appendChild(el("strong", "", m[2]));
      else {
        const a = el("a", "", m[3]); a.href = m[4];
        if (/^https?:/.test(m[4]) || /\.(pdf|xlsx)$/i.test(m[4])) { a.target = "_blank"; a.rel = "noopener"; }
        node.appendChild(a);
      }
      last = re.lastIndex;
    }
    if (last < text.length) node.appendChild(document.createTextNode(text.slice(last)));
    return node;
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
    const a = el("a", l.download ? "dl" : "", l.label + (l.download ? " ↓" : " ↗"));
    a.href = l.url; a.target = "_blank"; a.rel = "noopener";
    if (l.download) a.setAttribute("download", "");
    links.appendChild(a);
  });
  if (!links.children.length) links.remove();

  // Cover image (empty box if missing, except on the story page)
  const hero = $("item-hero");
  if (item.image) {
    const img = el("img"); img.src = item.image; img.alt = item.imageCaption || item.title;
    hero.appendChild(img);
    if (item.imageCaption) { hero.classList.add("has-cap"); hero.after(el("p", "hero-cap", item.imageCaption)); }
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
      if (typeof b === "string") sec.appendChild(rich("p", b));
      else if (b.h3) sec.appendChild(el("h3", "", b.h3));
      else if (b.list) {
        const ul = el("ul");
        b.list.forEach((li) => ul.appendChild(rich("li", li)));
        sec.appendChild(ul);
      } else if (b.table) {
        // { table: { caption, head: [...], rows: [[...], ...], note, wrap } }
        // wrap: true for tables of sentences (text wraps, left-aligned)
        const t = b.table;
        const fig = el("figure", t.wrap ? "data-table wrap" : "data-table");
        const scroll = el("div", "table-scroll");
        const table = el("table");
        if (t.head) {
          const tr = el("tr");
          t.head.forEach((c) => tr.appendChild(rich("th", String(c))));
          table.appendChild(el("thead")).appendChild(tr);
        }
        const tbody = el("tbody");
        t.rows.forEach((r) => {
          const tr = el("tr");
          r.forEach((c, i) => tr.appendChild(rich(i === 0 && t.rowHead ? "th" : "td", String(c))));
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        scroll.appendChild(table);
        if (t.caption) fig.appendChild(rich("figcaption", t.caption));
        fig.appendChild(scroll);
        if (t.note) fig.appendChild(rich("p", t.note)).className = "table-note";
        sec.appendChild(fig);
      } else if (b.img || b.imgs) {
        // { img, caption } or { imgs: [{ src, caption }, ...], caption }
        const fig = el("figure", (b.imgs ? "inline-fig pair" : "inline-fig") + (b.whole ? " whole" : ""));
        (b.imgs || [{ src: b.img, alt: b.caption }]).forEach((g) => {
          const box = el("div", "fig-img");
          const img = el("img"); img.src = g.src; img.alt = g.alt || g.caption || b.caption || ""; img.loading = "lazy";
          box.appendChild(img);
          if (b.imgs && g.caption) box.appendChild(el("span", "", g.caption));
          fig.appendChild(box);
        });
        if (b.caption) fig.appendChild(rich("figcaption", b.caption));
        sec.appendChild(fig);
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
    const w = v.closest(".zoom-wrap");
    if (box === v && w) w.remove(); else box.remove();
    if (!media.children.length) media.remove();
  });
  if (item.video) {
    const v = el("video");
    v.controls = true; v.muted = true; v.playsInline = true; v.preload = "metadata";
    if (item.videoCaption) v.setAttribute("aria-label", item.videoCaption);
    media.appendChild(v);
    if (item.videoCaption) {
      const vc = el("p", "video-cap", item.videoCaption);
      media.appendChild(vc);
      v.addEventListener("error", () => vc.remove());
    }
    if (item.videoPoster) v.poster = item.videoPoster;
    if (item.videoCaptions) {
      // WebVTT captions, shown by default since the video plays muted
      const t = el("track");
      t.kind = "captions"; t.srclang = "en"; t.label = "English"; t.src = item.videoCaptions; t.default = true;
      v.appendChild(t);
    }
    dropIfMissing(v, v);
    v.src = item.video;
  }
  if (item.youtube) {
    // { id, caption } embedded with YouTube's privacy-enhanced player
    const f = el("figure", "yt");
    const frame = el("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtube.id)}`;
    frame.title = item.youtube.caption || item.title;
    frame.loading = "lazy";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    f.appendChild(frame);
    if (item.youtube.caption) f.appendChild(el("figcaption", "", item.youtube.caption));
    media.appendChild(f);
  }
  (item.gallery || []).forEach((g) => {
    const fig = el("figure");
    if (g.video) {
      const v = el("video");
      v.controls = true; v.muted = !g.audio; v.playsInline = true; v.preload = "metadata";
      if (g.poster) v.poster = g.poster;
      if (g.caption) v.setAttribute("aria-label", g.caption);
      dropIfMissing(v, fig);
      v.src = g.video;
      fig.appendChild(v);
    } else {
      const img = el("img"); img.src = g.src; img.alt = g.caption || ""; img.loading = "lazy";
      if (g.whole) img.className = "whole";   // show the whole picture, no crop
      fig.appendChild(img);
    }
    if (g.caption) fig.appendChild(el("figcaption", "", g.caption));
    media.appendChild(fig);
  });
  if (!media.children.length) media.remove();

  // Click-to-zoom: every photo, figure and video on the page opens large
  const box = el("div", "lightbox");
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Enlarged view");
  const shut = el("button", "lightbox-close", "×");
  shut.setAttribute("aria-label", "Close");
  const stage = el("div", "lightbox-stage");
  const cap = el("p", "lightbox-cap");
  box.append(shut, stage, cap);
  document.body.appendChild(box);
  let lastFocus = null;
  const closeBox = () => {
    box.classList.remove("open");
    document.body.classList.remove("no-scroll");
    stage.querySelectorAll("video").forEach((v) => v.pause());
    stage.textContent = "";
    if (lastFocus) lastFocus.focus();
  };
  const openBox = (node, caption) => {
    lastFocus = document.activeElement;
    stage.textContent = "";
    stage.appendChild(node);
    cap.textContent = caption || "";
    box.classList.add("open");
    document.body.classList.add("no-scroll");
    shut.focus();
  };
  box.addEventListener("click", (e) => { if (e.target === box || e.target === stage) closeBox(); });
  shut.addEventListener("click", closeBox);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) closeBox(); });

  const captionFor = (node) => {
    if (node.tagName === "VIDEO" && node.getAttribute("aria-label")) return node.getAttribute("aria-label");
    const fig = node.closest("figure, .fig-img");
    const c = fig && fig.querySelector("figcaption, span");
    return (c && c.textContent) || node.alt || "";
  };
  document.querySelectorAll(".item-hero img, .item-body img, .item-media img").forEach((img) => {
    img.classList.add("zoomable");
    img.tabIndex = 0;
    const go = () => {
      const big = el("img"); big.src = img.currentSrc || img.src; big.alt = img.alt;
      openBox(big, captionFor(img));
    };
    img.addEventListener("click", go);
    img.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  });
  document.querySelectorAll(".item-media video").forEach((v) => {
    const wrap = el("div", v.parentElement === media ? "zoom-wrap full" : "zoom-wrap");
    v.replaceWith(wrap);
    wrap.appendChild(v);
    const b = el("button", "zoom-btn", "⤢ Enlarge");
    b.setAttribute("aria-label", "Enlarge video");
    b.addEventListener("click", () => {
      const big = el("video");
      big.src = v.currentSrc || v.src; big.controls = true; big.muted = v.muted; big.playsInline = true;
      v.querySelectorAll("track").forEach((t) => big.appendChild(t.cloneNode()));
      big.currentTime = v.currentTime;
      v.pause();
      openBox(big, captionFor(v));
      big.play().catch(() => {});
    });
    wrap.appendChild(b);
  });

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
