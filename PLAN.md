# PLAN: Brochure Xe Điện Tân Triều

Cập nhật: 2026-12-02. Ghi tiến trình để làm tiếp lần sau.

## Link

- Netlify: https://xedientantrieu.netlify.app
- GitHub Pages: **đang tắt** (2026-12-02, chủ cửa hàng chỉ dùng Netlify cho gọn). Bật lại: `gh api -X POST repos/hgloveyou202/xe-dien-tan-trieu/pages -f "source[branch]=main" -f "source[path]=/"`, link sẽ là https://hgloveyou202.github.io/xe-dien-tan-trieu/
- Repo: https://github.com/hgloveyou202/xe-dien-tan-trieu (công khai, nhánh `main`; mỗi lần push Netlify tự cập nhật)

## Trạng thái hiện tại

**Đã push lên Netlify** (bản 9b0f587). Các thay đổi trước đây (liệt kê để tham khảo):

1. Bóng đổ ôm cả bánh sau.
2. Ảnh tách nền cắt sát đáy và bóng theo đúng bề rộng xe, sửa dứt điểm chuyện xe lơ lửng.
3. Tiêu đề trang chủ: "Choose Your Vibe" (trước đó là "Choose Your Style~").
4. Giao diện khoá cố định, tông đỏ pastel và trắng (nền `#F4B4B4`, thẻ trắng, nhấn đỏ tươi `#D92A32`, chữ đỏ đậm `#4A0D10`).
5. Ô xe ở trang chủ dùng banner trên trang danh mục của DVMOTOR (`*-the.*`, 2000×1200).
6. Cập nhật giá và thông số (xem bảng dưới): giá X2 Plus, W2, M2; Crownd 1000W, dùng 5 bình.

Đã chạy thử trên máy: 11 xe, không lỗi, ảnh tải đủ. Lần tới: xem lại trên máy, rồi push.

## Đã xong

- **Trang chủ (`index.html`):**
  - Thanh nổi có logo, hotline, Zalo và chỉ đường.
  - Ba khu xe: Xe máy điện, Xe đạp điện, Xe máy 50cc.
  - Chân trang có liên hệ.
- **Brochure (`xe.html?xe=<tên-xe>`):**
  - 7 trang: Bìa, Thiết kế, Tính năng, Vận hành, Thông số, Màu sắc, Liên hệ. Trang không có dữ liệu thì tự ẩn.
  - Hoạt cảnh lật trang bằng lăn chuột, vuốt hoặc bàn phím. Nội dung tự thu nhỏ cho vừa màn hình, không có thanh cuộn.
- **Danh sách 11 xe:**

  | Khu | Xe | Giá |
  |---|---|---|
  | Xe máy điện | Takashi Pro | 25.500.000 (5 bình) / 31.500.000 (pin 60V 40Ah), có nút đổi giá |
  | Xe máy điện | Takashi Crownd | 17.500.000 (5 bình 60V 20Ah, động cơ 1000W) |
  | Xe máy điện | Takashi Vibera | 23.500.000 |
  | Xe đạp điện | Takashi Mono Pro | 15.500.000 |
  | Xe đạp điện | Takashi Mono Plus | 15.000.000 |
  | Xe đạp điện | Takashi X2 Plus | 14.000.000 (4 bình) |
  | Xe đạp điện | Takashi S8 | 12.800.000 |
  | Xe đạp điện | Takashi Money | 14.000.000 |
  | Xe đạp điện | Takashi Sora | 16.500.000 |
  | Xe máy 50cc | Kaiser W2 | 15.500.000 |
  | Xe máy 50cc | Kaiser M2 | 15.500.000 |

- **Ắc quy:** 4 bình 12V 20Ah (48V 20Ah) cho mọi xe điện, trừ Pro, Vibera và Crownd dùng 5 bình (60V 20Ah). Xe 50cc không ghi ắc quy và IC.
- **Crownd:** chủ cửa hàng xác nhận 1000W và 5 bình (web hãng ghi 1500W). Câu "đi tối đa 70km" của hãng đã bỏ vì không còn khớp bộ ắc quy.
- **Quy ước thông số:** ghi "Vận tốc vận hành" thay cho "Vận tốc tối đa", IC ghi "HFT" (chỉ xe điện).
- **Trang Tính năng:** mỗi tính năng là một ảnh kèm nội dung, lấy từ web hãng. Money, Crownd và M2 không có ảnh tính năng nên dùng biểu tượng. M2 không có tính năng nào nên trang này tự ẩn.
- **Liên hệ:** hotline 0368.153.535 và 0383.276.596, Zalo, Google Maps. Không có email.
- **Favicon:** lấy từ logo cửa hàng.

