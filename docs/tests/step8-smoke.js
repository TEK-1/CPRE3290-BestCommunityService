"use strict";
/* Step 8 deployment smoke test.
 *
 * Drives headless Chrome over the DevTools protocol against either the local
 * server or the live GitHub Pages URL. Writes a JSON result file and live
 * screenshots under docs/screenshots/step8/ (internal evidence, not published).
 *
 * Usage:
 *   node docs/tests/step8-smoke.js [baseUrl] [label]
 * Examples:
 *   node docs/tests/step8-smoke.js http://127.0.0.1:8080/ local
 *   node docs/tests/step8-smoke.js https://tek-1.github.io/CPRE3290-BestCommunityService/ live
 */

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const BASE = (process.argv[2] || "http://127.0.0.1:8080/").replace(/\/+$/, "") + "/";
const LABEL = (process.argv[3] || "local").replace(/[^a-z0-9_-]/gi, "-");
const IS_LOCAL = /^https?:\/\/(127\.0\.0\.1|localhost)(:|\/)/i.test(BASE);
const PUBLIC_ONLY = process.env.SMOKE_PUBLIC_ONLY === "1" || !IS_LOCAL;
const CDP_PORT = 9341;
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = path.resolve(__dirname, "..", "screenshots", "step8");
const QA_DIR = path.resolve(__dirname, "..", "qa");
const RESULT_FILE = path.join(QA_DIR, "step8-" + LABEL + "-smoke.json");

const checks = [];
const screenshots = [];
const consoleErrors = [];
const networkFailures = [];
const assetResponses = [];

function record(name, status, detail) {
  checks.push({ name, status, detail: detail === undefined ? "" : String(detail) });
  console.log("[" + status + "] " + name + (detail ? " — " + detail : ""));
}
function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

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
        (this.handlers.get(msg.method) || []).forEach((fn) => fn(msg.params));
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
      throw new Error(
        "Page error: " +
        (res.exceptionDetails.exception && res.exceptionDetails.exception.description
          ? res.exceptionDetails.exception.description
          : res.exceptionDetails.text)
      );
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
      const v = await getJson("http://127.0.0.1:" + CDP_PORT + "/json/version");
      if (v.webSocketDebuggerUrl) return v;
    } catch (e) { /* not up yet */ }
    await sleep(150);
  }
  throw new Error("Chrome DevTools endpoint did not start");
}

const HELPERS = `
window.__smoke = {
  form() { return document.querySelector("form[data-form]"); },
  set(name, value) {
    const f = this.form();
    const el = f && f.querySelector('[name="' + name + '"]');
    if (!el) return "MISSING:" + name;
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype
      : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, String(value));
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return "ok";
  },
  radio(name, value) {
    const el = this.form() && this.form().querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (!el) return "MISSING:" + name + "=" + value;
    el.checked = true;
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return "ok";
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
      href: location.href,
      title: document.title,
      h1: (document.querySelector("h1") || {}).textContent || "",
      bodyLen: document.body.innerText.trim().length,
      hasMain: !!document.getElementById("main"),
      stylesheets: document.styleSheets.length,
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      navLinks: [...document.querySelectorAll('.main-nav a[href^="#"]')].map((a) => a.getAttribute("href")),
      images: [...document.images].map((i) => ({ src: i.src, complete: i.complete, width: i.naturalWidth })),
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    };
  },
  storage() {
    const dump = (s) => { const o = {}; for (let i = 0; i < s.length; i++) { const k = s.key(i); o[k] = s.getItem(k); } return o; };
    return { local: dump(localStorage), session: dump(sessionStorage) };
  }
};
"ok";
`;

async function waitForPage(cdp, route) {
  for (let i = 0; i < 60; i++) {
    try {
      const ready = await cdp.eval(
        "document.readyState === 'complete' && !!document.getElementById('app') && " +
        "document.getElementById('app').innerText.trim().length > 100"
      );
      if (ready) return;
    } catch (e) { /* navigation in progress */ }
    await sleep(150);
  }
  throw new Error("Page did not render: " + route);
}

