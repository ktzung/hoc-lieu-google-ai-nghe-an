// QA trên bản LIVE: mọi liên kết nội bộ phải trả 200, không gọi tài nguyên ngoài.
// Chạy: BASE=https://<user>.github.io/<repo>/ node scripts/qa-live.mjs
import {createRequire} from "node:module";
const require = createRequire("/Users/ktdung/02_TEACHING/01_Courses/2026_Tap huan Nghe An/thcs-ai-nghe-an-2026-site/");
const {chromium} = require("playwright");

const BASE = process.env.BASE;
if (!BASE) {
  console.error("Can truyen BASE=ví du https://ktzung.github.io/hoc-lieu-google-ai-nghe-an/");
  process.exit(2);
}
const khoi = ["index.html", "cbql.html", "ngu-van.html", "cau-lenh.html", "phieu-bai-tap.html", "rubrik.html", "can-cu.html", "huong-dan.html", "hd-gemini.html", "hd-notebooklm.html"];

const browser = await chromium.launch({channel: "chrome"});
const ctx = await browser.newContext({viewport: {width: 1440, height: 900}});
const page = await ctx.newPage();
const trangThai = new Map();
const ngoai = new Set();
page.on("response", (r) => {
  const u = new URL(r.url());
  trangThai.set(u.pathname.replace(BASE.replace(/^https?:\/\/[^/]+/, "")), r.status());
  if (!u.hostname.endsWith("github.io")) ngoai.add(u.hostname);
});
page.on("requestfailed", (r) => ngoai.add("FAILED " + r.url().slice(0, 80)));

let loi = 0;
for (const t of khoi) {
  await page.goto(BASE + "/" + t, {waitUntil: "load", timeout: 30000});
  const lien = await page.$$eval("a[href]", (as) => [...new Set(as.map((a) => a.getAttribute("href")))].filter((h) => h && !h.startsWith("#") && !/^(mailto|tel|javascript):/.test(h) && !/^https?:/.test(h)));
  const ketQua = await Promise.all(lien.map(async (h) => {
    const u = new URL(h, BASE + "/" + t);
    const r = await fetch(u.href, {method: "GET"});
    return {h, status: r.status};
  }));
  const hung = ketQua.filter((k) => k.status >= 400);
  console.log(t.padEnd(20), lien.length + " liên kết nội bộ", hung.length ? "→ HONG: " + JSON.stringify(hung) : "→ tất cả 200/304");
  loi += hung.length;
}
console.log(ngoai.size ? "TAI NGUYEN NGOAI: " + [...ngoai].join(", ") : "PASS: 0 yêu cầu ra ngoài github.io");
await browser.close();
console.log(loi === 0 ? "PASS: ban live mở đúng mọi trang" : "CO " + loi + " lien ket hong tren live");
process.exit(loi === 0 && ngoai.size === 0 ? 0 : 1);
