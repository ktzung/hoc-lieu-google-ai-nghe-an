# Khuôn viết trang hướng dẫn một công cụ (`hd-<slug>.html`)

Bạn viết **một tệp duy nhất** trong thư mục gốc site học liệu. Không sửa tệp nào khác, không chạy script nào.
Đọc hết tài liệu này trước khi viết.

## 1. Tên tệp và đường dẫn tuyệt đối

Tệp đích được nêu trong giao việc, dạng `<ROOT>/hd-<slug>.html`. `ROOT` là thư mục
`HO_LIEU_GOOGLE_AI_NGHE_AN`. Chỉ tạo đúng tệp đó.

## 2. Bộ khung bắt buộc chép nguyên văn

Phần `<head>`, thanh `<nav>`, `<footer>` và thẻ `<script>` chép **đúng như mẫu dưới đây**, chỉ đổi
`<title>`, `<meta name="description">` và cụm `eyebrow`/`h2`/`lead` ở đầu trang. Không thêm bất kỳ tài
nguyên ngoài nào (không CDN, không font Google, không ảnh, không `href="https://..."`).

```html
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TÊN CÔNG CỤ · Hướng dẫn từng bước · Học liệu Google &amp; AI Nghệ An 2026</title>
<meta name="description" content="Ít nhất 40 ký tự mô tả trang này giúp gì cho giáo viên.">
<link rel="icon" href="favicon.svg">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
<header class="site">
  <div class="wrap">
    <div>
      <p class="eyebrow">Hướng dẫn công cụ · <span class="pill">cấp độ</span></p>
      <h2 class="page">TÊN CÔNG CỤ</h2>
      <p class="lead">Hai đến ba câu: công cụ này giải quyết việc gì trong khoá, sản phẩm phải nộp nào nó tạo ra, và giới hạn lớn nhất người dùng phải biết.</p>
    </div>
    <div class="brand"><span class="mark">GC</span><div><strong style="font-size:14px">Học liệu Google &amp; AI</strong><p class="lead" style="font-size:13px;margin:0">Nghệ An · Đợt bồi dưỡng chuyên sâu</p></div></div>
  </div>
</header>
<nav class="top"><div class="wrap"><ul>
  <li><a href="index.html">Tổng quan</a></li>
  <li><a href="chuan-bi.html">Chuẩn bị &amp; an toàn</a></li>
  <li><a href="quy-trinh-4c.html">Quy trình 4C</a></li>
  <li><a href="cbql.html">Cán bộ quản lý</a></li>
  <li><a href="ngu-van.html">Ngữ văn</a></li>
  <li><a href="toan.html">Toán</a></li>
  <li><a href="khtn.html">KHTN</a></li>
  <li><a href="khxh.html">KHXH</a></li>
  <li><a href="huong-dan.html">Hướng dẫn công cụ</a></li>
  <li><a href="cau-lenh.html">Kho câu lệnh</a></li>
  <li><a href="phieu-bai-tap.html">Phiếu bài tập</a></li>
  <li><a href="rubrik.html">Rubrik</a></li>
  <li><a href="can-cu.html">Căn cứ</a></li>
</ul></div></nav>
<main class="wrap">
  <!-- 8 mục dưới đây -->
</main>
<footer class="site"><div class="wrap"><p>Học liệu bồi dưỡng chuyên sâu AI, Hệ sinh thái Google và Năng lực số cho cán bộ quản lý, giáo viên THCS Nghệ An — đợt tháng 12/2026.</p></div></footer>
<script src="assets/site.js"></script>
</body>
</html>
```

`<span class="mark">GC</span>` đổi thành 2 chữ cái viết tắt của công cụ (vd `GM`, `AL`, `NL`, `V3`), không dùng emoji.

## 3. Tám mục nội dung, theo đúng thứ tự và đúng id neo

```html
<ul class="toc">
  <li><a href="#dung-gi">Dùng vào việc gì</a></li>
  <li><a href="#dieu-kien">Điều kiện trước khi mở</a></li>
  <li><a href="#bat-dau">Mở ở đâu, bật gì</a></li>
  <li><a href="#quy-trinh">Quy trình tới sản phẩm</a></li>
  <li><a href="#lenh">Câu lệnh dùng với công cụ này</a></li>
  <li><a href="#kiem-chung">Kiểm chứng trước khi dùng</a></li>
  <li><a href="#loi">Lỗi thường gặp</a></li>
  <li><a href="#mat-mang">Khi mất mạng hoặc mất quyền</a></li>
</ul>
```

