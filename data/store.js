/*
  THÔNG TIN CỬA HÀNG + DANH SÁCH XE
  - models: thứ tự xe trên trang chọn xe. Mỗi tên ứng với một file data/xe/<tên>.js
  - contact: dùng chung cho mọi xe (xe nào có contact riêng thì ghi đè)
*/
window.STORE = {
  name: "Xe Điện Tân Triều",
  logo: "assets/brand/logo-avatar.webp",
  subtitle: "Đại lý xe điện Takashi chính hãng",
  title: "Chọn mẫu xe",
  intro: "Xe máy điện và xe đạp điện Takashi, phân phối chính hãng. Chọn một mẫu xe để xem thiết kế, tính năng, thông số và màu sắc.",
  accent: "#C4303A",
  contact: {
    title: "Đến xem xe tận nơi",
    text: "Gọi hoặc nhắn Zalo để hỏi màu còn hàng và đặt lịch chạy thử.",
    phones: ["0368.153.535", "0383.276.596"], // Hotline / Zalo
    zalo: "0368153535",                        // số mở khi bấm nút Zalo
    address: "18 Trục đường 16, KP. Phú Trạch, phường Tân Triều, Tp. Đồng Nai",
    addressNote: "Cổng sau Cty Cheng Shin",
    map: "https://maps.app.goo.gl/qDAG4WuJ8EoFNWG99",
  },
  models: [
    "takashi-mono-pro",
    "takashi-vibera",
    "takashi-s8",
    "takashi-pro",
    "takashi-money",
    "takashi-sora",
  ],
};
