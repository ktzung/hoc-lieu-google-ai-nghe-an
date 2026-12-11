// Dựng kho câu lệnh từ chính các trang học liệu, không chép tay lại nội dung.
// Chạy: node scripts/build-kho-cau-lenh.mjs
import {readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const NGUON = [
  {file: "quy-trinh-4c.html", nhom: "Dùng chung", ten: "Dùng chung"},
  {file: "cbql.html", nhom: "Cán bộ quản lý", ten: "CBQL"},
  {file: "ngu-van.html", nhom: "Ngữ văn", ten: "Ngữ văn"},
  {file: "toan.html", nhom: "Toán", ten: "Toán"},
  {file: "khtn.html", nhom: "KHTN", ten: "KHTN"},
  {file: "khxh.html", nhom: "KHXH", ten: "KHXH"},
];
const slug = {"Dùng chung": "chung", "Cán bộ quản lý": "cbql", "Ngữ văn": "ngu-van", "Toán": "toan", "KHTN": "khtn", "KHXH": "khxh"};

const cards = [];
const txt = [];
// Bỏ thẻ trong nhãn Căn cứ / Độ tin cậy để bản .txt đọc được trên Notepad.
const plain = (frag) => frag
  .replace(/<br\s*\/?>/g, "\n")
  .replace(/<[^>]+>/g, "")
  .split("\n")
  .map((x) => unesc(x).replace(/\s+/g, " ").trim())
  .filter(Boolean);

for (const src of NGUON) {
  const html = readFileSync(join(root, src.file), "utf8");
  const blocks = [...html.matchAll(/<div class="prompt">\s*<header><b id="([^"]+)">([\s\S]*?)<\/b>[\s\S]*?<pre id="([^"]+)">([\s\S]*?)<\/pre>(?:\s*<p class="p-meta">([\s\S]*?)<\/p>)?/g)];
  blocks.forEach((b, i) => {
    const [, anchor, label, oldBodyId, body, meta] = b;
    if (!oldBodyId.startsWith(anchor) || !oldBodyId.endsWith("-body")) throw new Error("Cặp id câu lệnh không nhất quán ở " + src.file + ": " + anchor + " / " + oldBodyId);
    if (!meta) throw new Error("Thiếu nhãn Căn cứ / Độ tin cậy ở " + src.file + " · " + anchor);
    const nhan = plain(meta);
    if (nhan.length !== 2) throw new Error("Nhãn ở " + src.file + " · " + anchor + " phải có đúng hai dòng Căn cứ và Độ tin cậy, đang có " + nhan.length);
    const id = `kl-${slug[src.nhom]}-${i + 1}`;
    cards.push(
      `    <article class="lib" data-group-item="${slug[src.nhom]}">\n` +
      `      <p class="kicker">${esc(src.nhom)}</p>\n` +
      `      <div class="prompt">\n` +
      `        <header><b id="${id}">${label}</b><button class="copy" data-target="${id}-body">Sao chép</button></header>\n` +
      `        <pre id="${id}-body">${body}</pre>\n` +
      `        <p class="p-meta">${meta}</p>\n` +
      `      </div>\n` +
      `      <p class="lib-src"><a href="${src.file}#${anchor}">Xem trong trang ${esc(src.ten === "Dùng chung" ? "Quy trình 4C" : src.ten)}</a></p>\n` +
      `    </article>`
    );
    txt.push(
      "=== " + src.nhom + " · " + unesc(label).trim() + " ===\n\n" + unesc(body).trim() + "\n\n" +
      nhan.map((l) => "* " + l).join("\n") + "\n\n" + "-".repeat(70) + "\n"
    );
  });
}
if (cards.length < 12) throw new Error("Chỉ trích được " + cards.length + " câu lệnh — ít hơn dự kiến, kiểm tra lại mẫu HTML.");

const soThe = cards.length;
const shell = readFileSync(join(root, "ngu-van.html"), "utf8");
const headOnly = shell.slice(0, shell.indexOf("</head>") + 7)
  .replace(/<title>[\s\S]*?<\/title>/, "<title>Kho câu lệnh · Học liệu Google &amp; AI Nghệ An 2026</title>")
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Toàn bộ câu lệnh mẫu của bộ học liệu, nhóm theo đối tượng, mỗi câu kèm nhãn Căn cứ và Độ tin cậy. Kèm bản văn bản tải về dùng khi mất mạng.">');
const nav = (shell.match(/<nav class="top">[\s\S]*?<\/nav>/) || [""])[0];
if (!nav) throw new Error("Không lấy được thanh điều hướng từ trang mẫu.");

const filterBtns = NGUON.map((s) => `      <button class="f-btn" data-group="${slug[s.nhom]}">${esc(s.ten)}</button>`).join("\n");

const trang = `${headOnly}
<body data-nhom="congcu">
<header class="site">
  <div class="wrap">
    <div>
      <p class="eyebrow">Dùng chung cho cả 5 nhóm</p>
      <h2 class="page">Kho câu lệnh</h2>
      <p class="lead">Tổng hợp ${soThe} câu lệnh từ các trang học liệu, lấy nguyên văn nên không lệch với bản đang dùng trong bài. Đây không phải danh sách "câu lệnh hay": mỗi câu đều có chỗ [dữ liệu thật] bắt buộc điền và ràng buộc chống bịa số liệu. Chân mỗi thẻ có hai nhãn — <b>Căn cứ</b> nói câu lệnh đứng trên văn bản nào (hoặc không đứng trên văn bản nào), <b>Độ tin cậy</b> nói phần nào dùng được ngay và phần nào bắt buộc kiểm lại. Lọc theo nhóm, bấm Sao chép, dán vào Gemini hoặc Google AI Studio.</p>
    </div>
    <div class="brand"><span class="mark">CL</span><div><strong style="font-size:14px">Học liệu Google &amp; AI</strong><p class="lead" style="font-size:13px;margin:0">Nghệ An · Đợt bồi dưỡng chuyên sâu</p></div></div>
  </div>
</header>
${nav}
<main class="wrap">
<ul class="toc">
  <li><a href="#loc">Lọc theo nhóm</a></li>
  <li><a href="#thuvien">Thư viện ${soThe} câu lệnh</a></li>
  <li><a href="#quy-tac">Năm quy tắc trước khi gửi</a></li>
  <li><a href="#offline">Bản dùng khi mất mạng</a></li>
</ul>

<section class="band" id="loc">
  <h2>Lọc theo nhóm</h2>
  <div class="filters">
      <button class="f-btn on" data-group="all">Tất cả</button>
${filterBtns}
  </div>
</section>

<section class="band" id="thuvien">
  <h2>Thư viện câu lệnh</h2>
  <div class="lib-list">
${cards.join("\n")}
  </div>
</section>

<section class="band" id="quy-tac">
  <h2>Năm quy tắc trước khi gửi</h2>
  <ol class="steps">
    <li><b>Đọc nhãn Căn cứ trước</b><p>Nhãn ghi "không dựa văn bản nào" nghĩa là khuôn này do nhóm soạn — sửa thoải mái. Nhãn dẫn một thông tư thì phải giữ đúng những gì thông tư đó quy định, đừng để AI đổi tên hoạt động hay đổi số mức.</p></li>
    <li><b>Điền hết ô vuông</b><p>[tên văn bản], [lớp], [45 phút]... Còn ô trống là AI tự chọn hộ, và chọn bừa. Gửi lại từ đầu nếu phát hiện quên một ô.</p></li>
    <li><b>Dán dữ liệu thật, đừng kể về dữ liệu</b><p>Dán nguyên văn đoạn trích, bảng số liệu, ma trận đề. "Tôi có một đoạn trích nói về..." cho kết quả chung chung không dùng được.</p></li>
    <li><b>Giữ ràng buộc chống bịa</b><p>Câu "đánh dấu [cần kiểm chứng] chỗ bạn suy đoán" và "nếu thiếu dữ liệu thì dừng lại hỏi tôi" là hai câu quan trọng nhất trong mọi khuôn. Đừng cắt đi cho ngắn.</p></li>
    <li><b>Người duyệt quyết</b><p>Sản phẩm AI trả về là bản nháp để sửa, không phải nội dung đưa ngay vào hồ sơ. Với số liệu và văn bản pháp quy, phải truy về nguồn trước khi dùng.</p></li>
  </ol>
</section>

<section class="band" id="offline">
  <h2>Bản dùng khi mất mạng</h2>
  <p>Bản văn phẳng của ${soThe} câu lệnh kèm hai nhãn Căn cứ và Độ tin cậy, mở bằng Notepad, Word hoặc Google Docs, phát giấy cho học viên khi mạng chậm:</p>
  <p><a class="cta" href="cau-lenh.txt" download>Tải kho câu lệnh (.txt)</a></p>
  <p class="note-src">Trang này in được: Ctrl/Cmd + P, các nút Sao chép tự ẩn khi in.</p>
</section>
</main>
<footer class="site"><div class="wrap"><p>Học liệu bồi dưỡng chuyên sâu AI, Hệ sinh thái Google và Năng lực số cho cán bộ quản lý, giáo viên THCS Nghệ An — đợt tháng 12/2026.</p></div></footer>
<script src="assets/site.js"></script>
</body>
</html>
`;

writeFileSync(join(root, "cau-lenh.html"), trang);
writeFileSync(join(root, "cau-lenh.txt"),
  "KHO CAU LENH - BO HOC LIEU AI, HE SINH THAI GOOGLE VA NANG LUC SO\nNghe An, dot boi duong chuyen sau thang 12/2026\n" + "-".repeat(70) + "\n\n" +
  txt.join("\n") + "\n" + soThe + " cau lenh. Dien het o [vuong] bang du lieu that truoc khi gui; giu nguyen hai cau chong bia so lieu.\n");

console.log("PASS: cau-lenh.html + cau-lenh.txt — " + soThe + " câu lệnh");
for (const s of NGUON) console.log("  " + s.nhom + ": " + txt.filter((t) => t.startsWith("=== " + s.nhom + " ·")).length);
