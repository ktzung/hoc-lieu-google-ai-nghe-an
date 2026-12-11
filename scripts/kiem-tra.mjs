// Kiểm tra toàn bộ site trước khi phát hành. Chạy: node scripts/kiem-tra.mjs
import {readFileSync, readdirSync, existsSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";
import assert from "node:assert/strict";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = readdirSync(root).filter((f) => f.endsWith(".html")).sort();
const CAN_CO = ["index.html", "chuan-bi.html", "quy-trinh-4c.html", "cbql.html", "ngu-van.html", "toan.html", "khtn.html", "khxh.html", "huong-dan.html", "cau-lenh.html", "phieu-bai-tap.html", "rubrik.html", "can-cu.html"];
for (const f of CAN_CO) assert.ok(pages.includes(f), "thiếu trang " + f);
assert.ok(existsSync(join(root, "cau-lenh.txt")), "thiếu cau-lenh.txt — chạy node scripts/build-kho-cau-lenh.mjs");
assert.ok(existsSync(join(root, ".nojekyll")), "thiếu .nojekyll — GitHub Pages sẽ chạy Jekyll và hỏng build vì chuỗi {{ trong scripts/khuon-*.md");
assert.ok(pages.length >= CAN_CO.length, "số trang ít bất thường: " + pages.length);

const CJK = /[\u3000-\u30ff\u3400-\u9fff\uac00-\ud7af\uff00-\uffef]/;
const NON_ASCII_LAT = /[āăâêôơưđĀĂÂÊÔƠƯĐ]/;
let totalLinks = 0;
const bao = [];

for (const f of pages) {
  const s = readFileSync(join(root, f), "utf8");

  const cjk = s.match(new RegExp(CJK.source, "g"));
  assert.ok(!cjk, f + ": còn " + (cjk || []).length + " ký tự CJK/fullwidth — sửa lại thành tiếng Việt");

  assert.ok(/<link rel="icon" href="favicon\.svg">/.test(s), f + ': thiếu <link rel="icon" href="favicon.svg"> — trình duyệt sẽ đòi favicon.ico và báo 404');
  assert.ok(/<html lang="vi">/.test(s), f + ": thiếu lang=\"vi\"");
  assert.ok(/<meta charset="utf-8">/.test(s), f + ": thiếu khai báo charset");
  assert.ok(/<meta name="viewport"/.test(s), f + ": thiếu viewport");
  assert.ok(/<title>([^<]{10,})<\/title>/.test(s), f + ": title thiếu hoặc quá ngắn");
  assert.ok(/<meta name="description" content="[^"]{40,}">/.test(s), f + ": meta description thiếu hoặc quá ngắn");

  const ext = [...s.matchAll(/(?:src|href)="(?:https?:)?\/\/[^"]*"/g)];
  assert.ok(ext.length === 0, f + ": có liên kết ra ngoài (" + ext.length + ") — site phải chạy offline: " + ext.map((m) => m[0]).join(" "));
  assert.equal((s.match(/<script src="assets\/site\.js">/g) || []).length, 1, f + ": thiếu hoặc trùng script điều hướng");
  assert.ok(/<link rel="stylesheet" href="assets\/site\.css">/.test(s), f + ": thiếu stylesheet nội bộ");

  const nav = s.match(/<nav class="top">[\s\S]*?<\/nav>/);
  assert.ok(nav, f + ": thiếu thanh điều hướng");
  const navLinks = [...nav[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(navLinks.length, 13, f + ": điều hướng phải có 13 liên kết, đang có " + navLinks.length);

  const links = [...s.matchAll(/href="([^"#][^"]*?)(?:#[^"]*)?"/g)]
    .map((m) => m[1])
    .filter((h) => !/^(mailto:|tel:|javascript:)/.test(h));
  const dead = [...new Set(links)].filter((h) => !existsSync(join(root, h)));
  assert.ok(dead.length === 0, f + ": liên kết gãy → " + dead.join(", "));
  totalLinks += links.length;

  for (const b of s.matchAll(/<button class="copy" data-target="([^"]+)">/g)) {
    assert.ok(new RegExp('id="' + b[1] + '"').test(s), f + ": nút Sao chép trỏ tới id không tồn tại: " + b[1]);
  }
  const soPrompt = (s.match(/<div class="prompt">/g) || []).length;
  const soCopy = (s.match(/class="copy"/g) || []).length;
  assert.equal(soPrompt, soCopy, f + ": số khối câu lệnh (" + soPrompt + ") khác số nút Sao chép (" + soCopy + ")");
  const soNhan = (s.match(/<p class="p-meta">/g) || []).length;
  assert.equal(soPrompt, soNhan, f + ": số khối câu lệnh (" + soPrompt + ") khác số nhãn Căn cứ (" + soNhan + ")");

  for (const a of s.matchAll(/<a href="#([^"]+)"/g)) {
    assert.ok(new RegExp('id="' + a[1] + '"').test(s), f + ": mục lục trỏ tới neo không có: #" + a[1]);
  }
  // Neo cross-page: can-cu.html#ycrd phai ton tai trong tren can-cu.html that.
  for (const a of s.matchAll(/<a href="([a-z0-9-]+\.html)#([^"]+)"/g)) {
    const khac = readFileSync(join(root, a[1]), "utf8");
    assert.ok(new RegExp('id="' + a[2] + '"').test(khac), f + ": neo " + a[1] + "#" + a[2] + " không tồn tại trong " + a[1]);
  }
  assert.ok(!/TODO|Lorem ipsum|\{\{|\[\.\.\.\]|chưa viết|placeholder/i.test(s), f + ": còn placeholder chưa viết xong");
  assert.ok(!s.includes(String.fromCharCode(160)), f + ": có ký tự U+00A0 — dễ hỏng khi copy sang Word");

  const ids = [...s.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, f + ": có id trùng nhau trong cùng một trang");

  const emoji = s.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
  assert.ok(!emoji, f + ": có emoji (" + (emoji || []).join("") + ") — bộ học liệu không dùng emoji");

  if (!NON_ASCII_LAT.test(s)) bao.push(f + ": cảnh báo — không thấy ký tự có dấu tiếng Việt, kiểm tra lại encoding");
}

const css = readFileSync(join(root, "assets/site.css"), "utf8");
const js = readFileSync(join(root, "assets/site.js"), "utf8");
assert.ok(!/@import\s+url|https?:\/\//.test(css), "site.css tham chiếu tài nguyên ngoài");
assert.ok(!/https?:\/\//.test(js), "site.js gọi ra ngoài");
for (const cls of ["band", "card", "prompt", "copy", "steps", "check", "pill", "toc", "pager", "kicker", "cta", "f-btn", "lib", "p-meta", "figure", "hero", "grp", "gtoggle", "gdrop", "navtoggle"]) {
  assert.ok(css.includes("." + cls), "site.css thiếu định nghĩa ." + cls + " đang được trang dùng");
}

const txt = join(root, "cau-lenh.txt");
if (existsSync(txt)) {
  const n = (readFileSync(txt, "utf8").match(/^=== /gm) || []).length;
  assert.ok(n >= 12, "cau-lenh.txt chỉ có " + n + " câu lệnh");
}

// Mọi công cụ Thông báo nêu tên phải xuất hiện ở ít nhất một trang.
const toanBo = pages.map((f) => readFileSync(join(root, f), "utf8")).join("\n");
const dungTen = ["Gemini", "Google AI Studio", "NotebookLM", "Veo 3", "Canvas", "Gems", "AppSheet", "Forms", "Calendar", "Apps Script", "Gmail", "Docs", "Sheets", "Slides", "Drive", "Canva", "Claude", "ChatGPT", "4C"];
const thieu = dungTen.filter((t) => !toanBo.toLowerCase().includes(t.toLowerCase()));
assert.ok(thieu.length === 0, " Thông báo nêu nhưng học liệu chưa nhắc: " + thieu.join(", "));

// Mỗi trang khối phải nêu đúng sản phẩm Phụ lục yêu cầu nộp.
for (const [f, canCo] of [["cbql.html", ["Kế hoạch", "tiến độ", "biểu đồ"]], ["ngu-van.html", ["Veo 3", "trò chơi"]], ["toan.html", ["Forms", "LaTeX"]], ["khtn.html", ["mô phỏng", "4C"]], ["khxh.html", ["Grounded AI", "pháp luật"]]]) {
  const s = readFileSync(join(root, f), "utf8");
  const thieu = canCo.filter((t) => !s.toLowerCase().includes(t.toLowerCase()));
  assert.ok(thieu.length === 0, f + ": thiếu nội dung bắt buộc của Phụ lục → " + thieu.join(", "));
}
// Repo là PUBLIC — quét thông tin cá nhân và khóa bí mật trước khi đẩy.
const mauCan={
  "email":/[\w.+-]+@[\w-]+\.[\w.]{2,}/g,
  "so dien thoai":/(?:\b0\d{9}\b|\+84\d{9,10}\b)/g,
  "so dinh danh 12 chu so":/\b\d{12}\b/g,
  "lien ket Google that":/(?:drive|docs|sites|sheets)\.google\.com\/[^\s"<>]{6,}/gi,
  "khai bao khoa/bi mat":/(?:api[_-]?key|secret|token|password|mat khau)\s*[:=]\s*\S{8,}/gi
};
for (const f of [...pages, "README.md", "cau-lenh.txt", "assets/site.js", "assets/site.css"]) {
  if (!existsSync(join(root, f))) continue;
  const s = readFileSync(join(root, f), "utf8");
  for (const [ten, re] of Object.entries(mauCan)) {
    const hits = [...s.matchAll(new RegExp(re.source, re.flags))];
    assert.ok(hits.length === 0, f + ": nghi ngờ " + ten + " → " + hits.slice(0, 2).map((m) => m[0].slice(0, 50)).join(" | ") + " (repo public, phải ẩn hoặc viết thành ví dụ)");
  }
}

// Bảng chỉ báo phải nói rõ NC1 chưa xác định được nguồn.
const cancu = readFileSync(join(root, "can-cu.html"), "utf8");
assert.ok(/NC1[\s\S]{0,400}(chưa|Không)/.test(cancu), "can-cu.html: chưa ghi rõ trạng thái NC1");
assert.ok(/quy ước của tài liệu bồi dưỡng/.test(cancu), "can-cu.html: thiếu nhãn quy ước cho mã chỉ báo");

// Cum huong dan tung cong cu: du 18 trang, moi trang du 8 muc, trang tong phai neu ten.
const hdPages = pages.filter((f) => f.startsWith("hd-"));
assert.ok(hdPages.length >= 18, "cụm hướng dẫn mới có " + hdPages.length + " trang, phải đủ 18 công cụ");
const hub = readFileSync(join(root, "huong-dan.html"), "utf8");
for (const f of hdPages) {
  const s = readFileSync(join(root, f), "utf8");
  assert.ok(hub.includes('href="' + f + '"'), "huong-dan.html không liên kết tới " + f);
  for (const id of ["dung-gi", "dieu-kien", "bat-dau", "quy-trinh", "lenh", "kiem-chung", "loi", "mat-mang"]) {
    assert.ok(new RegExp('id="' + id + '"').test(s), f + ": thiếu mục #" + id + " theo khuôn");
  }
  assert.ok(!/<div class="prompt">/.test(s), f + ": trang hướng dẫn không chứa khối câu lệnh — liên kết về cau-lenh.html");
  assert.ok(/href="huong-dan\.html"/.test(s), f + ": thiếu pager về trang tổng huong-dan.html");
}

// Cum phieu cam tay chi viec: du 18 phieu, bay muc co dinh, buoc danh so, lien ket ve ban giai thich.
const ctPages = pages.filter((f) => f.startsWith("ct-"));
// CT_MIN chỉ dùng khi đang viết từng phiếu; mặc định phát hành là 18.
assert.ok(ctPages.length >= Number(process.env.CT_MIN || 18), "phiếu cầm tay mới có " + ctPages.length + " trang, phải đủ 18 công cụ");
for (const f of ctPages) {
  const s = readFileSync(join(root, f), "utf8");
  assert.ok(hub.includes('href="' + f + '"'), "huong-dan.html không liên kết tới " + f);
  for (const id of ["kich-ban", "chuan-bi", "lam", "mau", "doi-chieu", "nop", "mo"]) {
    assert.ok(new RegExp('id="' + id + '"').test(s), f + ": thiếu mục #" + id + " theo khuôn phiếu");
  }
  const buoc = [...s.matchAll(/<li id="(b\d+)">/g)].map((m) => m[1]);
  assert.ok(buoc.length >= 8 && buoc.length <= 14, f + ": có " + buoc.length + " bước, khuôn yêu cầu 8–14");
  assert.deepEqual(buoc, buoc.map((_, i) => "b" + (i + 1)), f + ": bước phải đánh số liên tục từ b1");
  const dongBang = (s.split('id="kich-ban"')[1] || "").split("</table>")[0];
  const dongKichBan = dongBang.split("</tr>").filter((r) => /<td[\s>]/.test(r)).length;
  assert.equal(dongKichBan, buoc.length, f + ": bảng kịch bản có " + dongKichBan + " dòng nhưng phiếu có " + buoc.length + " bước");
  const khoi = (s.match(/<div class="prompt">/g) || []).length;
  assert.ok(khoi >= 1 && khoi <= 4, f + ": có " + khoi + " khối dán, khuôn cho phép 1–4");
  for (const m of s.matchAll(/<p class="p-meta">([\s\S]*?)<\/p>/g)) {
    assert.equal((m[1].match(/<br>/g) || []).length, 1, f + ": nhãn căn cứ phải gồm đúng hai dòng ngắt nhau bằng <br>");
    assert.equal((m[1].match(/<b>/g) || []).length, 2, f + ": nhãn thiếu hai nhãn đậm Căn cứ / Độ tin cậy");
    assert.ok(/Căn cứ/.test(m[1]) && /Độ tin cậy/.test(m[1]), f + ": nhãn phải mở đầu bằng Căn cứ và Độ tin cậy");
  }
  assert.ok(/href="hd-[a-z0-9-]+\.html"/.test(s), f + ": thiếu liên kết về bản giải thích hd-<công cụ>.html");
  assert.ok(/ví dụ minh họa/.test(s), f + ": sản phẩm mẫu chưa dán nhãn ví dụ minh họa");
  assert.ok(!/làm tương tự|làm như bước trên|tương tự bước trên/i.test(s), f + ': phiếu không được viết tắt kiểu "làm tương tự"');
}

// Dieu huong dang cum va anh minh hoa SVG noi bo (lop giao dieu 12-2026).
const NHOM_MAU = ["ngu-van", "toan", "khtn", "khxh", "cbql", "congcu"];
const dungAnh = new Set();
for (const f of pages) {
  const s = readFileSync(join(root, f), "utf8");
  const nav = s.match(/<nav class="top">[\s\S]*?<\/nav>/)[0];
  assert.equal((nav.match(/<li class="grp">/g) || []).length, 3, f + ": điều hướng phải gói thành 3 cụm thả");
  assert.equal((nav.match(/<button class="gtoggle"/g) || []).length, 3, f + ": mỗi cụm phải có đúng một nút mở");
  assert.equal((nav.match(/<div class="gdrop"/g) || []).length, 3, f + ": mỗi cụm phải có đúng một bảng thả");
  assert.ok(/<button class="navtoggle"/.test(nav), f + ": thiếu nút Danh mục cho màn hẹp");
  for (const c of nav.matchAll(/aria-controls="([^"]+)"/g)) {
    assert.ok(new RegExp('id="' + c[1] + '"').test(nav), f + ": nút điều hướng trỏ tới id không có trong nav: " + c[1]);
  }
  const than = (s.match(/<body([^>]*)>/) || [, ""])[1];
  const nhom = (than.match(/data-nhom="([^"]+)"/) || [])[1];
  if (nhom) {
    assert.ok(NHOM_MAU.includes(nhom), f + ': data-nhom="' + nhom + '" không có bảng màu nào tương ứng');
    assert.ok(css.includes('data-nhom="' + nhom + '"'), f + ": site.css thiếu định nghĩa màu cho nhóm " + nhom);
  }
  for (const im of s.matchAll(/<img\b[^>]*>/g)) {
    const tag = im[0];
    const src = (tag.match(/src="([^"]+)"/) || [])[1];
    assert.ok(src, f + ": thẻ img thiếu src");
    assert.ok(!/^https?:/.test(src) && !src.startsWith("//"), f + ": ảnh gọi ra ngoài — " + src);
    assert.ok(existsSync(join(root, src)), f + ": thiếu tệp ảnh " + src);
    dungAnh.add(src);
    const alt = (tag.match(/alt="([^"]*)"/) || [])[1];
    assert.ok(alt && alt.length > 25, f + ": ảnh " + src + " thiếu alt mô tả — người đọc màn hình không biết sơ đồ nói gì");
    assert.ok(/<figcaption>[\s\S]{25,}?<\/figcaption>/.test(s), f + ": ảnh " + src + " cần chú thích trong figcaption");
  }
  for (const fg of s.matchAll(/<figure class="figure">([\s\S]*?)<\/figure>/g)) {
    assert.equal((fg[1].match(/<img\b/g) || []).length, 1, f + ": một figure phải chứa đúng một ảnh");
    assert.ok(/<figcaption>/.test(fg[1]), f + ": figure thiếu figcaption giải thích sơ đồ");
  }
}

const thuAnh = join(root, "assets", "img");
const danhSachAnh = existsSync(thuAnh) ? readdirSync(thuAnh).filter((x) => x.endsWith(".svg")).sort() : [];
assert.ok(danhSachAnh.length >= 6, "assets/img mới có " + danhSachAnh.length + " ảnh minh họa, kế hoạch là 6 ảnh sơ đồ");
for (const f of danhSachAnh) {
  const s = readFileSync(join(thuAnh, f), "utf8");
  assert.ok(/^<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(s), f + ": thiếu khai báo namespace SVG");
  assert.ok(/^<svg\b[^>]*role="img"/.test(s), f + ': svg thiếu role="img"');
  assert.ok(!/href="https?:|xlink:|<script|<image|<use\b/i.test(s), f + ": svg gọi tài nguyên ngoài hoặc chứa script");
  assert.ok(!CJK.test(s), f + ": svg còn ký tự CJK/fullwidth");
  assert.ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(s), f + ": svg có emoji");
  assert.ok(!/TODO|Lorem ipsum|\{\{|placeholder/i.test(s), f + ": svg còn ô chưa viết xong");
  assert.ok(pages.some((p) => readFileSync(join(root, p), "utf8").includes('src="assets/img/' + f + '"')), f + ": ảnh này không trang nào dùng — hoặc chưa chèn, hoặc để rác");
}

console.log("PASS: " + pages.length + " trang · " + totalLinks + " liên nội bộ đều còn sống · 0 liên kết ngoài · 0 CJK · 0 emoji");
console.log("PASS: site.css/site.js không gọi tài nguyên ngoài");
if (bao.length) console.log("LƯU Ý:\n  " + bao.join("\n  "));
