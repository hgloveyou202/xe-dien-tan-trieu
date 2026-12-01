/*
  DỮ LIỆU MỘT MẪU XE. Tên file phải trùng tên trong data/store.js (models).
  - Ảnh xe: đặt vào assets/e-bike/<tên-xe>/ (nên dùng PNG đã tách nền bằng tools/tach-nen.html)
  - Tài liệu: đặt PDF vào assets/docs/
  Nội dung dưới đây là mẫu (xe hư cấu) để bạn thay thế.
*/
(window.XE ||= {})["xe-mau"] = {
  brand: "Norda",
  model: "Lumen GT",
  price: "Giá từ 1.690.000.000 ₫",
  year: "2027",
  tagline: "Sedan điện cỡ D, êm như lướt trên mặt nước và đi được 610 km sau mỗi lần sạc.",
  accent: "#2747C8", // màu nhấn của thương hiệu (tên xe trên bìa, đường kẻ)

  // Ảnh chính trên bìa và các trang
  hero: "assets/e-bike/placeholder.svg",

  gallery: [
    { src: "assets/e-bike/placeholder.svg", label: "Ngang thân" },
    { src: "assets/e-bike/placeholder.svg", label: "Đầu xe 3/4" },
    { src: "assets/e-bike/placeholder.svg", label: "Đuôi xe 3/4" },
  ],

  design: {
    title: "Một đường liền từ mũi đến đuôi",
    text: "Mui xe vuốt dài và trần thấp giúp hệ số cản gió chỉ 0,21. Tay nắm cửa ẩn và gương camera giữ thân xe phẳng như được đúc từ một khối.",
  },

  // icon: battery | bolt | shield | screen | seat | light | wheel | wind
  features: [
    { icon: "battery", title: "Pin 92 kWh", text: "Sạc nhanh DC 250 kW, từ 10% lên 80% trong 18 phút." },
    { icon: "shield", title: "Hỗ trợ lái cấp 2+", text: "Giữ làn, ga tự động thích ứng và tự chuyển làn trên cao tốc." },
    { icon: "screen", title: "Màn hình 15,6 inch", text: "Bản đồ có kế hoạch sạc và cập nhật phần mềm qua mạng." },
    { icon: "seat", title: "Ghế thông gió, massage", text: "Ghế trước chỉnh 12 hướng, nhớ vị trí cho 3 người lái." },
    { icon: "light", title: "Đèn ma trận LED", text: "Tự chia vùng chiếu để không làm chói xe đi ngược chiều." },
    { icon: "wind", title: "Lọc không khí PM2.5", text: "Làm sạch không khí trong xe trước khi bạn mở cửa." },
  ],

  // Các con số nổi bật (value là số, decimals là số chữ số thập phân)
  highlights: [
    { value: 610, decimals: 0, unit: "km", label: "Quãng đường mỗi lần sạc (WLTP)" },
    { value: 3.9, decimals: 1, unit: "giây", label: "Tăng tốc 0–100 km/h" },
    { value: 523, decimals: 0, unit: "mã lực", label: "Công suất tối đa, hai mô-tơ" },
    { value: 18, decimals: 0, unit: "phút", label: "Sạc nhanh 10–80%" },
  ],

  specs: [
    { group: "Động cơ & pin", rows: [
      ["Loại động cơ", "2 mô-tơ điện, dẫn động 4 bánh"],
      ["Công suất tối đa", "390 kW (523 mã lực)"],
      ["Mô-men xoắn", "720 Nm"],
      ["Dung lượng pin", "92 kWh (khả dụng 88 kWh)"],
      ["Sạc AC / DC", "11 kW / 250 kW"],
    ]},
    { group: "Vận hành", rows: [
      ["0–100 km/h", "3,9 giây"],
      ["Tốc độ tối đa", "230 km/h"],
      ["Quãng đường (WLTP)", "610 km"],
      ["Mức tiêu thụ", "15,8 kWh/100 km"],
    ]},
    { group: "Kích thước & trọng lượng", rows: [
      ["Dài × rộng × cao", "4.960 × 1.920 × 1.440 mm"],
      ["Chiều dài cơ sở", "2.950 mm"],
      ["Khoảng sáng gầm", "140 mm"],
      ["Khối lượng bản thân", "2.130 kg"],
      ["Khoang hành lý", "520 L + 60 L phía trước"],
    ]},
    { group: "Khung gầm", rows: [
      ["Treo trước / sau", "Tay đòn kép / đa liên kết, khí nén"],
      ["Phanh", "Đĩa thông gió 4 bánh, phanh tái sinh"],
      ["La-zăng", "20 inch, lốp 245/40 R20"],
    ]},
  ],

  // Tài liệu kỹ thuật để tải về (đặt file vào assets/docs/)
  documents: [
    { title: "Thông số kỹ thuật đầy đủ", file: "assets/docs/thong-so-ky-thuat.pdf", size: "PDF" },
    { title: "Hướng dẫn sử dụng", file: "assets/docs/huong-dan-su-dung.pdf", size: "PDF" },
  ],

  // Màu xe: image là ảnh xe màu đó (không bắt buộc)
  colors: [
    { name: "Xanh Cobalt", hex: "#2747C8", image: "assets/e-bike/placeholder.svg" },
    { name: "Trắng Ngọc trai", hex: "#EDEDEA", image: "assets/e-bike/placeholder.svg" },
    { name: "Bạc Titan", hex: "#9DA3AA", image: "assets/e-bike/placeholder.svg" },
    { name: "Đen Obsidian", hex: "#1B1D21", image: "assets/e-bike/placeholder.svg" },
    { name: "Đỏ Hoàng hôn", hex: "#B3322B", image: "assets/e-bike/placeholder.svg" },
  ],

  // contact: { ... }  // bỏ trống để dùng thông tin cửa hàng trong data/store.js
};
