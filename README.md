# Học liệu thực hành: AI, Hệ sinh thái Google và Năng lực số — Nghệ An 12/2026

Bộ học liệu đáp ứng **Thông báo và yêu cầu rút kinh nghiệm sau 02 đợt tập huấn** của Sở GD&amp;ĐT Nghệ An
(về bồi dưỡng chuyên sâu ứng dụng AI, Hệ sinh thái Google và Năng lực số cho cán bộ quản lý và giáo viên).

Nguyên tắc của bộ tài liệu: **không có mục lý thuyết chung**. Mỗi trang đều dẫn tới một sản phẩm thật
mà học viên làm xong tại lớp, trên đúng các công cụ Google mà Thông báo nêu tên.

## Mở site

Toàn bộ là tệp tĩnh, không cần build, không gọi tài nguyên ngoài — mở `index.html` bằng trình duyệt là chạy.

```bash
node scripts/kiem-tra.mjs        # kiểm tra liên kết, CJK, emoji, cấu trúc trước khi phát hành
node scripts/build-kho-cau-lenh.mjs  # dựng lại cau-lenh.html + cau-lenh.txt từ các trang nguồn
python3 -m http.server 8899 &    # server tĩnh cho bước nghiệm thu trình duyệt
node scripts/qa-trinh-duyet.mjs  # 49 trang × 4 cỡ màn hình: tràn ngang, JS, menu thả, ảnh, copy, filter
```

Cần Node 18+. Không có dependency, không có bước cài đặt.

## Cấu trúc trang

| Trang | Nội dung | Mục tiêu use |
|---|---|---|
| `index.html` | Tổng quan, bản đồ 5 nhóm, đường ống 6 chặng, mốc thời gian nộp | Người mới vào, Ban Tổ chức |
| `chuan-bi.html` | Mở khóa 4 tính năng, thiết bị, dữ liệu thật, an toàn thông tin, sự cố | Trước ngày khai giảng |
| `quy-trinh-4c.html` | Quy trình chuẩn: dàn ý 4C → Google Slides → nhúng tương tác → .pptx, kèm script Apps Script | Dùng cho mọi khối |
| `cbql.html` | Cán bộ quản lý: 4 nhóm kỹ năng a–b–c–d theo Thông báo mục 4 | Nhóm hiệu trưởng, tổ trưởng |
| `ngu-van.html` | Bài giảng có video bối cảnh + trò chơi tương tác | Khối Ngữ văn |
| `toan.html` | Bộ đề phân hóa tự chấm trên Forms/LaTeX + slide hình học | Khối Toán |
| `khtn.html` | Video mô phỏng thí nghiệm + web app tương tác | Khối Lý, Hóa, Sinh |
| `khxh.html` | Bản đồ/số liệu kiểm chứng bằng Grounded AI + tình huống pháp luật | Khối Sử, Địa, GDKT&amp;PL |
| `huong-dan.html` | Cụm hướng dẫn từng công cụ: bảng 18 công cụ, đường đọc theo nhóm, thứ tự làm quen, quy ước viết | Mọi người dùng |
| `hd-<tool>.html` | 18 trang hướng dẫn thao tác chi tiết, mỗi công cụ một trang: `hd-gemini`, `hd-ai-studio`, `hd-notebooklm`, `hd-veo-3`, `hd-canvas`, `hd-gems`, `hd-appsheet`, `hd-forms`, `hd-calendar`, `hd-gmail`, `hd-docs`, `hd-sheets`, `hd-slides`, `hd-drive`, `hd-apps-script`, `hd-canva`, `hd-chatgpt`, `hd-claude` | Trước và trong buổi thực hành |
| `ct-<tool>.html` | 18 phiếu cầm tay chỉ việc, cùng danh mục slug như trên: bảy mục cố định, 8–14 bước đánh số `b1`…, đoạn văn bản chép nguyên văn để dán, kết quả phải thấy và nhánh xử lý khi không thấy, sản phẩm mẫu dán nhãn ví dụ minh họa, bảng đối chiếu tiêu chí chấm | Làm tại lớp, hết phiếu là có sản phẩm nộp |
| `cau-lenh.html` | Kho câu lệnh lọc theo nhóm — **sinh tự động**, sửa ở trang nguồn rồi build lại | Dùng chung |
| `phieu-bai-tap.html` | 5 phiếu bài tập + phiếu tự kiểm | Phát tại lớp |
| `rubrik.html` | Tiêu chí chung, tiêu chí riêng từng nhóm, cách tính điểm, biên bản chấm | Chấm chéo |
| `can-cu.html` | Văn bản nền, Khung năng lực số TT 18/2026, nguồn gốc mã chỉ báo, việc còn mở | Hồ sơ, thanh tra |
| `cau-lenh.txt` | Bản văn phẳng của kho câu lệnh để dùng khi mất mạng / in giấy | Offline |

## Giao diện

Điều hướng gồm **bốn mục trên một hàng** — Tổng quan + ba cụm thả (Bắt đầu / Nhóm chuyên môn / Hướng dẫn & nộp bài) —
nhưng vẫn chứa **đủ 13 liên kết trang chính** như bản cũ; `kiem-tra.mjs` kiểm cả hai con số này. Màn hẹp dưới
821px đổi thành nút **Danh mục**; Escape đóng bảng, phím Tab vẫn vào được từng liên kết.

