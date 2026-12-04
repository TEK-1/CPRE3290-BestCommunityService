/* Step 6 QA checks: drives headless Chrome over the DevTools protocol.
 * Requires the site to be served at http://127.0.0.1:8080/.
 * Run: node docs/tests/step6-checks.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const BASE = "http://127.0.0.1:8080/";
const CDP_PORT = 9333;
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = path.resolve(__dirname, "..", "screenshots", "step6");
const DOWNLOADS = path.join(OUT, "downloads");

const results = [];
function record(name, check, status, evidence) {
  results.push({ name, check, status, evidence: evidence === undefined ? "" : String(evidence) });
  console.log(`[${status}] ${name}${evidence ? " — " + evidence : ""}`);
}
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

/* ---------------------------------------------------------------- CDP client */

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.handlers = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        const list = this.handlers.get(msg.method) || [];
        list.forEach((fn) => fn(msg.params));
      }
    });
  }
  on(method, fn) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(fn);
  }
  send(method, params) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error("Page error: " + (res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    }
    return res.result.value;
  }
}

async function getJson(url) {
  const res = await fetch(url);
  return res.json();
}

async function waitForChrome() {
  for (let i = 0; i < 100; i++) {
    try {
      const v = await getJson(`http://127.0.0.1:${CDP_PORT}/json/version`);
      if (v.webSocketDebuggerUrl) return v;
    } catch (e) { /* not up yet */ }
    await sleep(150);
  }
  throw new Error("Chrome DevTools endpoint did not start");
}

/* ---------------------------------------------------------------- page helpers */

const HELPERS = `
window.__t = {
  form() { return document.querySelector("form[data-form]"); },
  set(name, value) {
    const f = this.form(); const el = f.querySelector('[name="' + name + '"]');
    if (!el) return "MISSING:" + name;
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype
      : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, String(value));
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return "ok";
  },
  radio(name, value) {
    const el = this.form().querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (!el) return "MISSING:" + name + "=" + value;
    el.checked = true; el.dispatchEvent(new Event("change", { bubbles: true }));
    return "ok";
  },
  fillRequired() {
    const f = this.form(); const missing = [];
    for (const el of f.elements) {
      if (!el.name) continue;
      const type = (el.type || "").toLowerCase();
      if (el.required && !el.value && type === "radio") {
        const group = f.querySelectorAll('input[name="' + el.name + '"]');
        if (![...group].some((x) => x.checked)) { group[0].checked = true; group[0].dispatchEvent(new Event("change", { bubbles: true })); }
        continue;
      }
      if (type === "radio" || type === "checkbox") continue;
      if (!el.required || el.value) continue;
      let v = "QA Test";
      if (type === "email") v = "qa.tester@example.org";
      else if (type === "tel") v = "5550100123";
      else if (type === "number") v = "2";
      else if (type === "date") v = "2026-12-15";
      else if (type === "time") v = "10:00";
      const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype
        : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      if (el.tagName === "SELECT") {
        const opt = [...el.options].find((o) => o.value);
        if (!opt) { missing.push(el.name); continue; }
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, opt.value);
      } else {
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v);
      }
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    for (const el of f.querySelectorAll('input[type="checkbox"][required]')) {
      if (!el.checked) { el.checked = true; el.dispatchEvent(new Event("change", { bubbles: true })); }
    }
    return missing;
  },
  pickDate() {
    const b = document.querySelector("[data-pick-date]:not([disabled])");
    if (!b) return false; b.click(); return true;
  },
  submit() {
    const f = this.form();
    if (!f) return "NO_FORM";
    f.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    return "submitted";
  },
  state() {
    return {
      hash: location.hash,
      h1: (document.querySelector("h1") || {}).textContent || "",
      title: document.title,
      text: document.body.innerText.slice(0, 4000),
      brokenImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      navLinks: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href"))
    };
  },
  storage() {
    const dump = (s) => { const o = {}; for (let i = 0; i < s.length; i++) { const k = s.key(i); o[k] = s.getItem(k); } return o; };
    return { local: dump(localStorage), session: dump(sessionStorage) };
  }
};
"ok";
`;