Mỗi mục là `<section class="band" id="...">` với `<h2>` ngắn. Yêu cầu từng mục:

| id | Phải có | Độ dài |
| --- | --- | --- |
| `dung-gi` | Nêu đúng việc công cụ làm trong khoá này và **sản phẩm nộp** nó phục vụ (dẫn trang nhóm: `ngu-van.html`, `toan.html`, `khtn.html`, `khxh.html`, `cbql.html`). Nói rõ công cụ **không** dùng để làm gì. | 1 đoạn + 1 bảng `.table-scroll > table` 3–5 hàng |
| `dieu-kien` | Danh mục `.check`: tài khoản/gói cần, dữ liệu **được phép** nạp, dữ liệu **không được** nạp, việc phải làm sạch trước. Ghi rõ nếu tính năng phụ thuộc gói trả phí. | 4–7 `li` |
| `bat-dau` | Địa chỉ web viết **bằng chữ thường trong ngoặc đơn**, không thành liên kết. Mỗi bước là `<li><b>Tên việc</b><p>mô tả</p></li>` trong `<ol class="steps">`. | 4–6 bước |
| `quy-trinh` | Chuỗi thao tác đi tới một sản phẩm thật của khoá, sau mỗi bước có dòng "Được khi / Chưa được khi". | 5–8 bước |
| `lenh` | **Chỉ liên kết** tới câu lệnh đã có trong kho, không tạo khối `.prompt` mới. Dùng `<p class="note-src">` dẫn `cau-lenh.html#kl-...`. | 2–4 dòng |
| `kiem-chung` | Bảng `.table-scroll > table`: đối tượng kiểm tra / cách kiểm tra / mốc chấp nhận. Nhắc người duyệt quyết, không phải công cụ. | 3–6 hàng |
| `loi` | Bảng `.table-scroll > table`: hiện tượng / nguyên nhân hay gặp / xử lý. | 4–6 hàng |
| `mat-mang` | Phương án offline, và công cụ nào thay được phần nào. | 1 đoạn + 3–5 `li` `.check` |

Kết trang bằng khối điều hướng giữa các trang hướng dẫn:

```html
<div class="pager">
  <a href="huong-dan.html"><span>Cụm hướng dẫn</span><b>18 công cụ</b></a>
  <a href="TOOL-TRUOC.html" style="text-align:right"><span>Công cụ trước</span><b>Tên</b></a>
</div>
```

## 4. Lớp CSS được dùng (không tự nghĩ tên lớp khác)

`band card grid c2 c3 prompt copy steps check pill toc pager kicker cta f-btn lib p-meta table-scroll callout
callout rule callout warn lead page eyebrow site wrap mark brand note-src`

Bảng luôn bọc trong `<div class="table-scroll">`. Nhãn `.p-meta` chỉ dùng bên trong `.prompt` — trang hướng dẫn
không tạo `.prompt` nên không dùng `.p-meta`.

## 5. Bảy quy tắc nội dung (cổng kiểm sẽ chặn nếu phạm)

