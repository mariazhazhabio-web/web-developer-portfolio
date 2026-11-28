// End-to-end check of the built site (out/) in a real browser.
// Run: npm run build && npm run test:e2e   (uses installed Microsoft Edge; E2E_CHANNEL=chrome for Chrome)
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const PORT = 3400;
const BASE = `http://localhost:${PORT}`;
const server = spawn(process.execPath, ["scripts/serve-out.mjs", String(PORT)], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1200));

const pages = ["/", "/resume/", ...["real-estate-listing", "lead-to-crm", "ai-chatbot-lead-scoring", "booking-app", "northlight-care", "marketing-dashboard"].map((s) => `/projects/${s}/`)];
const widths = [320, 375, 768, 1280];
const results = [];
const check = (ok, name) => results.push(`${ok ? "ok  " : "FAIL"} ${name}`);

const browser = await chromium.launch({ channel: process.env.E2E_CHANNEL ?? "msedge" });
const internal = new Set();

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  for (const path of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    // Load lazy images before checking them.
    await page.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      h1: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      lang: document.documentElement.lang,
      title: document.title,
      brokenImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      unnamedLinks: [...document.querySelectorAll("a,button,summary")].filter((a) => !(a.getAttribute("aria-label") || a.textContent || "").trim()).length,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    }));
    const tag = `${w}px ${path}`;
    check(res?.status() === 200, `${tag} loads (200)`);
    check(!info.overflow, `${tag} no sideways scrolling`);
    if (w === 1280) {
      check(info.h1 === 1 && info.main === 1 && info.lang === "en" && info.title.length > 5, `${path} one h1, one main, lang, title`);
      check(info.brokenImgs.length === 0, `${path} all images load ${info.brokenImgs.join(" ")}`);
      check(info.noAlt === 0 && info.unnamedLinks === 0, `${path} images have alt; links and buttons have names`);
      check(errors.length === 0, `${path} no console errors ${errors.join(" | ")}`);
      for (const l of info.links) if (l.startsWith("/")) internal.add(l.split("#")[0] || "/");
    }
    await page.close();
  }
  await ctx.close();
}

// Every internal link (pages and the resume PDF) must resolve.
for (const l of internal) {
  const r = await fetch(BASE + l);
  check(r.status === 200, `link ${l} → ${r.status}`);
}

// Mobile menu opens and shows navigation links.
const m = await browser.newPage({ viewport: { width: 375, height: 800 } });
await m.goto(BASE + "/");
await m.getByText("Menu").click();
check(await m.getByRole("link", { name: "Resume" }).first().isVisible(), "mobile menu opens and shows links");

// Keyboard: on a freshly loaded page the first Tab reaches the skip link.
await m.goto(BASE + "/");
await m.keyboard.press("Tab");
check((await m.evaluate(() => document.activeElement?.textContent)) === "Skip to content", "first Tab focuses 'Skip to content'");

await browser.close();
server.kill();
console.log(results.join("\n"));
const failed = results.filter((r) => r.startsWith("FAIL")).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
