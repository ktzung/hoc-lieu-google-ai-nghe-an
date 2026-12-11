# Khuôn viết "Phiếu cầm tay chỉ việc" (`ct-<slug>.html`)

Phiếu này khác trang hướng dẫn `hd-`: **đọc từ trên xuống, làm theo từng bước, hết phiếu thì có sản phẩm nộp**.
Mỗi bước là một hành động thật trên màn hình, có đoạn văn bản chép nguyên văn để dán, có kết quả phải thấy,
có nhánh xử lý khi không thấy. Không viết lý thuyết, không viết "thực hiện tương tự bước trên".

Đọc trước khi viết: `scripts/khuon-huong-dan.md` (mục 2 có khung head/nav/footer chép nguyên văn, nav **13**
liên kết; mục 5 có 9 quy tắc nội dung; mục 6 có danh mục neo) và `scripts/khuon-cam-tay.md` này.

## 1. Cấu trúc bảy mục, id cố định

| id | Tên mục | Bắt buộc |
| --- | --- | --- |
| `kich-ban` | Kịch bản tổng | Bảng `.table-scroll > table`: Bước · Việc phải làm · Mốc thời gian · Xong khi. Đủ số dòng bằng đúng số bước. |
| `chuan-bi` | Chuẩn bị 5 phút đầu | `<ul class="check">` 5–8 mục: tệp phải có, dữ liệu phải điền, tài khoản phải bật. Nếu thiếu số thật thì lấy bộ số mẫu ở mục `mau`. |
| `lam` | Làm theo từng bước | `<ol class="steps">`, **8–14 bước**, mỗi `<li>` có `id="b1"`, `id="b2"`… |
| `mau` | Sản phẩm mẫu đã điền | Một `.card` trình bày đúng sản phẩm cuối, kèm dòng ghi rõ dữ liệu là **ví dụ minh họa**. |
| `doi-chieu` | Đối chiếu tiêu chí chấm | Bảng: bước nào tạo ra điểm nào trong rubrik; ô "Đã làm" để thầy cô tick khi in. |
| `nop` | Nộp thế nào | Các việc: đặt tên tệp theo khuôn, chụp minh chứng, dán vào phiếu bài tập, nơi nộp. |
| `mo` | Việc còn mở | 3–5 mục: chỗ phụ thuộc tài khoản, chỗ cần người có thẩm quyền duyệt, công cụ liên quan. Kết bằng liên kết về `hd-<slug>.html`. |

`<ul class="toc">` đầu trang liệt kê đúng bảy mục trên.

## 2. Giải phẫu một bước trong mục `lam`

```html
<li id="b3"><b>Bước 3 · Đặt tên sổ và nạp tệp nguồn</b>
  <p>Mở sổ mới, đặt tên theo khuôn <code>[Mon] [Lop] [Chude] — [ngay]</code>, rồi nạp tệp đã dọn dữ liệu cá nhân.</p>
  <div class="prompt"><header><b id="b3-lenh">Đoạn dán vào ô mô tả sổ</b><button class="copy" data-target="b3-noidung">Sao chép</button></header><pre id="b3-noidung">Toàn bộ văn bản chép nguyên văn, không để chỗ trống chưa điền.</pre><p class="p-meta"><b>Căn cứ</b> …<br><b>Độ tin cậy</b> …</p></div>
  <p class="note-src"><b>Phải thấy:</b> tên sổ hiện ở danh sách bên trái, tệp có trạng thái đã xử lý xong.</p>
  <p class="note-src"><b>Không thấy thì:</b> …</p>
</li>
```

Ràng buộc cứng:
- Mỗi bước ≤ 5 thao tác con, một câu một hành động, mở đầu bằng động từ.
- Toàn phiếu có **1–4 khối `.prompt`**, đúng số ở cột "Khối dán nên có" của bảng mục 4 (không hơn). Mỗi khối phải có đúng một nút `class="copy"` trỏ `data-target` tới id của `<pre>`, và đúng một `<p class="p-meta">` gồm **hai dòng** *Căn cứ* / *Độ tin cậy* ngắt nhau bằng một `<br>` — cổng kiểm đếm số khối, số nhãn, số `<br>` và hai nhãn đậm, sẽ chặn nếu lệch.
- Đoạn dán phải **chép được và dùng được ngay**: điền sẵn nhãn rõ ràng dạng `[tên lớp]`, `[sĩ số]` cho chỗ cần số của trường; cấm ba dấu chấm lửng trong ô vuông, cấm để nguyên đoạn "…".
- Không dùng khối `.prompt` để đựng câu lệnh trùng với kho: nếu cần câu lệnh chuẩn, liên kết về `cau-lenh.html#kl-…` rồi khối dán chỉ chứa phần thao tác riêng của công cụ.
- Bước nào tạo sản phẩm trung gian thì nêu rõ tên tệp phải lưu.

