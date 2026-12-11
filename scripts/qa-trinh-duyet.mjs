// QA trình duyệt thật: lỗi console, tràn ngang, nút Sao chép, bộ lọc kho câu lệnh.
// Chạy: node scripts/qa-trinh-duyet.mjs [ten-trang.html ...]
// Cần một server tĩnh: python3 -m http.server 8899 (chạy ở thư mục gốc site)
import {createRequire} from "node:module";
import {argv} from "node:process";
import {readdirSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";

const require = createRequire("/Users/ktdung/02_TEACHING/01_Courses/2026_Tap huan Nghe An/thcs-ai-nghe-an-2026-site/");
const {chromium} = require("playwright");

const BASE = process.env.BASE || "http://127.0.0.1:8899";
const PAGES = argv.slice(2).filter((a) => a.endsWith(".html"));
const danhSach = PAGES.length ? PAGES : readdirSync(join(dirname(fileURLToPath(import.meta.url)), "..")).filter((f) => f.endsWith(".html")).sort();
const manHinh = [{w: 1440, h: 900}, {w: 1024, h: 768}, {w: 768, h: 1024}, {w: 390, h: 844}];

const browser = await chromium.launch({channel: "chrome"});
let loi = 0;
const ketQua = [];

for (const trang of danhSach) {
  const dong = [trang.padEnd(21)];
  for (const m of manHinh) {
    const ctx = await browser.newContext({viewport: {width: m.w, height: m.h}, permissions: ["clipboard-read", "clipboard-write"]});
    const p = await ctx.newPage();
    const consoleLoi = [];
    const browserLoi = [];
    p.on("console", (e) => { if (e.type() === "error") consoleLoi.push(e.text().slice(0, 120)); });
    p.on("pageerror", (e) => browserLoi.push(String(e).slice(0, 120)));
    p.on("requestfailed", (r) => browserLoi.push("request failed: " + r.url().slice(0, 90)));
    try {
      await p.goto(BASE + "/" + trang, {waitUntil: "load", timeout: 20000});
    } catch (e) {
      dong.push("LOAD-FAIL");
      loi++;
      await ctx.close();
      continue;
    }
    const ket = await p.evaluate(() => {
      const h = document.documentElement;
      const tran = h.scrollWidth - h.clientWidth;
      let nangNhat = null;
      document.querySelectorAll("main *").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.right > h.clientWidth + 2 && r.width > 40) {
          if (!nangNhat || r.right > nangNhat.right) nangNhat = {right: Math.round(r.right), tag: el.tagName, cls: (el.className || "").toString().slice(0, 30)};
        }
      });
      const fontNho = [...document.querySelectorAll("p,li,td,th")]
        .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 12 && el.textContent.trim().length > 30).length;
      return {tran, nangNhat, fontNho, soLink: document.querySelectorAll("a[href]").length};
    });
    const badge = (ket.tran > 1 ? "TRAN+" + ket.tran : "ok") + (browserLoi.length ? "/JS!" : consoleLoi.length ? "/console!" : "");
    dong.push((m.w + ":" + badge).padEnd(21));
    if (ket.tran > 1) {
      console.log("  TRÀN NGANG " + trang + " @ " + m.w + " → " + JSON.stringify(ket.nangNhat));
      loi++;
    }
    if (browserLoi.length || consoleLoi.length) {
      console.log("  LỖI " + trang + " @ " + m.w + ": " + [...browserLoi, ...consoleLoi].join(" | "));
      loi++;
    }
    // Chỉ tương tác ở màn rộng để tránh bấm trùng trên mobile
    if (m.w === 1440) {
      const coCopy = await p.$("button.copy");
      if (coCopy) {
        await coCopy.click();
        await p.waitForTimeout(320);
        const nhan = await coCopy.textContent();
        const da = await p.evaluate(() => navigator.clipboard.readText().catch(() => ""));
        if (!/Đã sao chép|Chưa sao chép/.test(nhan)) { console.log("  NÚT COPY không đổi nhãn trên " + trang + ": '" + nhan + "'"); loi++; }
        if (!da || da.length < 40) { console.log("  NÚT COPY dán rỗng/chu trên " + trang + " (" + (da || "").length + " ký tự)"); loi++; }
        dong[dong.length - 1] += " copy(" + (da || "").length + ")";
      }
      const boLoc = await p.$$(".filters .f-btn");
      if (boLoc.length) {
        const tong = await p.$$eval("[data-group-item]", (n) => n.length);
        let okFilter = true;
        for (const b of boLoc) {
          const g = await b.getAttribute("data-group");
          await b.click();
          await p.waitForTimeout(90);
          const hien = await p.$$eval("[data-group-item]", (n) => n.filter((x) => !x.hidden).length);
          const dung = await p.$$eval("[data-group-item]", (n, gg) => n.filter((x) => gg === "all" || x.dataset.groupItem === gg).length, g);
          if (hien !== dung) { okFilter = false; console.log("  LỌC " + trang + " nhóm " + g + " hiện " + hien + " lẽ ra " + dung); }
          const on = await b.evaluate((x) => x.classList.contains("on"));
          if (!on) { okFilter = false; console.log("  LỌC " + trang + ": nút " + g + " không sáng"); }
        }
        dong[dong.length - 1] += " filter(" + tong + (okFilter ? " ok" : " LOI") + ")";
        if (!okFilter) loi++;
      }
      const dang = await p.$$eval("nav.top a", (a) => a.filter((x) => x.getAttribute("aria-current") === "page").length);
      if (dang !== 1) { console.log("  ĐIỀU HƯỚNG " + trang + ": " + dang + " liên kết được đánh dấu trang hiện tại"); loi++; }
    }
    await ctx.close();
  }
  ketQua.push(dong.join(" "));
}

await browser.close();
console.log("\n=== QA 4 cỡ màn hình ===");
console.log("trang                 1440                  1024                  768                   390");
ketQua.forEach((l) => console.log(l));
console.log(loi === 0 ? "\nPASS: " + danhSach.length + " trang, 0 lỗi tràn / 0 lỗi JS / copy + filter hoạt động" : "\nCẢNH BÁO: " + loi + " điểm cần xử lý");
process.exit(loi === 0 ? 0 : 1);
