/*
  THÔNG TIN CỬA HÀNG + DANH SÁCH XE
  - models: thứ tự xe trên trang chọn xe. Mỗi tên ứng với một file data/xe/<tên>.js
  - contact: dùng chung cho mọi xe (xe nào có contact riêng thì ghi đè)
*/
window.STORE = {
  name: "Xe Điện Tân Triều",
  title: "Chọn mẫu xe",
  intro: "Xe máy điện và xe đạp điện Takashi, phân phối chính hãng. Chọn một mẫu xe để xem thiết kế, tính năng, thông số và màu sắc.",
  accent: "#C4303A",
  contact: {
    title: "Đến xem xe tận nơi",
    text: "Gọi cửa hàng để hỏi màu còn hàng và đặt lịch chạy thử.",
    phone: "0900 000 000",
    email: "lienhe@cuahang.example",
    address: "Địa chỉ cửa hàng",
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
