// Nạp lần lượt các file script (dùng được cả khi mở file trực tiếp, không cần server)
window.loadScripts = (srcs) => srcs.reduce((p, src) => p.then(() => new Promise((ok, fail) => {
  const s = document.createElement("script");
  s.src = src;
  s.onload = ok;
  s.onerror = () => { console.error("Không nạp được " + src); ok(); };
  document.body.append(s);
})), Promise.resolve());
