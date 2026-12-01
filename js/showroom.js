(() => {
  "use strict";
  const S = window.STORE;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PLACEHOLDER = "assets/e-bike/placeholder.svg";

  document.documentElement.style.setProperty("--accent", S.accent || "#2747C8");
  document.title = `${S.title} | ${S.name}`;
  // Thanh nổi: logo, tên cửa hàng và liên hệ nhanh
  const c = S.contact || {};
  const phone = (c.phones || [])[0];
  const ico = {
    call: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ico[k]}</svg>`;
  document.getElementById("bar").innerHTML = `
    <div class="sr-bar-inner">
      <a class="sr-brand" href="./" aria-label="${esc(S.name)}, trang chủ">
        ${S.logo ? `<img class="sr-logo" src="${esc(S.logo)}" alt="" width="48" height="48">` : ""}
        <span class="sr-brand-text"><b>${esc(S.name)}</b>${S.subtitle ? `<span>${esc(S.subtitle)}</span>` : ""}</span>
      </a>
      <nav class="sr-quick" aria-label="Liên hệ nhanh">
        ${phone ? `<a class="sr-q primary" href="tel:${esc(phone.replace(/[^\d+]/g, ""))}" aria-label="Gọi ${esc(phone)}">${svg("call")}<span>${esc(phone)}</span></a>` : ""}
        ${c.zalo ? `<a class="sr-q" href="https://zalo.me/${esc(c.zalo.replace(/\D/g, ""))}" target="_blank" rel="noopener" aria-label="Nhắn Zalo">${svg("chat")}<span>Zalo</span></a>` : ""}
        ${c.map ? `<a class="sr-q" href="${esc(c.map)}" target="_blank" rel="noopener" aria-label="Chỉ đường trên Google Maps">${svg("pin")}<span>Chỉ đường</span></a>` : ""}
      </nav>
    </div>`;
  const bar = document.getElementById("bar");
  addEventListener("scroll", () => bar.classList.toggle("scrolled", scrollY > 8), { passive: true });
  document.querySelector(".sr-title").textContent = S.title;
  document.querySelector(".sr-intro").textContent = S.intro;

  const tile = ([slug, d], i) => {
    const img = d.cover || d.hero || d.colors?.[0]?.image || PLACEHOLDER;
    const colors = d.colors || [];
    return `
      <li class="tile" style="--i:${i}">
        <a href="xe.html?xe=${encodeURIComponent(slug)}" data-slug="${esc(slug)}">
          <span class="tile-stage${/\/tach-nen\//.test(img) ? "" : " framed"}">
            <img src="${esc(img)}" alt="" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" style="view-transition-name:xe-${esc(slug)}">
          </span>
          <span class="tile-body">
            <span class="tile-brand">${esc(d.brand)}</span>
            <span class="tile-name">${esc(d.model)}</span>
            ${d.summary ? `<span class="tile-sum">${esc(d.summary)}</span>` : ""}
            ${colors.length ? `
            <span class="tile-colors" aria-label="${colors.length} màu: ${esc(colors.map((c) => c.name).join(", "))}">
              ${colors.map((c) => `<i style="--c:${esc(c.hex)}" title="${esc(c.name)}"></i>`).join("")}
              <small>${colors.length} màu</small>
            </span>` : ""}
          </span>
        </a>
      </li>`;
  };

  // Mỗi khu (xe máy điện, xe đạp điện, ...) là một lưới riêng; khu chưa có xe thì ẩn
  const groups = (S.groups || [{ title: "", models: S.models }])
    .map((g) => ({ ...g, items: g.models.map((slug) => [slug, window.XE?.[slug]]).filter(([, d]) => d) }))
    .filter((g) => g.items.length);
  let n = 0;
  const grid = document.getElementById("groups");
  grid.innerHTML = groups.map((g, gi) => `
    <section class="sr-group" aria-labelledby="g${gi}">
      ${g.title ? `<h2 class="sr-group-title" id="g${gi}">${esc(g.title)} <small>${g.items.length} mẫu</small></h2>` : ""}
      <ul class="sr-grid">${g.items.map((m) => tile(m, n++)).join("")}</ul>
    </section>`).join("");

  // Chân trang: hotline và chỉ đường
  const foot = document.getElementById("foot");
  if (S.contact && window.renderContact) {
    foot.innerHTML = `<div class="sr-foot-inner"><h2>${esc(S.contact.title)}</h2><p class="lead">${esc(S.contact.text)}</p>${window.renderContact(S.contact, esc)}</div>`;
  }

  grid.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => {
    if (!img.src.endsWith(PLACEHOLDER)) img.src = PLACEHOLDER;
  }, { once: true }));

  // Ghi nhớ xe vừa chọn để brochure biết ảnh đã "bay" sang bằng view transition
  grid.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-slug]");
    if (a && "onpagereveal" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) try { sessionStorage.setItem("vt", a.dataset.slug); } catch {}
  });
})();