## 3. Số liệu mẫu

Bộ số mẫu phải tự dựng lấy theo đúng ngữ cảnh môn và khối của công cụ, rồi dán nhãn **ví dụ minh họa** ở mục
`mau`. Yêu cầu: cộng trừ khớp, sĩ số hợp lý (30–45), tên người dùng mã `HS01`, `GV01`, mốc thời gian trong năm
học 2026–2027, không trùng với số thật của bất kỳ trường nào. Không được viết số rồi để tổng lệch.

## 4. Bảng mười tám phiếu

| Tệp | Công cụ | Sản phẩm làm ra theo từng bước | Khối dán nên có | Liên kết kho |
| --- | --- | --- | --- | --- |
| `ct-gemini.html` | Gemini | Dàn ý 4C bốn hàng sáu cột của một tiết thật | 1 | `kl-chung-1` |
| `ct-ai-studio.html` | Google AI Studio | Một tệp HTML chạy offline cho web app mô phỏng | 2 | `kl-khtn-3` |
| `ct-notebooklm.html` | NotebookLM | Sổ tra cứu văn bản chỉ đạo + bản tổng hợp biên bản | 2 | `kl-khxh-1`, `kl-cbql-4` |
| `ct-veo-3.html` | Veo 3 | Một video ngắn kèm nhãn mô phỏng đưa vào slide | 2 | `kl-ngu-van-2` |
| `ct-canvas.html` | Canvas | Bản kịch bản bài giảng đã sửa qua ba vòng | 1 | `kl-ngu-van-1` |
| `ct-gems.html` | Gems | Một trợ lý chấm theo rubrik của trường | 2 | `kl-ngu-van-3` |
| `ct-appsheet.html` | AppSheet | Ứng dụng xem–sửa tiến độ trên điện thoại từ bảng có sẵn | 1 | `kl-cbql-2` |
| `ct-forms.html` | Forms | Bộ đề 12 câu tự chấm theo ma trận 4 mức | 2 | `kl-toan-2`, `kl-toan-1` |
| `ct-calendar.html` | Calendar | Lịch năm học của tổ có mốc nộp và người phụ trách | 1 | `kl-cbql-1` |
| `ct-gmail.html` | Gmail | Hộp thư có nhãn và bộ lọc cho hồ sơ tập huấn | 2 | `kl-cbql-4` |
| `ct-docs.html` | Docs | Giáo án bản mềm đúng thể thức, có lịch sử phiên bản | 1 | `kl-cbql-1` |
| `ct-sheets.html` | Sheets | Bảng ma trận đề 4 mức có kiểm tra nhập liệu | 2 | `kl-toan-1` |
| `ct-slides.html` | Slides | Bài giảng 12–16 trang xuất tệp mở được trên Windows | 1 | `kl-chung-2` |
| `ct-drive.html` | Drive | Cây thư mục đợt tập huấn + liên kết chia sẻ đúng quyền | 1 | `kl-khxh-1` |
| `ct-apps-script.html` | Apps Script | Đoạn mã chạy trên bản sao, tạo slide từ dàn ý đã duyệt | 2 | `kl-chung-2` |
| `ct-canva.html` | Canva | Áp phích/phiếu học tập xuất ảnh và PDF không bản quyền vướng | 1 | `kl-khxh-3` |
| `ct-chatgpt.html` | ChatGPT | Bộ mã LaTeX biên dịch được + bản phản biện có giả định | 2 | `kl-toan-3` |
| `ct-claude.html` | Claude | Danh mục yêu cầu tách từ văn bản dài + phương án tình huống | 2 | `kl-khxh-3` |

## 5. Các ràng buộc kế thừa từ khuôn hướng dẫn