1. **Không ký tự CJK/fullwidth, không emoji, không U+00A0.** Viết tiếng Việt có dấu chuẩn.
2. **Không liên kết ra ngoài.** Không có `href="http..."` hay `src="http..."` ở bất kỳ đâu. Tên miền chỉ xuất hiện dạng chữ, ví dụ `(gemini.google.com)`.
3. **Chỉ liên kết tới tệp thật:** `index.html chuan-bi.html quy-trinh-4c.html cbql.html ngu-van.html toan.html khtn.html khxh.html huong-dan.html cau-lenh.html phieu-bai-tap.html rubrik.html can-cu.html favicon.svg assets/site.css assets/site.js cau-lenh.txt`. Neo `#...` phải có thật trong tệp đích (danh mục neo trong mục 6).
4. **Không bịa số hiệu văn bản.** Chỉ được nhắc: Thông báo của Sở GD&amp;ĐT Nghệ An; Công văn 5512/BGDĐT-GDTrH; Thông tư 22/2021/TT-BGDĐT; Thông tư 89/2026/TT-BGDĐT; Thông tư 32/2018/TT-BGDĐT (và chuỗi sửa đổi 20/2021, 13/2022, 17/2025, 101/2026); Thông tư 18/2026/TT-BGDĐT; Thông tư 02/2025/TT-BGDĐT; Công văn 6206/BGDĐT-GDPT; Công văn 3456/BGDĐT-GDPT. Ngoài danh mục này thì viết "theo hướng dẫn của trường", không đặt tên văn bản.
5. **Không nói đã kiểm thử.** Không viết "đã chạy thử", "đã nghiệm thu", "chúng tôi đã tạo". Những gì chưa thử thì diễn đạt là điều kiện cần kiểm tra.
6. **Không cam kết tính năng theo phiên bản.** Tên mục trong giao diện Google/Canva đổi thường xuyên: viết "tìm mục có chữ ...", "bảng chọn bên trái". Khi một tính năng phụ thuộc gói trả phí, phải nói rõ phụ thuộc và bảo người dùng kiểm tra trên tài khoản của chính họ.
7. **Không đệm chữ.** Mỗi câu phải giúp người đọc bấm đúng hoặc biết phải làm gì tiếp. Không mở đầu kiểu "Trong thời đại công nghệ số…".
8. **Không viết đường dẫn đầy đủ của bốn miền Drive/Docs/Sheets/Sites.** Cổng kiểm quét mẫu `(drive|docs|sites|sheets).google.com/<đường dẫn>` vì repo là công cộng. Chỉ viết tên miền trần (`docs.google.com`) hoặc viết bằng chữ ("mở Google Docs"); không kèm `/d/`, `/spreadsheets/d/`, `/forms/d/`, `/presentation/d/`, `/drive/folders/`.
9. **Không dùng ký tự dấu tích.** Cấm `✓ ✔ ☐ ★ → ⇒ •` và mọi ký hiệu thuộc dải U+2600–U+27BF; danh sách việc cần làm dùng `<ul class="check">`, bảng dùng chữ.

## 6. Neo có sẵn trong các trang khác (để liên kết chéo)

- `can-cu.html`: `#bon-vb #khung-gv #khung-hs #ma-chi-bao #ycrd #doi-chieu #con-mo #quy-tac-dt`
- `chuan-bi.html`: `#mo-khoa #thiet-bi #to-chuc #antoan #su-co`
- `quy-trinh-4c.html`: `#su-do #chang-1 #chang-2 #chang-3 #chang-4 #chang-5 #chang-6 #nghiem-thu`
- `cbql.html`: `#muc-tieu #thong-tin #chuan-bi #nhom-a #nhom-b #nhom-c #nhom-d #mau #rubrik #offline`
- `ngu-van.html toan.html khtn.html khxh.html`: `#muc-tieu #thong-tin #chuan-bi #thuc-hanh #cau-lenh #mau #phantap #rubrik #offline`
- `cau-lenh.html`: `#loc #thuvien #quy-tac #offline` và neo từng câu lệnh:
  `#kl-chung-1` (dàn ý 4C), `#kl-chung-2` (Apps Script ra slide),
  `#kl-cbql-1` (kế hoạch năm học), `#kl-cbql-2` (tiện ích tiến độ), `#kl-cbql-3` (slide KPI), `#kl-cbql-4` (biên bản),
  `#kl-ngu-van-1..3`, `#kl-toan-1..3`, `#kl-khtn-1..3`, `#kl-khxh-1..3`
- `rubrik.html`, `phieu-bai-tap.html`: liên kết không neo.

## 7. Trước khi nộp

Tự kiểm tra bằng mắt: đúng 1 `<script src="assets/site.js">`, có `<link rel="icon" href="favicon.svg">`,
`lang="vi"`, `<meta charset="utf-8">`, title ≥ 10 ký tự, description ≥ 40 ký tự, nav đủ **13** liên kết,
đủ 8 section với đúng id, không có ký tự CJK/emoji, không có `http` trong `href`/`src`. Không chạy build,
không sửa `cau-lenh.html`, `cau-lenh.txt`, `assets/*` hay bất kỳ tệp nào khác.
