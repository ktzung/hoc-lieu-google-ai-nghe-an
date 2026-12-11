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
      const soCum = await p.$$eval("nav.top li.grp", (n) => n.length);
      if (soCum !== 3) { console.log("  ĐIỀU HƯỚNG " + trang + ": " + soCum + " cụm, lẽ ra 3"); loi++; }
      const sang = await p.$$eval("nav.top li.grp[data-on='1']", (n) => n.length);
      const leRa = trang === "index.html" ? 0 : 1;
      if (sang !== leRa) { console.log("  ĐIỀU HƯỚNG " + trang + ": " + sang + " cụm sáng, lẽ ra " + leRa); loi++; }
      const anh = await p.evaluate(() => {
        const ds = [...document.querySelectorAll("figure img")];
        return {so: ds.length, hong: ds.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"))};
      });
      if (anh.hong.length) { console.log("  ẢNH " + trang + " không tải được: " + anh.hong.join(", ")); loi++; }
      if (anh.so) {
        const rong = await p.evaluate(() => document.documentElement.clientWidth);
        const nut = await p.$("nav.top .gtoggle");
        await nut.click();
        await p.waitForTimeout(140);
        const mo = await p.evaluate(() => {
          const d = document.querySelector('nav.top .gtoggle[aria-expanded="true"] + .gdrop');
          if (!d) return {ok: false, why: "không có bảng mở"};
          const r = d.getBoundingClientRect();
          return {ok: r.height > 40, cao: Math.round(r.height), phai: Math.round(r.right)};
        });
        if (!mo.ok) { console.log("  CỤM MENU " + trang + ": " + JSON.stringify(mo)); loi++; }
        else if (mo.phai > rong) { console.log("  CỤM MENU " + trang + ": bảng tràn ngang tới " + mo.phai + "/" + rong); loi++; }
        await p.keyboard.press("Escape");
        await p.waitForTimeout(110);
        const conMo = await p.evaluate(() => !!document.querySelector('nav.top .gtoggle[aria-expanded="true"]'));
        if (conMo) { console.log("  CỤM MENU " + trang + ": Escape không đóng bảng"); loi++; }
        dong[dong.length - 1] += " menu" + (mo.ok && !conMo ? "ok" : "LOI") + "/anh" + anh.so;
      }
    }
    if (m.w === 390) {
      const rong = await p.evaluate(() => document.documentElement.clientWidth);
      const nutDm = await p.$("nav.top .navtoggle");
      if (!nutDm) { console.log("  MÀN HẸP " + trang + ": thiếu nút Danh mục"); loi++; }
      else {
        const anLucDau = await p.evaluate(() => getComputedStyle(document.querySelector("nav.top ul")).display);
        if (anLucDau !== "none") { console.log("  MÀN HẸP " + trang + ": danh mục hiện sẵn khi chưa bấm (" + anLucDau + ")"); loi++; }
        await nutDm.click();
        await p.waitForTimeout(160);
        const kt = await p.evaluate(() => {
          const ul = document.querySelector("nav.top ul");
          return {mo: getComputedStyle(ul).display !== "none", open: document.querySelector("nav.top").classList.contains("open")};
        });
        const g = await p.$("nav.top li.grp .gtoggle");
        await g.click();
        await p.waitForTimeout(160);
        const ep = await p.evaluate(() => {
          const d = document.querySelector('nav.top .gtoggle[aria-expanded="true"] + .gdrop');
          if (!d) return {ok: false, why: "bảng không mở", phai: 0};
          const r = d.getBoundingClientRect();
          return {ok: r.height > 40, cao: Math.round(r.height), phai: Math.round(r.right)};
        });
        if (!kt.mo || !kt.open || !ep.ok || ep.phai > rong) {
          console.log("  MÀN HẸP " + trang + ": menu chưa gọn " + JSON.stringify(kt) + " " + JSON.stringify(ep));
          loi++;
        }
        dong[dong.length - 1] += " menu(" + (kt.mo && ep.ok && ep.phai <= rong ? "ok" : "LOI") + ")";
      }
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
