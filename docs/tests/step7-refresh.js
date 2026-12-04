"use strict";
/* Deploy prep: prove each hash route survives a cold load and a hard reload. */
const { spawn } = require("child_process");
const BASE = "http://127.0.0.1:8080/";
const PORT = 9336;
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDP {
  constructor(ws) {
    this.ws = ws; this.n = 1; this.p = new Map();
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.id && this.p.has(m.id)) {
        const { resolve, reject } = this.p.get(m.id); this.p.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      }
    });
  }
  send(method, params) {
    const id = this.n++;
    return new Promise((res, rej) => {
      this.p.set(id, { resolve: res, reject: rej });
      this.ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }
  async eval(x) {
    const r = await this.send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result.value;
  }
}
const json = async (u) => (await fetch(u)).json();
const snapshot = `(() => ({
  hash: location.hash,
  title: document.title,
  heading: (document.querySelector("h1") || {}).textContent || "",
  hasMain: !!document.getElementById("main"),
  bodyLen: document.body.innerText.trim().length,
  errors: window.__errs || []
}))()`;

(async () => {
  const chrome = spawn(CHROME, [
    "--headless=new", "--remote-debugging-port=" + PORT,
    "--user-data-dir=" + process.env.TEMP + "/bcs-refresh-" + Date.now(),
    "--no-first-run", "--disable-extensions", "--hide-scrollbars",
    "--window-size=1360,900", "about:blank"
  ], { stdio: "ignore" });

  try {
    for (let i = 0; i < 80; i++) {
      try { if ((await json(`http://127.0.0.1:${PORT}/json/version`)).webSocketDebuggerUrl) break; } catch (e) {}
      await sleep(150);
    }
    const list = await json(`http://127.0.0.1:${PORT}/json/list`);
    const ws = new WebSocket(list.find((t) => t.type === "page").webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", j); });
    const cdp = new CDP(ws);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");

    const routes = ["/", "/classes", "/classes/calendar", "/shuttle/ride", "/donations/registered", "/help-at-home", "/admin/reports"];
    const results = [];

    for (const route of routes) {
      // 1. Cold load: a brand-new document at the hash URL, as if a visitor pasted the link.
      await cdp.send("Page.navigate", { url: BASE + "#" + route });
      await sleep(1400);
      const cold = await cdp.eval(snapshot);

      // 2. Hard reload of that same URL.
      await cdp.send("Page.reload", { ignoreCache: true });
      await sleep(1400);
      const reload = await cdp.eval(snapshot);

      results.push({
        route,
        cold: { hash: cold.hash, heading: cold.heading.trim().slice(0, 40), bodyLen: cold.bodyLen, hasMain: cold.hasMain },
        reload: { hash: reload.hash, heading: reload.heading.trim().slice(0, 40), bodyLen: reload.bodyLen, hasMain: reload.hasMain },
        ok: cold.hash === reload.hash && cold.heading === reload.heading && reload.bodyLen > 200 && reload.hasMain
      });
    }

    // 3. Fresh tab context with storage cleared, deep link straight to a form + reload.
    await cdp.eval("localStorage.clear(); sessionStorage.clear(); 'ok'");
    await cdp.send("Page.navigate", { url: BASE + "#/donations/anonymous" });
    await sleep(1400);
    const beforeClear = await cdp.eval(snapshot);
    await cdp.send("Page.reload", { ignoreCache: true });
    await sleep(1400);
    const afterClear = await cdp.eval(snapshot);
    results.push({
      route: "/donations/anonymous (storage cleared)",
      cold: { heading: beforeClear.heading.trim().slice(0, 40), bodyLen: beforeClear.bodyLen },
      reload: { heading: afterClear.heading.trim().slice(0, 40), bodyLen: afterClear.bodyLen },
      ok: beforeClear.heading === afterClear.heading && afterClear.bodyLen > 200 && afterClear.hash === "#/donations/anonymous"
    });

    // 4. 404 fallback: a non-hash path really is 404 on a plain static host.
    const http404 = await fetch(BASE + "does/not/exist").then((r) => r.status).catch(() => "error");
    results.push({ route: "/does/not/exist (non-hash)", http404, ok: http404 === 404 });

    console.log(JSON.stringify(results, null, 1));
    ws.close();
  } catch (e) {
    console.error("FATAL", e);
    process.exitCode = 1;
  } finally {
    chrome.kill();
  }
})();