Mỗi trang mang `data-nhom` trên `<body>` để `site.css` đổi bảng màu cả trang theo nhóm: `ngu-van` (hồng đào),
`toan` (xanh dương), `khtn` (xanh lá), `khxh` (tím), `cbql` (nâu cam), `congcu` (mộc xanh). Bốn trang dùng chung
(`index`, `chuan-bi`, `quy-trinh-4c`, `can-cu`) giữ màu nền gốc. Thêm nhóm mới thì khai một dòng
`body[data-nhom="..."]` trong CSS rồi gán cùng nhãn vào trang, nếu không cổng sẽ báo màu không tồn tại.

Hình minh hoạ là **tám tệp SVG tự vẽ trong `assets/img/`**, không ảnh chụp, không CDN, hiển thị tốt khi in.
Mỗi sơ đồ đặt trong `<figure class="figure">` kèm `alt` mô tả và `figcaption` giải thích — cổng kiểm từ chối
`<img>` thiếu alt và SVG gọi tài nguyên ngoài hoặc chứa script.

## Quy ước nội dung

- **Câu lệnh mẫu** luôn có chỗ `[dữ liệu thật]` bắt buộc điền, và giữ hai ràng buộc chống bịa:
  "đánh dấu [cần kiểm chứng] chỗ bạn suy đoán" và "nếu thiếu dữ liệu thì dừng lại hỏi tôi".
- **Mọi khối câu lệnh phải có nhãn** `<p class="p-meta">` ngay sau `</pre>`, gồm đúng hai dòng *Căn cứ*
  (dẫn văn bản nào, hoặc nói rõ không dựa văn bản nào) và *Độ tin cậy* (chỗ nào dùng được ngay, chỗ nào bắt
  buộc kiểm lại). `build-kho-cau-lenh.mjs` và `kiem-tra.mjs` sẽ báo lỗi nếu thiếu hoặc lệch số lượng.
- **Mã chỉ báo** TC1/TC2 và cách đánh số ATM1–ATM8 là *quy ước của tài liệu bồi dưỡng*, không phải mã do
  Bộ ban hành; mọi chỗ xuất hiện đều kèm nhãn đó. NC1 chưa xác định được nguồn — để trống và ghi rõ đang chờ.
- **Số liệu trong sản phẩm mẫu** là ví dụ minh họa có nhãn; số liệu thật của trường do học viên điền.
- **Không emoji, không font/ảnh/CDN ngoài**, in ra giấy sạch nhờ `@media print`.

## Cập nhật nội dung

Sửa trực tiếp tệp `.html` của trang tương ứng, chạy lại `node scripts/kiem-tra.mjs`.
Riêng `cau-lenh.html` và `cau-lenh.txt` **không sửa tay**: câu lệnh nằm trong trang nguồn, chạy
`node scripts/build-kho-cau-lenh.mjs` để dựng lại.

18 trang `hd-*.html` viết theo `scripts/khuon-huong-dan.md`: tám mục có id cố định, chỉ dùng lớp CSS đã có,
không khối câu lệnh mới (trang hướng dẫn liên kết về `cau-lenh.html#kl-...`), không đường dẫn ra ngoài,
không nêu đường dẫn đầy đủ của các miền Drive/Docs/Sheets/Sites. Thêm công cụ mới thì chép một trang
`hd-` làm mẫu, khai ở bảng trong `huong-dan.html` và nối `pager` của trang đứng trước.

18 phiếu `ct-*.html` viết theo `scripts/khuon-cam-tay.md`: bảy mục có id cố định (`kich-ban`, `chuan-bi`,
`lam`, `mau`, `doi-chieu`, `nop`, `mo`), số bước bằng đúng số dòng bảng kịch bản, mỗi khối dán có một nút
Sao chép và một nhãn *Căn cứ* / *Độ tin cậy* hai dòng. Cổng `kiem-tra.mjs` đếm cả ba thứ đó. Biến môi trường
`CT_MIN` chỉ dùng khi đang viết từng phiếu, mặc định phát hành là 18.

## GitHub Pages

Bản live: <https://ktzung.github.io/hoc-lieu-google-ai-nghe-an/>

Repo publish nguyên trạng thư mục gốc (`build_type: legacy`, nguồn nhánh `main` thư mục `/`), không có
thư mục `docs/` riêng và không có bước build. Trang chạy được cả khi mở từ file cục bộ lẫn từ Pages,
nhờ toàn bộ liên kết là tương đối và không có tài nguyên ngoài.

Tệp **`.nojekyll` ở thư mục gốc là bắt buộc**. Không có nó, Pages chạy Jekyll và coi mọi tệp `.md` trong
repo là trang cần render; khuôn trong `scripts/khuon-*.md` liệt kê chuỗi `{{` như một ký hiệu bị cấm, và
Liquid hiểu đó là mở biến rồi báo `Liquid syntax error` — **cả bản build chết, mọi trang 404**, không chỉ
riêng tệp markdown đó. `kiem-tra.mjs` assert `.nojekyll` tồn tại để lần dọn repo sau không xoá mất.
Sau khi push, kiểm tra build: `gh api repos/ktzung/hoc-lieu-google-ai-nghe-an/pages/builds/latest --jq .status`
phải trả `built` với đúng commit HEAD.