async function snapshot(cdp) {
  return cdp.eval("__smoke.state()");
}

async function capture(cdp, name) {
  const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const file = path.join(OUT, LABEL + "-" + name + ".png");
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
  screenshots.push(path.relative(path.resolve(__dirname, "..", ".."), file).replace(/\\/g, "/"));
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(QA_DIR, { recursive: true });

  const profile = path.join(process.env.TEMP || ".", "bcs-step8-" + LABEL + "-" + Date.now());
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
  let cdp = null;
  try {
    await waitForChrome();
    const targets = await getJson("http://127.0.0.1:" + CDP_PORT + "/json/list");
    const page = targets.find((t) => t.type === "page");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve);
      ws.addEventListener("error", reject);
    });
    cdp = new CDP(ws);

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");
    await cdp.send("Network.enable");

    cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type !== "error") return;
      const text = p.args.map((a) => a.value || a.description || "").join(" ");
      if (!/favicon/i.test(text)) consoleErrors.push("console.error: " + text);
    });
    cdp.on("Runtime.exceptionThrown", (p) => {
      const text = p.exceptionDetails.exception && p.exceptionDetails.exception.description
        ? p.exceptionDetails.exception.description
        : p.exceptionDetails.text;
      if (!/favicon/i.test(text)) consoleErrors.push("exception: " + text);
    });
    cdp.on("Log.entryAdded", (p) => {
      if (p.entry.level === "error" && p.entry.source !== "network" && !/favicon/i.test(p.entry.text)) {
        consoleErrors.push("log: " + p.entry.text);
      }
    });
    cdp.on("Network.loadingFailed", (p) => {
      if (p.canceled || /ERR_ABORTED/.test(p.errorText || "")) return;
      networkFailures.push(p.errorText + " (" + p.type + ")");
    });
    cdp.on("Network.responseReceived", (p) => {
      if (/\/assets\//.test(p.response.url)) {
        assetResponses.push({ url: p.response.url, status: p.response.status, mime: p.response.mimeType });
      }
    });

    /* ---------------------------------------------------------- HTTP checks */
    const home = await fetch(BASE);
    record("Homepage returns HTTP 200", home.status === 200 ? "Pass" : "Fail", BASE + " → " + home.status + " " + (home.headers.get("content-type") || ""));
    record("Homepage is served as HTML", /text\/html/i.test(home.headers.get("content-type") || "") ? "Pass" : "Fail", home.headers.get("content-type") || "no content-type");

    const assetPaths = [
      "assets/css/styles.css",
      "assets/js/mock-data.js",
      "assets/js/state.js",
      "assets/js/ui.js",
      "assets/js/views.js",
      "assets/js/app.js"
    ];
    const assetRows = [];
    let assetOk = true;
    for (const asset of assetPaths) {
      const res = await fetch(BASE + asset);
      const type = res.headers.get("content-type") || "";
      const okType = /\.css$/.test(asset) ? /text\/css/i.test(type) : /javascript/i.test(type);
      assetRows.push({ asset, status: res.status, type });
      if (res.status !== 200 || !okType) assetOk = false;
    }
    record("All CSS and JavaScript assets load with correct MIME types", assetOk ? "Pass" : "Fail",
      assetRows.map((r) => r.asset + "=" + r.status + " " + r.type.split(";")[0]).join(", "));

    /* ---------------------------------------------------------- render checks */
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/" });
    await waitForPage(cdp, "/");
    await cdp.eval(HELPERS);
    const homeState = await snapshot(cdp);
    record("Homepage renders title, H1, main landmark and navigation",
      /Best Community Service/.test(homeState.title) && homeState.h1.trim() && homeState.hasMain && homeState.navLinks.length >= 5
        ? "Pass" : "Fail",
      "title=\"" + homeState.title + "\", h1=\"" + homeState.h1.trim().slice(0, 60) + "\", nav=" + homeState.navLinks.length);
    record("Stylesheet is applied", homeState.stylesheets > 0 && homeState.bodyBackground === "rgb(237, 245, 232)"
      ? "Pass" : "Fail",
      homeState.stylesheets + " stylesheet(s), body=" + homeState.bodyBackground);
    record("JavaScript booted and rendered the app", homeState.bodyLen > 200 && homeState.navLinks.length >= 5
      ? "Pass" : "Fail", homeState.bodyLen + " characters of rendered content");
    await capture(cdp, "home");

    const navResult = await cdp.eval(`(async () => {
      const hrefs = [...document.querySelectorAll('.main-nav a[href^="#"]')]
        .map((a) => a.getAttribute("href")).filter((h) => h !== "#/signin").slice(0, 5);
      const out = [];
      for (const href of hrefs) {
        const a = document.querySelector('.main-nav a[href="' + href + '"]');
        if (!a) { out.push({ href, hash: "MISSING", h1: "" }); continue; }
        a.click();
        await new Promise((r) => setTimeout(r, 350));
        out.push({ href, hash: location.hash, h1: (document.querySelector("h1") || {}).textContent || "" });
      }
      return out;
    })()`);
    const navOk = navResult.length === 5 && navResult.every((r) => r.hash === r.href && r.h1.trim());
    record("Header navigation reaches all five service areas", navOk ? "Pass" : "Fail",
      navResult.map((r) => r.hash + " " + (r.h1.trim() ? "ok" : "EMPTY")).join(" | "));

    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/" });
    await waitForPage(cdp, "/");
    const homeScrollActions = await cdp.eval(`(async () => {
      const checks = [["services", "#/"], ["packages", "#/"]];
      const results = [];
      for (const [target, expectedHash] of checks) {
        const button = document.querySelector('[data-scroll="' + target + '"]');
        if (button) button.click();
        await new Promise((r) => setTimeout(r, 100));
        results.push({ target, found: !!document.getElementById(target), hash: location.hash, expectedHash });
      }
      return results;
    })()`);
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/classes" });
    await waitForPage(cdp, "/classes");
    const hubScrollAction = await cdp.eval(`(async () => {
      const button = document.querySelector('.hub-prompt[data-scroll="hub-choices"]');
      if (button) button.click();
      await new Promise((r) => setTimeout(r, 100));
      return { found: !!document.getElementById("hub-choices"), hash: location.hash };
    })()`);
    const scrollActionsOk = homeScrollActions.length === 2 &&
      homeScrollActions.every((r) => r.found && r.hash === r.expectedHash) &&
      hubScrollAction.found && hubScrollAction.hash === "#/classes";
    record("Homepage and hub calls to action scroll without changing route", scrollActionsOk ? "Pass" : "Fail",
      "home targets=" + homeScrollActions.map((r) => r.target + ":" + (r.hash === r.expectedHash ? "stay" : r.hash)).join(", ") +
      "; classes hub=" + (hubScrollAction.hash === "#/classes" && hubScrollAction.found ? "stay" : "FAIL"));

    /* ---------------------------------------------------------- image check */
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/" });
    await waitForPage(cdp, "/");
    await cdp.eval(HELPERS);
    const imageState = await snapshot(cdp);
    const broken = imageState.images.filter((i) => !i.complete || i.width === 0);
    record("No broken image requests", broken.length === 0 ? "Pass" : "Fail",
      imageState.images.length + " <img> element(s), " + broken.length + " broken");

    const imgFiles = [];
    const assetRoot = path.resolve(__dirname, "..", "..", "assets");
    function walk(dir) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(png|jpe?g|gif|webp|svg|avif|ico)$/i.test(entry.name)) imgFiles.push(path.relative(assetRoot, full));
      }
    }
    walk(assetRoot);
    record("Design image assets are shipped", imgFiles.length > 0 ? "Pass" : "Known gap",
      imgFiles.length ? imgFiles.join(", ") : "0 image files — known Step 6 limitation; hero/cards use gradient panels");

    /* ---------------------------------------------------------- deep links + refresh */
    const routes = ["/classes/calendar", "/shuttle/ride", "/donations/registered", "/admin/reports", "/help-at-home"];
    const refreshRows = [];
    let refreshOk = true;
    for (const route of routes) {
      await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#" + route });
      await waitForPage(cdp, route);
      await cdp.eval(HELPERS);
      const cold = await snapshot(cdp);
      await cdp.send("Page.reload", { ignoreCache: true });
      await waitForPage(cdp, route + " (reload)");
      await cdp.eval(HELPERS);
      const reload = await snapshot(cdp);
      const ok = cold.hash === reload.hash && cold.h1 === reload.h1 && reload.bodyLen > 200 && reload.hasMain;
      if (!ok) refreshOk = false;
      refreshRows.push({ route, coldHash: cold.hash, reloadHash: reload.hash, h1: reload.h1.trim().slice(0, 50), ok });
      if (route === "/classes/calendar") await capture(cdp, "classes-calendar-after-reload");
    }
    record("Inner pages survive cold load and hard refresh", refreshOk ? "Pass" : "Fail",
      refreshRows.map((r) => r.route + "=" + (r.ok ? "ok" : "FAIL")).join(", "));

    /* ---------------------------------------------------------- main journey: shuttle */
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/shuttle/ride" });
    await waitForPage(cdp, "/shuttle/ride");
    await cdp.eval(HELPERS);
    const ride = await cdp.eval(`(async () => {
      __smoke.set("pickup", "14 Willow Lane");
      __smoke.set("destination", "Community center");
      __smoke.radio("when", "now");
      __smoke.set("time", "10:15");
      __smoke.set("passengers", "2");
      __smoke.set("name", "Step 8 Smoke Test");
      __smoke.set("phone", "5550100123");
      __smoke.submit();
      await new Promise((r) => setTimeout(r, 500));
      return { state: __smoke.state(), storage: __smoke.storage() };
    })()`);
    const rideRef = (ride.state.bodyLen && ride.state.hash.includes("ride-confirmation")
      ? (await cdp.eval("document.body.innerText.match(/SR-\\d{4}/) ? document.body.innerText.match(/SR-\\d{4}/)[0] : ''"))
      : "");
    record("Main journey: shuttle ride reaches confirmation", ride.state.hash.includes("shuttle/ride-confirmation") ? "Pass" : "Fail", ride.state.hash);
    record("Main journey: confirmation shows a request reference", /^SR-\d{4}$/.test(rideRef) ? "Pass" : "Fail", rideRef || "no reference");
    record("Main journey: phone number is not persisted", !JSON.stringify(ride.storage).includes("5550100123") ? "Pass" : "Fail", "localStorage/sessionStorage searched");
    await capture(cdp, "shuttle-confirmation");

    await cdp.eval(`location.hash = "#/admin/requests"; "ok"`);
    await sleep(500);
    const adminReq = await snapshot(cdp);
    record("Main journey: request appears in the Admin portal", rideRef && adminReq.bodyLen && (await cdp.eval("document.body.innerText.includes(" + JSON.stringify(rideRef) + ")")) ? "Pass" : "Fail", rideRef);

    /* ---------------------------------------------------------- donation journey */
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/donations/anonymous" });
    await waitForPage(cdp, "/donations/anonymous");
    await cdp.eval(HELPERS);
    const donation = await cdp.eval(`(async () => {
      __smoke.radio("amount", "50");
      __smoke.set("cardNumber", "4242 4242 4242 4242");
      __smoke.set("expiry", "12/30");
      __smoke.set("cvc", "123");
      __smoke.submit();
      await new Promise((r) => setTimeout(r, 500));
      return { state: __smoke.state(), storage: __smoke.storage() };
    })()`);
    const donationText = await cdp.eval("document.body.innerText");
    const donationStore = JSON.stringify(donation.storage);
    record("Donation journey: anonymous gift reaches confirmation and shows $50",
      donation.state.hash.includes("anonymous-confirmation") && /\$50/.test(donationText) ? "Pass" : "Fail",
      donation.state.hash);
    record("Donation journey: full card number and CVC are not persisted",
      !/4242 4242 4242 4242|4242424242424242/.test(donationStore) && !/"cvc"\s*:\s*"123"/.test(donationStore)
        ? "Pass" : "Fail", "localStorage/sessionStorage searched");

    /* ---------------------------------------------------------- responsive */
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
    await cdp.send("Page.navigate", { url: BASE + "?smoke=" + Date.now() + "#/" });
    await waitForPage(cdp, "/ (mobile)");
    const mobile = await cdp.eval("({scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth})");
    record("No horizontal overflow at 375 px", mobile.scrollWidth <= mobile.clientWidth ? "Pass" : "Fail",
      mobile.scrollWidth + "px content in " + mobile.clientWidth + "px viewport");
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1360, height: 900, deviceScaleFactor: 1, mobile: false });

    /* ---------------------------------------------------------- public-only checks */
    if (PUBLIC_ONLY) {
      const privatePaths = [
        "docs/qa/Step6-Test-Report.md",
        "docs/deploy/Step8-Deploy-Report.md",
        "README.md",
        ".github/workflows/deploy-pages.yml",
        "docs/screenshots/step6/app-home.png"
      ];
      const privateRows = [];
      let privateOk = true;
      for (const p of privatePaths) {
        const res = await fetch(BASE + p);
        privateRows.push({ path: p, status: res.status });
        if (res.status !== 404) privateOk = false;
      }
      record("Internal docs and repository files are NOT published on the site", privateOk ? "Pass" : "Fail",
        privateRows.map((r) => r.path + "=" + r.status).join(", "));
    } else {
      record("Internal docs and repository files are NOT published on the site", "Not run",
        "Local python server serves the repository root; this check only applies to the live site");
    }

    const miss = await fetch(BASE + "does/not/exist");
    record("Unknown direct path returns 404 (no SPA rewrite needed)", miss.status === 404 ? "Pass" : "Fail", "HTTP " + miss.status);

    /* ---------------------------------------------------------- console/network */
    record("No console errors during the smoke test", consoleErrors.length === 0 ? "Pass" : "Fail",
      consoleErrors.length ? [...new Set(consoleErrors)].join(" | ").slice(0, 1500) : "0 errors");
    record("No failed network requests during the smoke test", networkFailures.length === 0 ? "Pass" : "Fail",
      networkFailures.length ? [...new Set(networkFailures)].join(" | ").slice(0, 1500) : "0 failures");

    ws.close();
  } catch (e) {
    record("Smoke test completed", "Fail", e.message);
    console.error("FATAL", e);
    exitCode = 1;
  } finally {
    chrome.kill();
  }

  const summary = {
    label: LABEL,
    baseUrl: BASE,
    testedAt: new Date().toISOString(),
    chrome: CHROME,
    checks,
    totals: {
      pass: checks.filter((c) => c.status === "Pass").length,
      fail: checks.filter((c) => c.status === "Fail").length,
      knownGap: checks.filter((c) => c.status === "Known gap").length,
      notRun: checks.filter((c) => c.status === "Not run").length,
      total: checks.length
    },
    consoleErrors,
    networkFailures,
    assetResponses,
    screenshots
  };
  fs.writeFileSync(RESULT_FILE, JSON.stringify(summary, null, 2));
  console.log("\n" + summary.totals.pass + " pass, " + summary.totals.fail + " fail, " +
    summary.totals.knownGap + " known gap, " + summary.totals.notRun + " not run — " + RESULT_FILE);

  if (checks.some((c) => c.status === "Fail")) exitCode = 1;
  process.exitCode = exitCode;
})();
