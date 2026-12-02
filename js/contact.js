// Khối liên hệ dùng chung cho brochure và trang chọn xe (dữ liệu trong data/store.js)
window.renderContact = (c, esc) => {
  const tel = (p) => "tel:" + p.replace(/[^\d+]/g, "");
  const phones = c.phones || (c.phone ? [c.phone] : []);
  const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const phoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';

  const actions = `
    <div class="actions" data-rise>
      ${phones.map((p, i) => `<a class="btn${i ? " ghost" : ""}" href="${tel(p)}">${phoneIcon}Hotline/Zalo ${esc(p)}</a>`).join("")}
      ${c.zalo ? `<a class="btn ghost" href="https://zalo.me/${esc(c.zalo.replace(/\D/g, ""))}" target="_blank" rel="noopener">Nhắn Zalo</a>` : ""}
    </div>`;

  const map = c.map ? `
    <a class="map-link" href="${esc(c.map)}" target="_blank" rel="noopener" data-rise>
      <span class="map-pin">${pin}</span>
      <span class="map-text">
        <b>Chỉ đường trên Google Maps</b>
        <span>${esc(c.address)}${c.addressNote ? `<br>${esc(c.addressNote)}` : ""}</span>
      </span>
      <svg class="map-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
    </a>` : (c.address ? `<p class="lead" data-rise>${esc(c.address)}</p>` : "");

  return actions + map;
};