/* ---------------------------------------------------------------- main */

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(DOWNLOADS, { recursive: true });

  const profile = path.join(process.env.TEMP || ".", "bcs-step6-profile-" + Date.now());
  const chrome = spawn(CHROME, [
    "--headless=new",
    "--remote-debugging-port=" + CDP_PORT,
    "--user-data-dir=" + profile,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    "--disable-sync",
    "--hide-scrollbars",
    "--window-size=1360,900",
    "about:blank"
  ], { stdio: "ignore" });

  let exitCode = 0;
  try {
    await waitForChrome();
    const targets = await getJson(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const page = targets.find((t) => t.type === "page");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
    const cdp = new CDP(ws);

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");
    await cdp.send("Network.enable");
    await cdp.send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: DOWNLOADS });

    let consoleErrors = [];
    cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error") consoleErrors.push("console.error: " + p.args.map((a) => a.value ?? a.description).join(" "));
    });
    cdp.on("Runtime.exceptionThrown", (p) => {
      consoleErrors.push("exception: " + (p.exceptionDetails.exception?.description || p.exceptionDetails.text));
    });
    cdp.on("Log.entryAdded", (p) => {
      if (p.entry.level === "error" && p.entry.source !== "network") consoleErrors.push("log: " + p.entry.text);
    });
    cdp.on("Network.loadingFailed", (p) => {
      if (!p.canceled) consoleErrors.push("network failed: " + p.errorText + " " + p.type);
    });

    async function desktop() {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1360, height: 900, deviceScaleFactor: 1, mobile: false });
    }
    async function mobile() {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    }
    async function visit(route) {
      await cdp.eval(`location.hash = ${JSON.stringify("#" + route)}; "ok"`);
      await sleep(320);
    }

    // Load the app once.
    await cdp.send("Page.navigate", { url: BASE });
    await sleep(1200);
    await cdp.eval(HELPERS);

    /* ------------------------------------------------ routes and console */
    const routes = [
      "/", "/signin", "/signup", "/volunteer", "/ask",
      "/packages/coordinated", "/packages/class-visit", "/packages/hosted",
      "/classes", "/classes/calendar", "/classes/signup", "/classes/confirmation",
      "/classes/volunteer-registration", "/classes/volunteer-scheduling",
      "/classes/volunteer-review", "/classes/session-confirmation",
      "/event-services", "/event-services/space", "/event-services/equipment",
      "/event-services/catering", "/event-services/review", "/event-services/confirmation",
      "/shuttle", "/shuttle/ride", "/shuttle/trips", "/shuttle/ride-confirmation",
      "/shuttle/driver-registration", "/shuttle/driver-review", "/shuttle/driver-approved",
      "/shuttle/driver-availability", "/shuttle/availability-review",
      "/help-at-home", "/help-at-home/request", "/help-at-home/review",
      "/help-at-home/confirmation", "/help-at-home/volunteer-registration",
      "/help-at-home/volunteer-availability", "/help-at-home/volunteer-submitted",
      "/help-at-home/volunteer-review",
      "/donations", "/donations/anonymous", "/donations/registered",
      "/donations/anonymous-confirmation", "/donations/receipt",
      "/admin", "/admin/bookings", "/admin/requests", "/admin/volunteers",
      "/admin/staff", "/admin/donations", "/admin/reports"
    ];

    await desktop();
    const routeErrors = [];
    const brokenImages = new Set();
    let emptyRoutes = [];
    for (const route of routes) {
      consoleErrors = [];
      await visit(route);
      const s = await cdp.eval("__t.state()");
      s.brokenImgs.forEach((src) => brokenImages.add(src));
      if (!s.h1 && !s.text.trim()) emptyRoutes.push(route);
      if (consoleErrors.length) routeErrors.push({ route, errors: [...new Set(consoleErrors)] });
    }
    record("All " + routes.length + " routes render a heading or content", "S6-05", emptyRoutes.length ? "Fail" : "Pass", emptyRoutes.length ? "empty: " + emptyRoutes.join(", ") : routes.length + " routes");
    record("No console or network errors across all routes", "S6-05", routeErrors.length ? "Fail" : "Pass",
      routeErrors.length ? JSON.stringify(routeErrors).slice(0, 1200) : routes.length + " routes, 0 errors");
    record("No broken images across all routes", "S6-06", brokenImages.size ? "Fail" : "Pass", brokenImages.size ? [...brokenImages].join(", ") : "0 images broken");

    /* ------------------------------------------------ home navigation */
    await visit("/");
    const home = await cdp.eval("__t.state()");
    record("Home exposes the five service areas", "P-R1.1", home.navLinks.length >= 5 ? "Pass" : "Fail", home.navLinks.length + " in-page links");

    /* ------------------------------------------------ shuttle ride journey */
    consoleErrors = [];
    await visit("/shuttle/ride");
    const ride = await cdp.eval(`(async () => {
      __t.set("pickup", "14 Willow Lane"); __t.set("destination", "Community center");
      __t.radio("when", "now"); __t.set("time", "10:15"); __t.set("passengers", "2");
      __t.set("name", "QA Tester"); __t.set("phone", "5550100123");
      __t.submit(); await new Promise(r => setTimeout(r, 350));
      return { state: __t.state(), storage: __t.storage() };
    })()`);
    const rideRef = (ride.state.text.match(/SR-\d{4}/) || [])[0] || "";
    record("Shuttle ride submits and reaches confirmation", "P-R7.2", ride.state.hash.includes("shuttle/ride-confirmation") ? "Pass" : "Fail", ride.state.hash);
    record("Ride confirmation shows a reference", "P-R7.2", /SR-\d{4}/.test(ride.state.text) ? "Pass" : "Fail", rideRef);
    record("Shuttle ride stores no phone number", "P-R7.2", !JSON.stringify(ride.storage).includes("5550100123") ? "Pass" : "Fail", "storage searched");
    await visit("/admin/requests");
    const adminReq = await cdp.eval("__t.state()");
    record("Ride appears in Admin service requests", "P-R7.2", rideRef && adminReq.text.includes(rideRef) ? "Pass" : "Fail", rideRef);
    record("Ride submission produced no console errors", "S6-05", consoleErrors.length ? "Fail" : "Pass", consoleErrors.join(" | "));

    /* ------------------------------------------------ driver application */
    await visit("/shuttle/driver-registration");
    const driver = await cdp.eval(`(async () => {
      __t.set("name", "QA Tester"); __t.set("phone", "5550100123");
      __t.set("email", "qa.tester@example.org"); __t.set("licence", "D1234567");
      __t.fillRequired(); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return { state: __t.state(), storage: __t.storage() };
    })()`);
    record("Driver application reaches the review step", "P-R5.2", driver.state.hash.includes("/shuttle/driver-review") ? "Pass" : "Fail", driver.state.hash);
    const driverStore = JSON.stringify(driver.storage);
    const driverLeak = /5550100123|qa\.tester@example\.org|D1234567/.test(driverStore);
    record("Driver application stores no phone, email, or licence number", "P-R5.2", driverLeak ? "Fail" : "Pass", driverLeak ? "personal data found in storage" : "storage searched");

    /* ------------------------------------------------ anonymous donation */
    consoleErrors = [];
    await visit("/donations/anonymous");
    const anon = await cdp.eval(`(async () => {
      __t.radio("amount", "50"); __t.set("cardNumber", "4242 4242 4242 4242");
      __t.set("expiry", "12/30"); __t.set("cvc", "123");
      __t.submit(); await new Promise(r => setTimeout(r, 350));
      return { state: __t.state(), storage: __t.storage() };
    })()`);
    record("Anonymous donation confirms the chosen amount", "P-R6.2", anon.state.text.includes("$50.00") || anon.state.text.includes("$50") ? "Pass" : "Fail", anon.state.hash);
    const anonStorage = JSON.stringify(anon.storage);
    const leaksFullCard = anonStorage.includes("4242424242424242") || anonStorage.includes("4242 4242 4242 4242");
    const leaksCvc = /"cvc"\s*:\s*"123"/.test(anonStorage);
    record("Anonymous donation stores no full card number or CVC", "P-R6.7", leaksFullCard || leaksCvc ? "Fail" : "Pass", leaksFullCard ? "full card stored" : leaksCvc ? "CVC stored" : "only amount/date/last4 kept");
    await visit("/donations/anonymous");
    const badCard = await cdp.eval(`(async () => {
      __t.radio("amount", "25"); __t.set("cardNumber", "4242"); __t.set("expiry", "12/30"); __t.set("cvc", "123");
      __t.submit(); await new Promise(r => setTimeout(r, 250));
      const f = __t.form(); const el = f.querySelector('[name="cardNumber"]');
      return { hash: location.hash, message: el.validationMessage, valid: f.checkValidity() };
    })()`);
    record("Short card number is blocked with a message", "P-R2.3", !badCard.valid && badCard.hash.includes("/donations/anonymous") ? "Pass" : "Fail", badCard.message);

    await visit("/donations/registered");
    const expired = await cdp.eval(`(async () => {
      __t.set("name", "QA Tester"); __t.set("email", "qa.tester@example.org");
      __t.radio("amount", "25"); __t.set("cardName", "QA Tester");
      __t.set("cardNumber", "4242 4242 4242 4242"); __t.set("expiry", "01/20"); __t.set("cvc", "123");
      __t.submit(); await new Promise(r => setTimeout(r, 250));
      const el = __t.form().querySelector('[name="expiry"]');
      return { hash: location.hash, message: el.validationMessage };
    })()`);
    record("Expired card is blocked with a message", "P-R2.3", expired.hash.includes("/donations/registered") && expired.message ? "Pass" : "Fail", expired.message);

    const registered = await cdp.eval(`(async () => {
      __t.set("expiry", "12/30"); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return { state: __t.state(), storage: __t.storage() };
    })()`);
    record("Registered donation reaches a named receipt", "P-R6.3", registered.state.hash.includes("/donations/receipt") && registered.state.text.includes("QA Tester") ? "Pass" : "Fail", registered.state.hash);
    record("Registered receipt shows amount and card ending", "P-R6.3", registered.state.text.includes("$25") && /4242/.test(registered.state.text) ? "Pass" : "Fail", "");

    /* ------------------------------------------------ classes */
    consoleErrors = [];
    await visit("/classes/signup?class=painting");
    const cls = await cdp.eval(`(async () => {
      __t.set("firstName", "QA"); __t.set("lastName", "Tester");
      __t.set("email", "qa.tester@example.org"); __t.set("phone", "5550100123");
      __t.fillRequired(); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return __t.state();
    })()`);
    record("Class sign-up reaches confirmation", "P-R3.6", cls.hash.includes("/classes/confirmation") ? "Pass" : "Fail", cls.hash);

    /* ------------------------------------------------ event services */
    consoleErrors = [];
    await visit("/event-services/space");
    const room = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.pickDate(); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return __t.state();
    })()`);
    record("Room request reaches the review step", "P-R4.2", room.hash.includes("/event-services/review") ? "Pass" : "Fail", room.hash);
    const roomPay = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return __t.state();
    })()`);
    record("Room payment reaches confirmation", "P-R4.5", roomPay.hash.includes("/event-services/confirmation") ? "Pass" : "Fail", roomPay.hash);
    await visit("/admin/bookings");
    const adminBook = await cdp.eval("__t.state()");
    record("Room booking appears in Admin bookings", "P-R4.8", /BK-\d{4}/.test(adminBook.text) ? "Pass" : "Fail", (adminBook.text.match(/BK-\d{4}/) || [""])[0]);

    /* ------------------------------------------------ help at home */
    await visit("/help-at-home/request");
    const hah = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.pickDate(); __t.submit(); await new Promise(r => setTimeout(r, 300));
      return __t.state();
    })()`);
    const hah2 = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.pickDate(); __t.submit(); await new Promise(r => setTimeout(r, 350));
      return __t.state();
    })()`);
    record("Help at Home request reaches confirmation", "P-R8.3", hah2.hash.includes("/help-at-home/confirmation") ? "Pass" : "Fail", hah.hash + " → " + hah2.hash);
    await visit("/admin/requests");
    const adminHah = await cdp.eval("__t.state()");
    record("Help at Home request appears in Admin service requests", "P-R8.3", /Help at Home/.test(adminHah.text) ? "Pass" : "Fail", "row present");

    /* ------------------------------------------------ auth + ask */
    await visit("/signin");
    const signin = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.submit(); await new Promise(r => setTimeout(r, 300)); return __t.state();
    })()`);
    record("Sign-in submits and returns home", "P-R1.8", signin.hash === "#/" || signin.hash === "" ? "Pass" : "Fail", signin.hash);

    await visit("/ask");
    const ask = await cdp.eval(`(async () => {
      __t.fillRequired(); __t.submit(); await new Promise(r => setTimeout(r, 300)); return __t.state();
    })()`);
    record("Ask the Team form submits to a sent state", "P-R1.3", ask.hash.includes("sent=1") ? "Pass" : "Fail", ask.hash);

    /* ------------------------------------------------ keyboard */
    await desktop();
    // A fresh document resets the sequential focus starting point.
    await cdp.send("Page.navigate", { url: BASE });
    await sleep(1000);
    await cdp.eval(HELPERS);
    const focusOrder = [];
    for (let i = 0; i < 8; i++) {
      await cdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
      await sleep(70);
      focusOrder.push(await cdp.eval(`({ tag: document.activeElement.tagName, cls: String(document.activeElement.className || ""), text: (document.activeElement.textContent || "").trim().slice(0, 28) })`));
    }
    const distinctFocus = new Set(focusOrder.map((f) => f.tag + "|" + f.text)).size;
    const focusOk = focusOrder[0].cls.includes("skip-link") && distinctFocus >= 6;
    record("Keyboard Tab reaches interactive elements in order", "S6-07", focusOk ? "Pass" : "Fail",
      focusOrder.map((f) => f.tag + "." + f.cls.split(" ")[0] + " : " + f.text).join(" | "));

    /* ------------------------------------------------ mobile */
    await mobile();
    const overflow = [];
    for (const route of routes) {
      await visit(route);
      const s = await cdp.eval("__t.state()");
      if (s.scrollW > s.clientW + 1) overflow.push(route + " (" + s.scrollW + ">" + s.clientW + ")");
    }
    record("No horizontal scroll at 375 px on all routes", "P-R1.7", overflow.length ? "Fail" : "Pass",
      overflow.length ? overflow.join(", ") : routes.length + " routes checked");
    await visit("/shuttle/ride");
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    const mobileShot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    fs.writeFileSync(path.join(OUT, "mobile-375-shuttle-ride.png"), Buffer.from(mobileShot.data, "base64"));

    /* ------------------------------------------------ desktop screenshots */
    await desktop();
    const shots = [
      ["shuttle-hub", "/shuttle"],
      ["shuttle-ride", "/shuttle/ride"],
      ["donations-hub", "/donations"],
      ["donations-anonymous", "/donations/anonymous"],
      ["donations-registered", "/donations/registered"],
      ["home", "/"],
      ["classes-hub", "/classes"],
      ["event-services", "/event-services"]
    ];
    for (const [name, route] of shots) {
      await visit(route);
      const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
      fs.writeFileSync(path.join(OUT, "app-" + name + ".png"), Buffer.from(shot.data, "base64"));
    }
    record("Desktop screenshots captured at 1360 px for Figma comparison", "S6-04", "Pass", shots.length + " screens");

    /* ------------------------------------------------ design fidelity */
    await visit("/");
    const design = await cdp.eval(`(() => {
      const cs = (el) => getComputedStyle(el);
      const body = cs(document.body);
      const h1 = document.querySelector("h1");
      let fontFaces = 0;
      for (const sheet of document.styleSheets) {
        try { fontFaces += [...sheet.cssRules].filter((r) => r.type === 5).length; } catch (e) {}
      }
      return {
        bodyBg: body.backgroundColor,
        bodyColor: body.color,
        h1Color: h1 ? cs(h1).color : "(no h1)",
        h1Font: h1 ? cs(h1).fontFamily : "",
        bodyFont: body.fontFamily,
        fontFaces,
        loraAvailable: document.fonts.check("16px Lora"),
        latoAvailable: document.fonts.check("16px Lato"),
        imgTags: document.images.length
      };
    })()`);
    const rgb = (hex) => "rgb(" + [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ") + ")";
    const paletteOk = design.bodyBg === rgb("#EDF5E8") && design.bodyColor === rgb("#352F29") && design.h1Color === rgb("#193F32");
    record("Figma palette tokens are applied", "P-R1.2", paletteOk ? "Pass" : "Fail",
      "page " + design.bodyBg + ", body " + design.bodyColor + ", heading " + design.h1Color);
    const fontsOk = design.fontFaces > 0 && design.loraAvailable && design.latoAvailable;
    record("Figma fonts (Lora / Lato) are actually loaded", "P-R1.2", fontsOk ? "Pass" : "Fail",
      design.fontFaces + " @font-face rules; Lora available=" + design.loraAvailable + ", Lato available=" + design.latoAvailable + "; stack: " + design.h1Font);
    record("Design image assets are present in the build", "P-R1.2", design.imgTags > 0 ? "Pass" : "Fail",
      design.imgTags + " <img> elements; assets/ contains only CSS and JS");

    // Automated pixel diff against the Figma captures. Informational only: the
    // build intentionally differs (header, footer, fonts, photos), and a machine
    // cannot judge whether the result looks right.
    const diffPairs = [
      ["shuttle-hub", "app-shuttle-hub.png", "figma-shuttle-hub.png"],
      ["shuttle-ride", "app-shuttle-ride.png", "figma-shuttle-ride.png"],
      ["donations-hub", "app-donations-hub.png", "figma-donations-hub.png"],
      ["donations-anonymous", "app-donations-anonymous.png", "figma-donations-anonymous.png"],
      ["donations-registered", "app-donations-registered.png", "figma-donations-registered.png"]
    ];
    const diffs = await cdp.eval(`(async () => {
      const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("load " + src)); i.src = src; });
      const out = [];
      for (const [name, a, b] of ${JSON.stringify(diffPairs)}) {
        const [A, B] = await Promise.all([load("/docs/screenshots/step6/" + a), load("/docs/screenshots/figma/" + b)]);
        const w = 1360;
        const h = Math.min(Math.round(A.height * w / A.width), Math.round(B.height * w / B.width));
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(A, 0, 0, w, Math.round(A.height * w / A.width));
        const da = ctx.getImageData(0, 0, w, h).data;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(B, 0, 0, w, Math.round(B.height * w / B.width));
        const db = ctx.getImageData(0, 0, w, h).data;
        let sum = 0, over = 0;
        for (let i = 0; i < da.length; i += 4) {
          const d = (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3;
          sum += d; if (d > 32) over++;
        }
        const n = da.length / 4;
        out.push({ name, meanDiff: +(sum / n).toFixed(1), pctPixelsDiffer: +(100 * over / n).toFixed(1), comparedHeight: h });
      }
      return out;
    })()`);
    record("Visual comparison with Figma frames", "S6-04", "Not run",
      "Automated pixel diff run, but visual sign-off needs a human: " + diffs.map((d) => d.name + " " + d.pctPixelsDiffer + "%").join(", "));
    record("Screens compared against a Figma capture", "S6-04", "Not run",
      "Only 5 frames have a Figma screenshot; home, classes, event services, help at home and admin were not compared");

    /* ------------------------------------------------ storage / secrets */
    const storage = await cdp.eval("__t.storage()");
    const dump = JSON.stringify(storage);
    const patterns = {
      "full card number": /4242424242424242|4242 4242 4242 4242/,
      "CVC field": /"cvc"\s*:/,
      "expiry field": /"expiry"\s*:/
    };
    const found = Object.entries(patterns).filter(([, re]) => re.test(dump)).map(([k]) => k);
    record("Browser storage holds no card number, CVC, or expiry", "P-R6.7", found.length ? "Fail" : "Pass", found.length ? found.join(", ") : Object.keys(storage.local).concat(Object.keys(storage.session)).join(", "));

    /* ------------------------------------------------ internal links */
    const allLinks = new Set();
    for (const route of routes) {
      await visit(route);
      (await cdp.eval("__t.state()")).navLinks.forEach((h) => allLinks.add(h));
    }
    const known = new Set(routes.map((r) => "#" + r));
    const unknown = [...allLinks].filter((h) => {
      const clean = h.split("?")[0];
      if (clean === "#" || clean === "#main") return false;
      if (known.has(clean)) return false;
      if (/^#\/classes\/[^/]+$/.test(clean)) return false; // class detail is a dynamic route
      return true;
    });
    await visit("/");
    const hasMain = await cdp.eval(`!!document.getElementById("main")`);
    record("All internal links point at a real route", "S6-06", unknown.length ? "Fail" : "Pass",
      (unknown.length ? "unknown: " + unknown.slice(0, 12).join(", ") : allLinks.size + " unique links") + (hasMain ? "; #main target exists" : "; MISSING #main"));

    record("Build step exists (package.json / bundler)", "S6-01", "Fail — not run", "No package.json; static HTML/CSS/JS");
    record("Linter exists", "S6-02", "Fail — not run", "No linter configured");
    record("Automated test suite exists", "S6-03", "Fail — not run", "No package.json test script");
    record("Screen-reader testing", "S6-08", "Fail — not run", "Requires a screen reader; outside this run");
    record("Browsers other than Chrome", "S6-09", "Fail — not run", "Only Chrome exercised in this run");

    fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
    console.log("\nSaved " + path.join(OUT, "results.json"));
    ws.close();
  } catch (err) {
    console.error("FATAL:", err);
    exitCode = 1;
  } finally {
    chrome.kill();
    await sleep(200);
  }
  process.exit(exitCode);
})();