## Tình trạng bộ ảnh theo xe (2026-12-02)

| Xe | Màu trên web | Ảnh tính năng | Thư viện | Còn thiếu / ghi chú |
|---|---|---|---|---|
| Pro | 6 (đều tách nền) | 4/4 | 27, chờ chọn số | Đủ bộ |
| Crownd | 11 (9 màu mới đóng khung từ ảnh thư viện; đổi tên "Xanh petrol" thành "Xanh lục bảo" theo tên trên ảnh) | không có | 20 | Thiếu ảnh tính năng; các màu mới thiếu ảnh nền trắng. Nhãn trên ảnh ghi "Takashi Crown" |
| Vibera | 6 (4 màu mới dạng đóng khung) | 4/4 | 12, chờ chọn số | Thiếu ảnh nền trắng của 4 màu mới (Xám, Trắng, Xám xi măng SH, Đỏ đun) |
| Mono Pro | 10 (đều tách nền) | 4/4 | 19 | Đủ bộ. Ảnh thư viện số 14 là poster dọc "Beyond Every Journey" |
| Mono Plus | 1 (kem cam) | 5/6 | chưa có | Hãng chỉ có 1 màu; thiếu ảnh các màu khác và thư viện |
| X2 Plus | 12 (11 màu mới đóng khung, lấy từ ảnh thư viện) | 3/3 | 44 | Thiếu ảnh nền trắng của 11 màu mới |
| S8 | 11 (6 màu mới đóng khung từ ảnh thư viện) | 3/3 | 8 | Màu cũ và màu mới có thể trùng nhau về hình; chủ cửa hàng chọn giữ tất cả để khách có nhiều lựa chọn xem. Chưa có tên chính thức để đổi tên các màu cũ |
| Money | 11 (10 màu mới đóng khung, lấy từ ảnh thư viện) | không có ảnh | 19 | Xám và Xám mờ là hai màu khác nhau (Xám mờ nhạt hơn). Thiếu ảnh tính năng và ảnh nền trắng của các màu mới. Ảnh số 3, 14, 19 có chữ CHRISTIAN DIOR trên thân xe (chủ cửa hàng đã đồng ý giữ) |
| Sora | 8 (6 màu mới dạng đóng khung) | 4/4 | 7 poster quảng cáo (6 ảnh chỉ 640px, 1 ảnh 2048px) | Thiếu ảnh nền trắng của 6 màu mới; thư viện mới chỉ có poster, thiếu ảnh chụp xe thật và ảnh nét hơn |
| Kaiser W2 | 6 | 3/3 | chưa có | Thiếu thư viện; các màu Đỏ cờ, Cam, Đen mờ, Xanh tím bóng hãng chưa có ảnh W2 thật |
| Kaiser M2 | 1 (đỏ đen) | không có | chưa có | Hãng chỉ có 1 ảnh màu; mô tả và tính năng trống |

Ảnh Money "Đen vàng" (web hãng) chưa dùng vì có thể là Money Pro. Giữ nguyên logo DV MOTOR của hãng trên ảnh (chủ cửa hàng yêu cầu, không xoá).

## Thư viện ảnh (đã làm xong phần code, chờ ảnh)

Mỗi xe có thêm trang "Thư viện ảnh": 2 cột, bấm vào ảnh để xem phóng to (mũi tên, vuốt, phím Esc). Xe nào chưa có ảnh thì trang tự ẩn.

Cách thêm ảnh:

1. Chép ảnh vào `assets/e-bike/<tên-xe>/thu-vien/` (xe máy 50cc thì `assets/xe-50cc/<tên-xe>/thu-vien/`). Ảnh hiện theo thứ tự tên file (`01.jpg`, `02.jpg`, ...). Phần chữ trong tên file (bỏ số thứ tự đầu) được dùng làm mô tả ảnh.
2. Chạy `python tools/tao-thu-vien.py` (đổi ảnh thành WebP nhẹ và ghi `data/thu-vien.js`).
3. Mở `index.html` kiểm tra, rồi commit và push. Ảnh gốc không đưa lên repo, chỉ bản `web/`.

