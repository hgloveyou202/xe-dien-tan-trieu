(() => {
  "use strict";
  const SLUG = new URLSearchParams(location.search).get("xe");
  const D = window.XE?.[SLUG];
  if (!D) { location.replace("index.html"); return; }
  const S = window.STORE || {};
  D.contact = { ...S.contact, ...D.contact };
  D.gallery ||= []; D.features ||= []; D.highlights ||= []; D.specs ||= []; D.colors ||= []; D.documents ||= [];
  D.hero ||= D.colors[0]?.image || D.gallery[0]?.src;
  const PLACEHOLDER = "assets/e-bike/placeholder.svg";
  const GAL = window.GALLERY?.[SLUG] || []; // danh sách ảnh do tools/tao-thu-vien.py tạo
  const altOf = (g, i) => g.alt ? `${D.brand} ${D.model}: ${g.alt}` : `${D.brand} ${D.model}, ảnh ${i + 1}`;
  // Chia ảnh vào 2 cột theo thứ tự: mỗi ảnh vào cột đang thấp hơn -> đọc gần như từng hàng từ trái sang phải
  function galleryColumns() {
    const cols = [[], []], h = [0, 0];
    GAL.forEach((g, i) => { const k = h[0] <= h[1] ? 0 : 1; cols[k].push({ g, i }); h[k] += g.h / g.w; });
    return cols;
  }
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n, d = 0) => n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });

  document.documentElement.style.setProperty("--accent", D.accent || S.accent || "#2747C8");
  document.title = `${D.brand} ${D.model} — Brochure`;
  $(".brand-name").innerHTML = `<b>${esc(D.brand)}</b> ${esc(D.model)}`;

  const ICONS = {
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    seat: '<path d="M7 3h5l1 10H8z"/><path d="M6 13h11l1 4H7zM9 17v4M16 17v4"/>',
    light: '<path d="M9 6h4a6 6 0 0 1 0 12H9z"/><path d="M5 8H2M5 12H2M5 16H2"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M4.2 16.5l5.2-3M19.8 16.5l-5.2-3"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 12a3 3 0 0 1 3-3M7 15a6 6 0 0 1 6-6"/>',
    box: '<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>',
    drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
    gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.bolt}</svg>`;
  // Ảnh chưa tách nền (không nằm trong thư mục tach-nen/) được đóng khung thay vì đặt lên sàn
  const framed = (src) => !!src && !/\/tach-nen\/|placeholder\.svg$/.test(src);
  const car = (src, alt, cls = "", vt = "") =>
    `<figure class="car ${cls}${framed(src) ? " framed" : ""}" data-car><img src="${esc(src || PLACEHOLDER)}" alt="${esc(alt)}" decoding="async"${vt ? ` style="view-transition-name:${vt}"` : ""}></figure>`;
  const carName = `${D.brand} ${D.model}`;
  const contactBlock = (c) => window.renderContact(c, esc);
  // Giá bán: một hoặc nhiều lựa chọn (vd. ắc quy hoặc pin lithium)
  const swapIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>';
  let priceIdx = 0;
  const priceOpt = (p) => `<b>${esc(p.value)}</b>${p.note ? `<span>${esc(p.note)}</span>` : ""}`;
  const switchLabel = (i) => `Xem giá ${D.prices[(i + 1) % D.prices.length].label || "khác"}`;
  const priceBlock = () => D.prices?.length > 1
    ? `<div class="prices switchable" data-rise>
        <div class="price-opt" aria-live="polite">${priceOpt(D.prices[0])}</div>
        <button class="price-switch" type="button" data-price-switch>${swapIcon}<span>${esc(switchLabel(0))}</span></button>
      </div>`
    : D.prices?.length
    ? `<div class="prices" data-rise><div class="price-opt">${priceOpt(D.prices[0])}</div></div>`
    : `<div class="prices" data-rise><div class="price-opt"><b>Giá liên hệ</b><span>Gọi cửa hàng để biết giá mới nhất</span></div></div>`;

  /* ---------- Pages ---------- */
  const PAGES = [
    { id: "bia", title: "Bìa", cls: "cover", html: () => `
      <div class="page-inner">
        <h1 class="cover-name" data-rise><small>${esc([D.brand, D.year].filter(Boolean).join(" "))}</small><span class="fit">${esc(D.model)}</span></h1>
        ${car(D.hero, carName, "", "xe-" + SLUG)}
        <div class="cover-foot">
          <div class="cover-info">
            <p class="lead" data-rise>${esc(D.tagline)}</p>
            ${priceBlock()}
          </div>
          <div class="actions" data-rise>
            <button class="btn" type="button" data-go="thong-so">Xem thông số</button>
            <button class="btn ghost" type="button" data-go="lien-he">Hỏi giá và lịch chạy thử</button>
          </div>
        </div>
      </div>` },

    { id: "thiet-ke", title: "Thiết kế", when: () => D.gallery.length && D.design, html: () => `
      <div class="page-inner split">
        <div>
          <h2 class="page-title" data-rise>${esc(D.design.title)}</h2>
          <p class="lead" data-rise>${esc(D.design.text)}</p>
          <div class="thumbs" data-rise data-noswipe role="group" aria-label="Chọn góc ảnh">
            ${D.gallery.map((g, i) => `
              <button class="thumb" type="button" data-shot="${i}" aria-pressed="${i === 0}">
                <img src="${esc(g.src)}" alt="" loading="lazy">${esc(g.label)}
              </button>`).join("")}
          </div>
        </div>
        <div class="gallery-view">${car(D.gallery[0]?.src, `${carName} — ${D.gallery[0]?.label || ""}`)}</div>
      </div>` },

    { id: "tinh-nang", title: "Tính năng", when: () => D.features.length, html: () => `
      <div class="page-inner">
        <h2 class="page-title" data-rise>Trang bị đi kèm</h2>
        ${D.features.some((f) => f.image) ? `
        <ul class="feature-cards" style="--n:${D.features.length}">
          ${D.features.map((f) => `
            <li class="fcard" data-rise>
              <div class="fcard-media">${f.image
                ? `<img src="${esc(f.image)}" alt="${esc(f.title)}" loading="lazy" decoding="async">`
                : `<span class="fcard-icon">${icon(f.icon)}</span>`}</div>
              <div class="fcard-body"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>
            </li>`).join("")}
        </ul>` : `
        <ul class="features">
          ${D.features.map((f) => `
            <li class="feature" data-rise>
              <span class="feature-icon">${icon(f.icon)}</span>
              <div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>
            </li>`).join("")}
        </ul>
        <div class="features-car">${car(D.hero, carName)}</div>`}
      </div>` },

    { id: "van-hanh", title: "Vận hành", cls: "perf", when: () => D.highlights.length, html: () => `
      <div class="page-inner">
        <h2 class="page-title" data-rise>Những con số khi vặn ga</h2>
        <div class="stats" style="--n:${Math.min(4, Math.max(2, D.highlights.length))}">
          ${D.highlights.map((h) => `
            <div class="stat" data-rise>
              <div><span class="stat-num" data-count="${h.value}" data-dec="${h.decimals || 0}">${fmt(h.value, h.decimals)}</span><span class="stat-unit">${esc(h.unit)}</span></div>
              <p>${esc(h.label)}</p>
            </div>`).join("")}
        </div>
        ${car(D.hero, carName)}
      </div>` },

    { id: "thong-so", title: "Thông số", when: () => D.specs.length, html: () => `
      <div class="page-inner">
        <h2 class="page-title" data-rise>Thông số kỹ thuật</h2>
        <div class="specs">
          ${D.specs.map((g) => `
            <section class="spec-group" data-rise>
              <h3>${esc(g.group)}</h3>
              <dl>${g.rows.map(([k, v]) => `<div class="spec-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
            </section>`).join("")}
        </div>
        ${D.documents?.length ? `
        <div class="docs" data-rise>
          ${D.documents.map((d) => `
            <a class="doc" href="${esc(d.file)}" download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M12 11v6M9 14l3 3 3-3"/></svg>
              <div><span>${esc(d.title)}</span><small>Tải về, ${esc(d.size)}</small></div>
            </a>`).join("")}
        </div>` : ""}
      </div>` },

    { id: "mau-sac", title: "Màu sắc", cls: "colors", when: () => D.colors.length, html: () => `
      <div class="page-inner">
        <h2 class="page-title" data-rise>${D.colors.length > 1 ? `${D.colors.length} màu để chọn` : "Màu xe"}</h2>
        ${D.colors.length > 1 ? '<p class="lead" data-rise>Chọn một màu để xem xe.</p>' : ""}
        ${car(D.colors[0]?.image || D.hero, `${carName} màu ${D.colors[0]?.name || ""}`)}
        <div class="swatch-row" data-rise role="group" aria-label="Màu xe">
          ${D.colors.map((c, i) => `<button class="swatch" type="button" style="--c:${esc(c.hex)}" data-color="${i}" aria-pressed="${i === 0}" aria-label="${esc(c.name)}"></button>`).join("")}
        </div>
        <p class="color-name" aria-live="polite">${esc(D.colors[0]?.name)}</p>
      </div>` },

    { id: "thu-vien", title: "Thư viện ảnh", cls: "gallery", when: () => GAL.length, html: () => `
      <div class="page-inner">
        <h2 class="page-title" data-rise>Thư viện ảnh</h2>
        <div class="gal">
          ${galleryColumns().map((col) => `<ul class="gal-col">${col.map(({ g, i }) => `
            <li${i < 6 ? " data-rise" : ""}>
              <button class="gal-item" type="button" data-zoom="${i}" aria-label="Xem ảnh ${i + 1} trên ${GAL.length}: ${esc(altOf(g, i))}">
                <img src="${esc(g.src)}" alt="${esc(altOf(g, i))}" width="${g.w}" height="${g.h}" style="aspect-ratio:${g.w}/${g.h}" loading="${i < 4 ? "eager" : "lazy"}" decoding="async">
              </button>
            </li>`).join("")}</ul>`).join("")}
        </div>
      </div>` },

    { id: "lien-he", title: "Liên hệ", cls: "contact", html: () => `
      <div class="page-inner">
        <div>
          <h2 class="page-title" data-rise>${esc(D.contact.title)}</h2>
          <p class="lead" data-rise>${esc(D.contact.text)}</p>
          ${priceBlock()}
          ${contactBlock(D.contact)}
        </div>
        ${car(D.hero, carName)}
      </div>` },
  ].filter((p) => !p.when || p.when());

  /* ---------- Build DOM ---------- */
  const stage = $("#stage");
  const toc = $("#toc");
  stage.innerHTML = PAGES.map((p, i) =>
    `<section class="page ${p.cls || ""}" id="${p.id}" aria-label="${esc(p.title)}" ${i ? "hidden inert" : ""}>${p.html()}</section>`).join("");
  toc.innerHTML = PAGES.map((p, i) => `<button type="button" data-go="${i}">${esc(p.title)}</button>`).join("");
  $(".counter-total").textContent = PAGES.length;
  const pages = $$(".page", stage);
  const announce = $("#announce");

  $$("img", stage).forEach((img) => img.addEventListener("error", () => {
    if (!img.src.endsWith(PLACEHOLDER)) img.src = PLACEHOLDER;
  }, { once: true }));

  // Bóng đổ vừa đúng bề rộng xe: tính bề rộng thật của ảnh sau object-fit: contain (theo % khung)
  function fitShadow(img) {
    const f = img.parentElement;
    if (!img.naturalWidth || !f.clientWidth || !f.clientHeight) return;
    const s = Math.min(f.clientWidth / img.naturalWidth, f.clientHeight / img.naturalHeight);
    f.style.setProperty("--img-w", ((img.naturalWidth * s) / f.clientWidth * 100).toFixed(2) + "%");
  }
  const fitShadows = (scope) => $$("[data-car] img", scope).forEach(fitShadow);
  $$("[data-car] img", stage).forEach((img) => img.addEventListener("load", () => fitShadow(img)));

  /* ---------- Navigation ---------- */
  let cur = 0;
  let busy = false;

  function indexOf(target) {
    if (typeof target === "number") return target;
    const n = Number(target);
    if (!Number.isNaN(n) && String(n) === String(target)) return n;
    return PAGES.findIndex((p) => p.id === target);
  }

  function updateChrome() {
    $$("button", toc).forEach((b, i) => (i === cur ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
    $(".counter-now").textContent = cur + 1;
    $(".progress i").style.transform = `scaleX(${(cur + 1) / PAGES.length})`;
    $('[data-step="-1"]').disabled = cur === 0;
    $('[data-step="1"]').disabled = cur === PAGES.length - 1;
    announce.textContent = `Trang ${cur + 1}: ${PAGES[cur].title}`;
    if (location.hash.slice(1) !== PAGES[cur].id) history.replaceState(null, "", "#" + PAGES[cur].id);
  }

  function go(target, { instant = false } = {}) {
    const next = indexOf(target);
    if (busy || next < 0 || next >= PAGES.length || next === cur) return;
    const from = pages[cur];
    const to = pages[next];
    const dir = next > cur ? 1 : -1;
    cur = next;
    closeMenu();

    to.hidden = false; to.inert = false; to.scrollTop = 0;
    fitPage(to);
    fitShadows(to);
    from.inert = true;
    updateChrome();

    const finish = () => {
      from.hidden = true;
      from.style.zIndex = to.style.zIndex = "";
      busy = false;
    };

    if (instant) { finish(); onEnter(to, true); return; }
    busy = true;
    from.style.zIndex = 1; to.style.zIndex = 2;

    if (reduceMotion.matches) {
      to.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }).finished.then(finish);
      onEnter(to, true);
      return;
    }

    // 1) Trang mới mở ra từ cạnh theo hướng lật
    const wipe = to.animate(
      [{ clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      { duration: 900, easing: "cubic-bezier(.7,0,.2,1)" });
    // 2) Trang cũ lùi nhẹ về phía sau
    from.animate(
      [{ transform: "none", filter: "brightness(1)" }, { transform: `translateX(${-dir * 12}%)`, filter: "brightness(.85)" }],
      { duration: 900, easing: "cubic-bezier(.7,0,.2,1)" });
    wipe.finished.then(finish);
    onEnter(to, false, dir);
  }

  // Hoạt cảnh khi vào trang: xe "lái" vào, nội dung nổi lên lần lượt
  function onEnter(page, instant, dir = 1, keepCar = false) {
    if (!instant) {
      if (!keepCar) $$("[data-car] img", page).forEach((img) => img.animate(
        [{ transform: `translateX(${dir * 55}vw)`, filter: "blur(8px)", opacity: 0.2 },
         { transform: "none", filter: "blur(0)", opacity: 1 }],
        { duration: 1200, delay: 180, easing: "cubic-bezier(.16,.84,.24,1)", fill: "backwards" }));
      $$("[data-car]", page).forEach((f) => f.animate(
        [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 500, fill: "backwards", pseudoElement: "::after" }));
      $$("[data-rise]", page).forEach((el, i) => el.animate(
        [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }],
        { duration: 650, delay: 380 + i * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
    }
    $$("[data-count]", page).forEach((el) => countUp(el, instant));
  }

  function countUp(el, instant) {
    const target = Number(el.dataset.count);
    const dec = Number(el.dataset.dec);
    if (instant || reduceMotion.matches) { el.textContent = fmt(target, dec); return; }
    const t0 = performance.now() + 450;
    const dur = 1100;
    el.textContent = fmt(0, dec);
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / dur));
      el.textContent = fmt(target * (1 - Math.pow(1 - k, 3)), dec);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Menu ---------- */
  const menuBtn = $(".menu-btn");
  function closeMenu() { toc.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => {
    const open = !toc.classList.contains("open");
    toc.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (toc.classList.contains("open") && !e.target.closest(".toc, .menu-btn")) closeMenu();
  });

  /* ---------- Xem ảnh phóng to ---------- */
  const lb = { open: false, i: 0, from: null, el: null };
  const ICON = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };
  function ensureLightbox() {
    if (lb.el) return lb.el;
    const el = document.createElement("div");
    el.className = "lightbox"; el.hidden = true; el.dataset.noswipe = "";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Xem ảnh");
    el.innerHTML = `
      <button class="lb-btn lb-close" type="button" aria-label="Đóng">${ICON.x}</button>
      <button class="lb-btn lb-prev" type="button" aria-label="Ảnh trước">${ICON.prev}</button>
      <img class="lb-img" alt="">
      <button class="lb-btn lb-next" type="button" aria-label="Ảnh sau">${ICON.next}</button>
      <span class="lb-count" aria-live="polite"></span>`;
    document.body.append(el);
    el.addEventListener("click", (e) => {
      if (e.target.closest(".lb-close") || e.target === el) closeLightbox();
      else if (e.target.closest(".lb-prev")) showLightbox(lb.i - 1, -1);
      else if (e.target.closest(".lb-next")) showLightbox(lb.i + 1, 1);
    });
    let sx = null;
    el.addEventListener("touchstart", (e) => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) showLightbox(lb.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
    return (lb.el = el);
  }
  function showLightbox(i, dir = 0) {
    const n = GAL.length, el = ensureLightbox(), img = $(".lb-img", el);
    lb.i = (i + n) % n;
    img.src = GAL[lb.i].full || GAL[lb.i].src; // bản phóng to giữ độ nét
    img.alt = altOf(GAL[lb.i], lb.i);
    $(".lb-count", el).textContent = `${lb.i + 1} / ${n}`;
    $$(".lb-prev, .lb-next", el).forEach((b) => (b.hidden = n < 2));
    if (dir && !reduceMotion.matches) img.animate([{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
    for (const k of [lb.i + 1, lb.i - 1]) { const g = GAL[(k + n) % n]; new Image().src = g.full || g.src; } // nạp sẵn ảnh kế bên
  }
  function openLightbox(i, from) {
    const el = ensureLightbox();
    lb.open = true; lb.from = from || null;
    el.hidden = false;
    showLightbox(i);
    for (const s of [".bar", ".stage", ".pager"]) { const n = $(s); if (n) n.inert = true; }
    requestAnimationFrame(() => el.classList.add("show"));
    $(".lb-close", el).focus();
  }
  function closeLightbox() {
    const el = lb.el; if (!el) return;
    lb.open = false; el.classList.remove("show"); el.hidden = true;
    for (const s of [".bar", ".stage", ".pager"]) { const n = $(s); if (n) n.inert = false; }
    // pages[cur] có thể đã bị inert khi chuyển trang; khôi phục đúng trang đang xem
    pages.forEach((p, k) => (p.inert = k !== cur));
    lb.from?.focus({ preventScroll: true });
  }
  function lightboxKey(e) {
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); showLightbox(lb.i + 1, 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); showLightbox(lb.i - 1, -1); }
    else if (e.key === "Tab") { // giữ tiêu điểm trong hộp thoại
      const btns = $$(".lb-btn:not([hidden])", lb.el), first = btns[0], last = btns[btns.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  /* ---------- Inputs ---------- */
  document.addEventListener("click", (e) => {
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) return openLightbox(Number(zoom.dataset.zoom), zoom);
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) return go(goBtn.dataset.go);
    const step = e.target.closest("[data-step]");
    if (step) return go(cur + Number(step.dataset.step));

    const shot = e.target.closest("[data-shot]");
    if (shot) {
      const g = D.gallery[Number(shot.dataset.shot)];
      const page = shot.closest(".page");
      $$("[data-shot]", page).forEach((b) => b.setAttribute("aria-pressed", String(b === shot)));
      swapImage($(".gallery-view img", page), g.src, `${carName} — ${g.label}`);
      $(".gallery-view [data-car]", page).classList.toggle("framed", framed(g.src));
    }
    // Đổi giá (ắc quy / pin): cập nhật mọi khối giá trên các trang
    if (e.target.closest("[data-price-switch]")) {
      priceIdx = (priceIdx + 1) % D.prices.length;
      $$(".prices.switchable").forEach((box) => {
        const opt = $(".price-opt", box);
        opt.innerHTML = priceOpt(D.prices[priceIdx]);
        $(".price-switch span", box).textContent = switchLabel(priceIdx);
        if (!reduceMotion.matches) opt.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
      return;
    }
    const sw = e.target.closest("[data-color]");
    if (sw) {
      const c = D.colors[Number(sw.dataset.color)];
      const page = sw.closest(".page");
      $$("[data-color]", page).forEach((b) => b.setAttribute("aria-pressed", String(b === sw)));
      $(".color-name", page).textContent = c.name;
      swapImage($("[data-car] img", page), c.image || D.hero, `${carName} màu ${c.name}`);
      $("[data-car]", page).classList.toggle("framed", framed(c.image || D.hero));
    }
  });

  function swapImage(img, src, alt) {
    img.alt = alt;
    if (reduceMotion.matches) { img.src = src; return; }
    img.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(-24px)" }], { duration: 180, easing: "ease-in" })
      .finished.then(() => {
        img.src = src;
        img.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
  }

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (lb.open) return lightboxKey(e);
    if (e.target.closest("input, textarea, select")) return;
    const k = e.key;
    if (k === "Escape") return closeMenu();
    const page = pages[cur];
    const atBottom = page.scrollTop + page.clientHeight >= page.scrollHeight - 2;
    const atTop = page.scrollTop <= 2;
    if (k === "ArrowRight" || k === "PageDown" || (k === "ArrowDown" && atBottom)) { e.preventDefault(); go(cur + 1); }
    else if (k === "ArrowLeft" || k === "PageUp" || (k === "ArrowUp" && atTop)) { e.preventDefault(); go(cur - 1); }
    else if (k === "Home") { e.preventDefault(); go(0); }
    else if (k === "End") { e.preventDefault(); go(PAGES.length - 1); }
  });

  // Cuộn chuột: cuộn hết nội dung trang trước, rồi mới lật trang
  let wheelLock = 0, wheelAcc = 0, lastWheel = 0;
  addEventListener("wheel", (e) => {
    if (lb.open) return;
    const now = performance.now();
    const page = pages[cur];
    const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (now - lastWheel > 220) wheelAcc = 0;
    lastWheel = now;
    const canScroll = dy > 0
      ? page.scrollTop + page.clientHeight < page.scrollHeight - 2
      : page.scrollTop > 2;
    if (canScroll && !busy) return;
    if (busy || now < wheelLock) { wheelLock = Math.max(wheelLock, now + 200); return; }
    wheelAcc += dy;
    if (Math.abs(wheelAcc) > 50) {
      go(cur + Math.sign(wheelAcc));
      wheelAcc = 0;
      wheelLock = now + 1000;
    }
  }, { passive: true });

  // Vuốt trên điện thoại
  let touch = null;
  addEventListener("touchstart", (e) => {
    if (lb.open || e.touches.length !== 1) return (touch = null);
    const page = pages[cur];
    touch = {
      x: e.touches[0].clientX, y: e.touches[0].clientY,
      top: page.scrollTop <= 2,
      bottom: page.scrollTop + page.clientHeight >= page.scrollHeight - 2,
      noswipe: !!e.target.closest("[data-noswipe]"),
    };
  }, { passive: true });
  addEventListener("touchend", (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4 && !touch.noswipe) go(cur + (dx < 0 ? 1 : -1));
    else if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx)) {
      if (dy < 0 && touch.bottom) go(cur + 1);
      if (dy > 0 && touch.top) go(cur - 1);
    }
    touch = null;
  }, { passive: true });

  addEventListener("hashchange", () => go(location.hash.slice(1)));

  // Tên xe trên bìa luôn vừa một dòng, dài ngắn đều được
  function fitName() {
    $$(".cover-name .fit").forEach((el) => {
      const box = el.parentElement.clientWidth;
      el.style.fontSize = "100px";
      const w = el.scrollWidth || 1;
      el.style.fontSize = Math.min(240, innerHeight * 0.34, Math.floor((100 * box) / w)) + "px";
    });
  }

  // Thu nhỏ nội dung cho vừa màn hình để trang nằm gọn ở giữa, không cần cuộn.
  // Trang quá dài (vd. thông số trên điện thoại) chỉ thu nhỏ tới mức còn dễ đọc, phần dư cuộn ngầm.
  function fitPage(page) {
    const inner = $(".page-inner", page);
    if (!inner || page.hidden || page.classList.contains("gallery")) return;
    inner.style.zoom = "";
    if (page.classList.contains("cover")) fitName();
    const cs = getComputedStyle(page);
    const avail = page.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const h = inner.getBoundingClientRect().height;
    const min = innerWidth < 641 ? 0.82 : 0.6;
    if (h > avail) inner.style.zoom = Math.max(min, avail / h).toFixed(3);
  }
  let resizeRaf = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => { fitPage(pages[cur]); fitShadows(pages[cur]); });
  });
  document.fonts?.ready.then(() => fitPage(pages[cur]));

  /* ---------- Start ---------- */
  const start = indexOf(location.hash.slice(1));
  if (start > 0) {
    pages[0].hidden = true; pages[0].inert = true;
    pages[start].hidden = false; pages[start].inert = false;
    cur = start;
  }
  fitPage(pages[cur]);
  fitShadows(pages[cur]);
  updateChrome();
  // Đến từ trang chọn xe bằng view transition: ảnh đã bay vào sẵn, chỉ cho chữ nổi lên
  let vt = null; try { vt = sessionStorage.getItem("vt"); } catch {}
  onEnter(pages[cur], false, 1, vt === SLUG);
  try { sessionStorage.removeItem("vt"); } catch {}
})();
