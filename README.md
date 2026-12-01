# Brochure xe điện

Trang web tĩnh (HTML, CSS, JS) chạy thẳng trên GitHub Pages, không cần backend hay bước build.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chọn xe: liệt kê mọi mẫu xe trong `data/store.js` |
| `xe.html?xe=<tên-xe>` | Brochure của một xe: Bìa, Thiết kế, Tính năng, Vận hành, Thông số, Màu sắc, Liên hệ |
| `data/store.js` | Tên cửa hàng, thông tin liên hệ, **danh sách và thứ tự xe** |
| `data/xe/<tên-xe>.js` | Nội dung của từng xe. Muốn đổi chữ, số liệu, màu hay ảnh thì sửa file này |
| `data/raw/<tên-xe>.json` | Dữ liệu gốc lấy từ web hãng (chỉ để tham khảo) |
| `assets/e-bike/<tên-xe>/` | Ảnh gốc của hãng. Thư mục con `tach-nen/` chứa ảnh đã tách nền dùng trên trang |
| `assets/docs/` | Tài liệu kỹ thuật PDF để khách tải về |
| `tools/tach-nen.html` | Trình tách nền ảnh xe, chạy ngay trên trình duyệt |
| `tools/tao-du-lieu.py` | Tạo lại `data/xe/*.js` từ `data/raw/*.json` (sẽ ghi đè các sửa tay) |

Trang nào không có dữ liệu sẽ tự ẩn, ví dụ xe không có `highlights` thì không có trang Vận hành.

## Thêm một mẫu xe

1. Tạo `data/xe/<tên-xe>.js` (chép một file có sẵn rồi sửa).
2. Thêm `"<tên-xe>"` vào `models` trong `data/store.js`.
3. Tách nền ảnh bằng `tools/tach-nen.html`, chép vào `assets/e-bike/<tên-xe>/tach-nen/`.

## Điều khiển brochure

- Lật trang bằng nút mũi tên, phím ← → (PageUp/PageDown), cuộn chuột hoặc vuốt.
- Mỗi trang có link riêng, ví dụ `xe.html?xe=takashi-sora#thong-so`.
- Nếu máy bật chế độ giảm chuyển động, hiệu ứng tự chuyển thành mờ dần.

Trình tách nền dùng thư viện `@imgly/background-removal` (giấy phép AGPL-3.0). Lần đầu chạy, công cụ tải mô hình AI khoảng 40–80 MB từ CDN của imgly. Ảnh được xử lý trên máy người dùng, không gửi lên máy chủ nào.

## Đăng lên GitHub Pages

1. Đẩy thư mục này lên một repo GitHub.
2. Vào **Settings → Pages**, mục Source chọn `Deploy from a branch`, chọn nhánh `main` và thư mục `/ (root)`.
3. Chờ khoảng một phút, trang sẽ có ở `https://<tên>.github.io/<repo>/`.

## Xem thử trên máy

Mở thẳng `index.html` là xem được. Riêng trình tách nền cần chạy qua server:

```
python -m http.server 8000
```

rồi mở `http://localhost:8000/tools/tach-nen.html`.
