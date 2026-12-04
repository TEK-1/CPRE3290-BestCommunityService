// Optional Step 5 browser checks. Needs Node and `npm install playwright-core` in another folder,
// plus Chrome. Start `python -m http.server 8080` in the repo, then run:
//   node step5-browser-checks.js <output-folder-for-screenshots>
// Step 5 package checks for the Best Community Service prototype.
const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const BASE = "http://localhost:8080/";
const SHOTS = process.argv[2];
fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const consoleErrors = [];
function check(name, ok, evidence) { results.push({ name, ok: !!ok, evidence: evidence || "" }); }

async function fill(page, overrides) {
  await page.evaluate((ov) => {
    const form = document.querySelector("form[data-form]");
    const set = (el, v) => { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); };
    form.querySelectorAll("input,select,textarea").forEach((el) => {
      if (el.type === "hidden" || el.type === "radio") return;
      if (el.type === "checkbox") { if (el.required) el.checked = true; return; }
      if (el.value) return;
      if (!el.required) return;
      if (el.tagName === "SELECT") { el.selectedIndex = Math.min(1, el.options.length - 1); return; }
      const map = { email: "test@example.com", tel: "5550102030", number: "2", time: "10:00", date: "2026-12-10" };
      set(el, map[el.type] || "Test value");
    });
    Object.keys(ov || {}).forEach((k) => {
      const el = form.querySelector('[name="' + k + '"]');
      if (!el) return;
      if (el.type === "radio") { const r = form.querySelector('[name="' + k + '"][value="' + ov[k] + '"]'); r.checked = true; }
      else if (el.type === "checkbox") el.checked = !!ov[k];
      else set(el, ov[k]);
    });
  }, overrides);
  const hidden = await page.$('form[data-form] input[type="hidden"][name="date"], form[data-form] input[type="hidden"][name="days"]');
  if (hidden && !(await hidden.inputValue())) {
    const day = await page.$("form[data-form] [data-pick-date]:not([disabled])");
    if (day) await day.click();
  }
}
async function submit(page) { await page.click('form[data-form] button[type="submit"]'); await page.waitForTimeout(250); }
async function text(page) { return page.innerText("#app"); }
async function go(page, route) { await page.goto(BASE + "#" + route); await page.waitForTimeout(200); }
async function shot(page, name) { await page.screenshot({ path: path.join(SHOTS, name + ".png"), fullPage: true }); }

