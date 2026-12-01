(() => {
  "use strict";
  const S = window.STORE;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PLACEHOLDER = "assets/e-bike/placeholder.svg";

  document.documentElement.style.setProperty("--accent", S.accent || "#2747C8");
  document.title = `${S.title} | ${S.name}`;
  document.querySelector(".store-name").textContent = S.name;
  document.querySelector(".sr-title").textContent = S.title;
  document.querySelector(".sr-intro").textContent = S.intro;

  const models = S.models.map((slug) => [slug, window.XE?.[slug]]).filter(([, d]) => d);
  const grid = document.getElementById("grid");
  grid.innerHTML = models.map(([slug, d], i) => {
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
  }).join("");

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
