// Captures REAL screenshots of the ZC Smart Digital demos into public/shots/ (JPEG).
// Default source is the live site; pass a base URL to capture a local copy instead:
//   node scripts/capture-shots.mjs                       (https://zcsmartdigital.com)
//   node scripts/capture-shots.mjs http://localhost:8765  (python -m http.server 8765 in zcsmartdigital-demos)
// Uses the Microsoft Edge already installed on Windows (set SHOTS_CHANNEL=chrome to use Chrome).
import fs from "node:fs";
import { chromium } from "playwright";

const BASE = (process.argv[2] ?? "https://zcsmartdigital.com").replace(/\/$/, "");
const OUT = "public/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: process.env.SHOTS_CHANNEL ?? "msedge" });
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", timezoneId: "Asia/Manila" });
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light", timezoneId: "Asia/Manila" });

async function shot(ctx, name, path, prep) {
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 90_000 });
    // Hide the cookie/analytics-free demo banner animations from mid-transition captures.
    await page.addStyleTag({ content: "*{animation-duration:0s!important;transition-duration:0s!important}" }).catch(() => {});
    if (prep) await prep(page);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/${name}.jpg`, type: "jpeg", quality: 80 });
    console.log("✓", name);
  } catch (e) {
    console.log("✗", name, e.message.split("\n")[0]);
  } finally {
    await page.close();
  }
}
const scrollTo = (sel) => async (p) => { await p.locator(sel).first().scrollIntoViewIfNeeded(); };

// Website home and the demo section itself
await shot(desktop, "zc-home", "/");
await shot(desktop, "zc-demos-section", "/", scrollTo("#portfolio"));

// 1. Real estate listing
await shot(desktop, "re-grid", "/demos/real-estate-listing/");
await shot(desktop, "re-detail", "/demos/real-estate-listing/#property-HHR-QC-101");
await shot(mobile, "re-mobile", "/demos/real-estate-listing/");

// 2. Lead-to-CRM
await shot(desktop, "crm-run", "/demos/lead-to-crm/", async (p) => {
  await p.locator("#sampleBtn").click();
  await p.getByRole("button", { name: "Submit Inquiry" }).click();
  await p.waitForTimeout(6000); // let the simulated workflow run all its steps
});
await shot(mobile, "crm-mobile", "/demos/lead-to-crm/");

// 3. AI chatbot and lead scoring
await shot(desktop, "ai-chat", "/demos/ai-lead-assistant/", async (p) => {
  const box = p.locator("input[type=text], textarea").last();
  await box.fill("Hi! I'm looking for a 2 bedroom condo in Taguig under 8 million");
  await box.press("Enter");
  await p.waitForTimeout(2500);
});
await shot(desktop, "ai-model-card", "/demos/ai-lead-assistant/", scrollTo("text=Model card"));

// 4. Booking app
await shot(desktop, "booking-app", "/demos/booking-app/");
await shot(mobile, "booking-mobile", "/demos/booking-app/");

// 5. Northlight Care (healthcare)
await shot(desktop, "nl-home", "/demos/northlight-care/");
for (const view of ["patient", "clinician", "admin"])
  await shot(desktop, `nl-${view}`, "/demos/northlight-care/", async (p) => {
    const b = p.locator(`[data-view="${view}"]`).first();
    await b.scrollIntoViewIfNeeded();
    await b.click();
    await p.waitForTimeout(600);
    await b.evaluate((el) => el.scrollIntoView({ block: "start" }));
  });
await shot(mobile, "nl-mobile", "/demos/northlight-care/");

// 6. Marketing dashboard
await shot(desktop, "dash", "/demos/marketing-dashboard/");
await shot(desktop, "dash-table", "/demos/marketing-dashboard/", scrollTo("#campTable"));
await shot(mobile, "dash-mobile", "/demos/marketing-dashboard/");

// 7–8. Creative demos
await shot(desktop, "social", "/demos/social-media-campaign/");
await shot(desktop, "explainer", "/demos/ai-explainer-video/");

await browser.close();