(async () => {
  const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(page.url() + " :: " + m.text()); });
  page.on("pageerror", (e) => consoleErrors.push(page.url() + " :: " + e.message));
  await go(page, "/");
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.reload();

  // WP6 Shuttle: ASAP ride without a date
  await go(page, "/shuttle/ride");
  await fill(page, { pickup: "14 Test Street", destination: "Health Centre", name: "Rafat Test", phone: "5550109999", when: "now" });
  await page.evaluate(() => { document.querySelector('input[name="date"]').value = ""; });
  await submit(page);
  let t = await text(page);
  check("WP6 ASAP ride submits without a calendar date", page.url().includes("/shuttle/ride-confirmation"), page.url());
  const rideRef = (t.match(/SR-\d+/) || [""])[0];
  check("WP6 Ride confirmation shows a new reference", rideRef === "SR-2087", rideRef);
  await shot(page, "01-shuttle-ride-confirmation");
  await go(page, "/admin/requests");
  t = await text(page);
  check("WP6 Ride appears in Admin → Service requests", t.includes(rideRef) && t.includes("Rafat Test") && t.includes("14 Test Street"), "row " + rideRef);
  await shot(page, "02-admin-requests-new-ride");
  const store = await page.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage));
  check("WP6 Phone number not stored", !store.includes("5550109999"), "searched storage");

  // WP6 Scheduled trip from hub shows that trip, not the previous ride
  await go(page, "/shuttle");
  await page.click('[data-action="book-trip"][data-trip="T-102"]');
  await page.waitForTimeout(250);
  t = await text(page);
  check("WP6 Hub 'Request seat' shows the chosen trip", t.includes("Grocery run") && !t.includes("14 Test Street"), "route Grocery run");
  await go(page, "/admin/requests");
  check("WP6 Seat request appears in Admin", (await text(page)).includes("Scheduled trip T-102"), "T-102 row");

  // WP6 Driver registration → review → approval
  await go(page, "/shuttle/driver-registration");
  await fill(page, { name: "Dana Driver", licence: "D1234567", email: "dana@example.com", phone: "5550101111" });
  await submit(page);
  t = await text(page);
  check("WP6 Driver application reaches under review", t.includes("under review") && t.includes("Dana Driver"), "V-07");
  await shot(page, "03-driver-under-review");
  await go(page, "/admin/volunteers");
  t = await text(page);
  check("WP6 Driver appears Pending in Admin → Volunteers", /V-07\s+Dana Driver\s+Shuttle\s+Driver\s+0\s+Pending/.test(t), "V-07 Pending");
  await go(page, "/shuttle/driver-review");
  await page.click('[data-action="simulate-driver-approval"]');
  await page.waitForTimeout(250);
  t = await text(page);
  check("WP6 Approved screen shows applicant name", t.includes("Dana Driver"), "");
  await go(page, "/admin/volunteers");
  check("WP6 Approval marks volunteer Active", /V-07\s+Dana Driver[\s\S]*?Active/.test(await text(page)), "");
  await shot(page, "04-admin-volunteers-driver-active");
  const store2 = await page.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage));
  check("WP6 Licence number and email not stored", !store2.includes("D1234567") && !store2.includes("dana@example.com"), "");

  // WP8 Donations: validation errors
  await go(page, "/donations/anonymous");
  await fill(page, { amount: "other", otherAmount: "", cardName: "Anon Person", cardNumber: "4242 4242 4242 4242", expiry: "12/30", cvc: "123" });
  await submit(page);
  check("WP8 'Other' with no amount is blocked", page.url().includes("/donations/anonymous") && !page.url().includes("confirmation"), "");
  await fill(page, { otherAmount: "35", cardNumber: "1234" });
  await submit(page);
  const cardMsg = await page.$eval('[name="cardNumber"]', (e) => e.validationMessage);
  check("WP8 Short card number is blocked", cardMsg.includes("13 to 19"), cardMsg);
  await fill(page, { cardNumber: "4242 4242 4242 4242", expiry: "01/20" });
  await submit(page);
  const expMsg = await page.$eval('[name="expiry"]', (e) => e.validationMessage);
  check("WP8 Expired card is blocked", expMsg.includes("passed"), expMsg);
  await shot(page, "05-donation-validation-error");
  await fill(page, { expiry: "12/30", cvc: "12" });
  await submit(page);
  check("WP8 Bad CVC is blocked", (await page.$eval('[name="cvc"]', (e) => e.validationMessage)).includes("3 or 4"), "");
  await fill(page, { cvc: "123" });
  await submit(page);
  t = await text(page);
  check("WP8 Anonymous gift confirms $35 with last four digits", page.url().includes("anonymous-confirmation") && t.includes("$35.00") && t.includes("4242"), "");
  await shot(page, "06-anonymous-confirmation");

  // WP8 Known donor
  await go(page, "/donations/registered");
  await fill(page, { name: "Kim Donor", email: "kim@example.com", amount: "50", cardName: "Kim Donor", cardNumber: "5555 5555 5555 4444", expiry: "11/29", cvc: "321" });
  await submit(page);
  t = await text(page);
  check("WP8 Known-donor receipt shows name, $50 and card 4444", t.includes("Kim Donor") && t.includes("$50.00") && t.includes("4444"), (t.match(/RC-\d+-\d+/) || [""])[0]);
  await shot(page, "07-registered-receipt");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click('[data-action="download-receipt"]')]);
  const dlPath = path.join(SHOTS, "sample-receipt.txt");
  await dl.saveAs(dlPath);
  const receipt = fs.readFileSync(dlPath, "utf8");
  check("WP8 Receipt download matches the gift", receipt.includes("Kim Donor") && receipt.includes("$50.00") && receipt.includes("4444"), "sample-receipt.txt");
  await go(page, "/admin/donations");
  t = await text(page);
  check("WP8 Both gifts appear in Admin → Donations", /D-9009\s+Anonymous/.test(t) && /D-9010\s+Kim Donor/.test(t), "D-9009, D-9010");
  await shot(page, "08-admin-donations");
  const store3 = await page.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage));
  check("WP8 No full card number, CVC, or anonymous name stored",
    !/4242424242424242|4242 4242|5555 5555|"cvc"|"123"|"321"/.test(store3) && !store3.includes("Anon Person"), "searched storage");

  // WP7 Help at Home and WP4 Event Services reach Admin
  await go(page, "/help-at-home/request");
  await fill(page, { name: "Hana Helpme" });
  await submit(page);
  if (await page.$('form[data-form="hah-review"]')) { await fill(page, {}); await submit(page); }
  check("WP7 Help at Home request reaches confirmation", page.url().includes("/help-at-home/confirmation"), page.url());
  await go(page, "/admin/requests");
  check("WP7 Help at Home request appears in Admin", /Help at Home\s+Hana Helpme/.test(await text(page)), "");
  await go(page, "/event-services/space");
  await fill(page, { name: "Eve Event" });
  await submit(page);
  if (await page.$('form[data-form="room-payment"]')) { await fill(page, { cardNumber: "4242424242424242" }); await submit(page); }
  check("WP4 Room booking reaches confirmation", page.url().includes("/event-services/confirmation"), page.url());
  await go(page, "/admin/bookings");
  t = await text(page);
  check("WP4 Booking appears Pending in Admin → Bookings", /BK-1048[\s\S]*?Eve Event[\s\S]*?Pending/.test(t), "BK-1048");
  await go(page, "/admin");
  await shot(page, "09-admin-overview-activity");

  // Reset demo data clears the new records
  const reset = await page.$('[data-action="reset-demo"]');
  if (reset) {
    page.once("dialog", (d) => d.accept());
    await reset.click(); await page.waitForTimeout(200);
    const confirmBtn = await page.$("[data-modal-confirm]");
    if (confirmBtn) { await confirmBtn.click(); await page.waitForTimeout(200); }
    await go(page, "/admin/donations");
    check("Reset demo data removes test records", !(await text(page)).includes("Kim Donor"), "");
  } else check("Reset demo data removes test records", false, "reset button not found");

  // All routes: no console errors, no horizontal overflow at 375 px
  const routes = await page.evaluate(() => Array.from(document.querySelectorAll('a[href^="#/"]')).map((a) => a.getAttribute("href")));
  const allRoutes = Array.from(new Set(routes.concat(["#/shuttle/ride", "#/shuttle/trips", "#/shuttle/driver-registration", "#/shuttle/driver-availability",
    "#/donations", "#/donations/anonymous", "#/donations/registered", "#/donations/receipt", "#/donations/anonymous-confirmation", "#/shuttle/ride-confirmation"])));
  const mobile = await ctx.newPage();
  mobile.on("pageerror", (e) => consoleErrors.push("mobile " + mobile.url() + " :: " + e.message));
  await mobile.setViewportSize({ width: 375, height: 800 });
  const overflow = [];
  for (const r of ["#/", "#/shuttle", "#/shuttle/ride", "#/shuttle/trips", "#/shuttle/driver-registration", "#/shuttle/driver-availability", "#/donations", "#/donations/anonymous", "#/donations/registered", "#/donations/receipt", "#/admin/requests", "#/admin/donations"]) {
    await mobile.goto(BASE + r); await mobile.waitForTimeout(150);
    const w = await mobile.evaluate(() => document.documentElement.scrollWidth);
    if (w > 376) overflow.push(r + " (" + w + "px)");
  }
  await mobile.goto(BASE + "#/shuttle/ride"); await mobile.waitForTimeout(150);
  await mobile.screenshot({ path: path.join(SHOTS, "10-mobile-shuttle-ride.png"), fullPage: true });
  await mobile.goto(BASE + "#/donations/anonymous"); await mobile.waitForTimeout(150);
  await mobile.screenshot({ path: path.join(SHOTS, "11-mobile-donation.png"), fullPage: true });
  check("Shuttle/Donations/Admin pages have no horizontal scroll at 375 px", overflow.length === 0, overflow.join(", ") || "12 routes checked");

  for (const r of allRoutes) { await page.goto(BASE + r); await page.waitForTimeout(80); }
  check("No console errors on " + allRoutes.length + " routes", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" | "));

  // Keyboard: tab to the first form field and submit with Enter on the ride form
  await go(page, "/shuttle/ride");
  await page.keyboard.press("Tab");
  const focused = await page.evaluate(() => document.activeElement && document.activeElement.tagName);
  check("Keyboard focus reaches interactive elements", ["A", "BUTTON", "INPUT"].includes(focused), focused);

  await browser.close();
  const pass = results.filter((r) => r.ok).length;
  results.forEach((r) => console.log((r.ok ? "PASS" : "FAIL") + " | " + r.name + " | " + r.evidence));
  console.log(`\n${pass}/${results.length} passed`);
  fs.writeFileSync(path.join(SHOTS, "results.json"), JSON.stringify(results, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
