/*
  THÔNG TIN CỬA HÀNG + DANH SÁCH XE
  - groups: các khu và thứ tự xe trên trang chọn xe. Mỗi tên xe ứng với một file data/xe/<tên>.js
  - contact: dùng chung cho mọi xe (xe nào có contact riêng thì ghi đè)
*/
window.STORE = {
  name: "Xe Điện Tân Triều",
  logo: "assets/brand/logo-avatar.webp",
  subtitle: "Đại lý xe điện DVMOTOR chính hãng",
  title: "Choose Your Style~",
  intro: "Xe máy điện, xe đạp điện Takashi và xe máy 50cc Kaiser của DVMOTOR, phân phối chính hãng. Chọn một mẫu xe để xem thiết kế, tính năng, thông số và màu sắc.",
  accent: "#D92A32",
  contact: {
    title: "Liên hệ",
    text: "Gọi hotline hoặc liên hệ qua Zalo để được tư vấn và báo giá",
    phones: ["0383.276.596", "0368.153.535"], // Hotline / Zalo; số đầu tiên hiện nổi bật (số online nhiều hơn)
    zalo: "0383276596",                        // số mở khi bấm nút Nhắn Zalo
    address: "18 Trục đường 16, KP. Phú Trạch, phường Tân Triều, Tp. Đồng Nai",
    addressNote: "Cổng sau Cty Cheng Shin",
    map: "https://maps.app.goo.gl/qDAG4WuJ8EoFNWG99",
  },
  // Các khu trên trang chọn xe, theo thứ tự. Khu chưa có xe sẽ tự ẩn.
  groups: [
    { title: "Xe máy điện", models: ["takashi-pro", "takashi-crownd", "takashi-vibera"] },
    { title: "Xe đạp điện", models: ["takashi-mono-pro", "takashi-mono-plus", "takashi-x2-plus", "takashi-s8", "takashi-money", "takashi-sora"] },
    { title: "Xe máy 50cc", models: ["kaiser-w2", "kaiser-m2"] },
  ],
};
// Danh sách phẳng mọi xe (brochure dùng để kiểm tra tên xe hợp lệ)
window.STORE.models = window.STORE.groups.flatMap((g) => g.models);