Chỉ dùng lớp CSS đã có. Không liên kết ra ngoài. Không emoji, không ký hiệu dấu tích hay mũi tên, không CJK,
không U+00A0, không đường dẫn đầy đủ của các miền Drive/Docs/Sheets/Sites. Không nêu số hiệu văn bản ngoài
danh mục cho phép. Không khẳng định đã chạy thử. Trang dùng `<span class="mark">` hai chữ cái của công cụ.

Kết trang bằng `.pager`: trái về `huong-dan.html` ("Cụm hướng dẫn" / "18 công cụ"), phải về
`hd-<slug>.html` ("Bản giải thích" / "Vì sao làm thế").

## 6. Những chữ cổng kiểm `kiem-tra.mjs` sẽ soi (đọc trước khi viết)

Không chạy cổng khi viết — chỉ viết đúng để cổng xanh khi bàn giao.

- `<head>`: lấy khung của `ct-gemini.html`, đổi `<title>` (≥10 ký tự) và `<meta name="description">` (≥40 ký tự, phải nêu tên công cụ và sản phẩm của phiếu). `<span class="mark">` là **hai chữ cái** của công cụ. `<p class="eyebrow">Phiếu cầm tay chỉ việc · <span class="pill">…</span></p>` — lấy đúng mức pill ở trang `hd-` tương ứng.
- `<nav class="top">`: chép nguyên văn **13** liên kết từ `ct-gemini.html`, không thêm không bớt. Footer chép nguyên văn.
- Bảy id cố định, đúng thứ tự: `kich-ban` `chuan-bi` `lam` `mau` `doi-chieu` `nop` `mo`; `<ul class="toc">` liệt kê đủ bảy.
- Bước phải mở đầu chính xác bằng `<li id="b1">`, `<li id="b2">`…, đánh số liên tục từ `b1`, không thêm class. Các `<li>` trong mục `nop` **không** có id.
- Bảng kịch bản: số dòng chứa `<td>` tính từ `id="kich-ban"` đến `</table>` đầu tiên phải **bằng đúng số bước**.
- Mỗi khối dán: đúng một nút `class="copy"`, đúng một `<p class="p-meta">`, nhãn có **đúng một** `<br>` và **đúng hai** thẻ `<b>` mở đầu là *Căn cứ* và *Độ tin cậy*. Số khối dán bằng đúng cột "Khối dán nên có" ở bảng mục 4.
- Cấm tuyệt đối: ký tự CJK và ký tự khoảng rộng; emoji và các ký hiệu dấu tích, ô vuông, mũi tên; U+00A0; mọi liên kết ngoài bắt đầu bằng `http` hoặc `//`; đường dẫn đầy đủ của miền Drive/Docs/Sheets/Sites; email; số điện thoại; dãy 12 chữ số; các chuỗi `TODO`, `Lorem ipsum`, `{{`, `[...]`, `placeholder`; và cả cụm **"chưa viết"** (cổng quét nhầm — hãy dùng "chưa làm được").
- Không liên kết tới tệp `ct-` khác (các phiếu chưa kịp dựng cùng lúc); muốn chỉ sang công cụ kế tiếp thì liên kết trang `hd-` của công cụ đó.
- Chỉ được liên kết neo cross-page mà bạn đã mở tệp đích kiểm tra `id="…"` có thật.
- Chi phí gói trả phí luôn ghi là **mức tham khảo** kèm nhắc tự kiểm tra trên tài khoản. Không khẳng định đã chạy thử; đoạn mã do nhóm soạn thì *Độ tin cậy* ghi "chưa chạy thử trên tài khoản của thầy cô".
- Độ dài 170–215 dòng.

## 7. Mẫu đã duyệt

`ct-gemini.html` là mẫu chuẩn: 10 bước, 1 khối dán, nhãn hai dòng, bảng kịch bản 10 dòng, sản phẩm mẫu dán nhãn ví dụ minh họa. Tệp nào lệch hình thức so với mẫu mà không có lý do chuyên môn thì sửa theo mẫu.


## 8. Tự kiểm trước khi nộp

Trước khi nộp, tự đếm: 7 mục đúng id, đủ 8–14 bước có id `b1`…, số khối `.prompt` bằng số
nút `.copy` bằng số nhãn `.p-meta`, mỗi nhãn đúng hai dòng, bảng kịch bản có số dòng bằng số bước, sản phẩm
mẫu có nhãn ví dụ, không chỗ nào viết "làm tương tự". Không chạy build, không chạy cổng, không sửa tệp khác.
