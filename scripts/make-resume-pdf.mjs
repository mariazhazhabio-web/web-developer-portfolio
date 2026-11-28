// Prints the /resume/ page to public/downloads/maria-bio-resume-web-developer.pdf.
// Requires `npm run build` first. Uses installed Microsoft Edge (SHOTS_CHANNEL=chrome for Chrome).
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const server = spawn(process.execPath, ["scripts/serve-out.mjs", "3401"], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1200));
const browser = await chromium.launch({ channel: process.env.SHOTS_CHANNEL ?? "msedge" });
const page = await browser.newPage();
await page.emulateMedia({ colorScheme: "light" });
await page.goto("http://localhost:3401/resume/", { waitUntil: "networkidle" });
await page.pdf({ path: "public/downloads/maria-bio-resume-web-developer.pdf", format: "A4", printBackground: false });
await browser.close();
server.kill();
console.log("✓ public/downloads/maria-bio-resume-web-developer.pdf");