Tên xe: `takashi-pro`, `takashi-crownd`, `takashi-vibera`, `takashi-mono-pro`, `takashi-mono-plus`, `takashi-x2-plus`, `takashi-s8`, `takashi-money`, `takashi-sora`, `kaiser-w2`, `kaiser-m2`.

## Còn chờ chủ cửa hàng

- [ ] **Giá Vibera bản dùng pin:** đang tạm ẩn vì chưa có giá rõ ràng. Có giá thì nút đổi giá tự hiện, như Takashi Pro.
- [ ] **Xác nhận màu:**
  - Kaiser W2: 6 màu lấy từ bộ ảnh có tem W2 (Trắng, Đen bóng, Ghi, Xanh ngọc, Xanh thiên thanh, Trắng hồng). Ảnh trong bảng màu trên web hãng là xe Kazuki RS, hãng gắn nhầm.
  - Kaiser M2: chỉ có đỏ đen.
  - Takashi X2 Plus: chỉ có xám mờ.
  - Takashi Crownd: xanh petrol, tên do mình đặt.
  - Takashi Mono Plus: kem cam, tên do mình đặt.
- [ ] **Banner ô xe khác màu với danh sách màu:** banner Pro là đen đỏ, Vibera là đỏ, Mono Pro là nâu titan, trong khi brochure chỉ có các màu khác. Cần quyết định: giữ banner, hay thêm các màu đó vào danh sách màu.
- [ ] **Ảnh khác của Money (tuỳ chọn):** chủ cửa hàng định tự tìm và gửi nguồn.
- [ ] **Huy hiệu "Powered by Netlify":** gói miễn phí không ẩn được. Có thể gửi khách link GitHub Pages, nâng gói, hoặc chuyển sang Cloudflare Pages.

## Bản xem trước link khi gửi chat (Zalo, Messenger)

- App chat không chạy JavaScript, chỉ đọc chữ tĩnh ở đầu `index.html` và `xe.html` (thẻ `<title>`, `description`, `og:*`). Đổi `intro` trong `data/store.js` thì phải đổi cả `description` và `og:description` ở hai file này.
- Ảnh chia sẻ: `assets/brand/share.jpg` (1200×630).
- App chat lưu bản xem trước cũ khá lâu. Muốn thấy bản mới ngay, gửi link kèm đuôi lạ, ví dụ `https://xedientantrieu.netlify.app/?v=2`.
- Link brochure từng xe (`xe.html?xe=...`) hiện dùng chung bản xem trước của cửa hàng. Muốn mỗi xe có ảnh và tên riêng khi chia sẻ thì cần tạo trang tĩnh riêng cho từng xe.

## Cấu trúc và cách cập nhật

- `data/store.js`: tên cửa hàng, liên hệ, các khu và thứ tự xe.
- `data/xe/<xe>.js`: dữ liệu từng xe, sinh bằng script, có thể sửa tay.
- `data/raw/`: dữ liệu gốc lấy từ web hãng. Thư mục này **không đưa lên repo**.
- `assets/e-bike/`, `assets/xe-50cc/`: ảnh gốc và `tach-nen/` chỉ nằm trên máy. Trang dùng bản WebP trong `web/`.
- `tools/` chỉ nằm trên máy, gồm:
  - `tach-nen.html`: trình tách nền.
  - `lay-tinh-nang.py`: lấy cặp ảnh và chữ tính năng từ web hãng.
  - `tao-du-lieu.py`: sinh `data/xe/*.js`. Cấu hình màu, giá, ảnh bìa, ắc quy và gán ảnh tính năng nằm ở đầu file.
  - `toi-uu-anh.py`: tạo WebP nhẹ và cắt sát đáy ảnh tách nền.

**Khi đổi giá, màu hay thêm xe:**

1. Sửa cấu hình ở đầu `tools/tao-du-lieu.py`. Nếu thêm xe thì thêm cả vào `data/store.js`.
2. Chạy `python tools/tao-du-lieu.py`.
3. Chạy `python tools/toi-uu-anh.py`.
4. Mở thử `index.html` trên máy, rồi commit và push.
