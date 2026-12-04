/* Shared UI helpers and layout for the Best Community Service prototype. */
(function () {
  "use strict";

  const DATA = window.BCS_DATA;
  const STATE = window.BCS_STATE;

  const ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    house: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    handHeart: '<path d="M11 14 8.5 11.5a2.1 2.1 0 0 1 3-3L13 10l1.5-1.5a2.1 2.1 0 0 1 3 3L15 14"/><path d="M2 13h3l3 3h4l3-3h4"/><path d="M2 19h20"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    bus: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9H4z"/><path d="M4 11h16"/><path d="M7 15v3M17 15v3"/><circle cx="8" cy="18" r="1"/><circle cx="16" cy="18" r="1"/>',
    car: '<path d="m5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11"/><path d="M3 11h18v6H3z"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calendarCheck: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    receipt: '<path d="M4 2h16v20l-3-2-3 2-3-2-3 2-4-2z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    utensils: '<path d="M4 3v7a3 3 0 0 0 3 3h0V3M7 13v8M17 3c-2 2-2 6 0 8v10M17 3c2 2 2 6 0 8"/>',
    chair: '<path d="M6 3v9h12V3M4 12h16v6H4zM6 18v3M18 18v3"/>',
    sparkles: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>'
  };

  function icon(name, cls) {
    const path = ICONS[name] || ICONS.info;
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + "</svg>";
  }

  function logoMark() {
    return '<span class="brand-mark" aria-hidden="true"><svg class="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="7" r="3.2"/><path d="M16 1.5v1.5M9.8 4.2l1 1.1M22.2 4.2l-1 1.1"/><path d="M6 17 16 9l10 8"/><path d="M8 16v11h16V16"/><path d="M13 27v-6h6v6"/><path d="M10 20c1.5-1.3 3-1.3 4.5 0M17.5 20c1.5-1.3 3-1.3 4.5 0"/></svg></span>';
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function money(n) {
    const num = Number(n) || 0;
    return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function moneyShort(n) {
    return "$" + (Number(n) || 0).toLocaleString("en-US");
  }

  function statusChip(status) {
    const s = String(status || "").toLowerCase();
    let cls = "chip-neutral";
    if (/(approved|active|complete|confirmed|paid|received)/.test(s)) cls = "chip-success";
    else if (/(pending|review|new|in progress|assigned|on leave)/.test(s)) cls = "chip-pending";
    else if (/(declined|cancelled|canceled|failed)/.test(s)) cls = "chip-danger";
    else if (/(info|draft)/.test(s)) cls = "chip-info";
    return '<span class="chip ' + cls + '">' + esc(status) + "</span>";
  }

  function prototypeStrip() {
    return '<div class="prototype-strip">Prototype · sponsor approval required before development</div>';
  }

  const NAV = [
    ["/event-services", "Event Services"],
    ["/classes", "Classes"],
    ["/shuttle", "Shuttle"],
    ["/help-at-home", "Help at Home"],
    ["/donations", "Donations"],
    ["/signin", "Sign in"]
  ];

  function header(active) {
    const links = NAV.map(function (item) {
      const href = item[0];
      const label = item[1];
      const current = active === href || (href !== "/" && active && active.indexOf(href) === 0);
      return '<a href="#' + href + '"' + (current ? ' aria-current="page"' : "") + ">" + label + "</a>";
    }).join("");
    return '<header class="site-header">' +
      '<div class="header-inner">' +
        '<a class="brand" href="#/" aria-label="Best Community Service home">' + logoMark() +
          '<span class="brand-name">Best Community<span>Service</span></span>' +
        "</a>" +
        '<button class="btn btn-quiet btn-sm menu-toggle" data-action="toggle-menu" aria-expanded="false" aria-controls="main-nav">' + icon("menu") + " Menu</button>" +
        '<nav class="main-nav" id="main-nav" aria-label="Main">' + links +
          '<span class="header-cta"><a class="btn btn-primary" href="#/volunteer">Get involved</a></span>' +
        "</nav>" +
      "</div>" +
    "</header>";
  }

  function footer() {
    return '<footer class="site-footer">' +
      '<div class="footer-inner">' +
        "<div>" +
          '<a class="brand" href="#/" style="color:#fff">' + logoMark() + '<span class="brand-name" style="color:#fff">Best Community<span style="color:#ffe07a">Service</span></span></a>' +
          "<p class=\"mt-2\">A fictional non-profit prototype. Neighbours supporting neighbours through practical services, classes, and shared meals.</p>" +
        "</div>" +
        '<div><h4>Services</h4><ul class="footer-links"><li><a href="#/event-services">Event Services</a></li><li><a href="#/classes">Classes</a></li><li><a href="#/shuttle">Shuttle</a></li><li><a href="#/help-at-home">Help at Home</a></li><li><a href="#/donations">Donations</a></li></ul></div>' +
        '<div><h4>Get in touch</h4><ul class="footer-links"><li><a href="#/ask">Contact the team</a></li><li><a href="#/volunteer">Volunteer</a></li><li><a href="#/signin">Sign in</a></li><li><a href="#/admin">Admin / staff demo</a></li></ul><p class="tiny" style="color:#b9c7b5;margin-top:.75rem">Demo data only. No real payments or personal data.</p></div>' +
      "</div>" +
      '<div class="footer-bottom"><span>© 2026 Best Community Service (fictional).</span><span><a href="#/ask">Accessibility</a> · <a href="#/ask">Privacy</a> · Prototype</span></div>' +
    "</footer>";
  }

  function shell(content, active) {
    return prototypeStrip() + header(active) + '<main id="main" class="page">' + content + "</main>" + footer();
  }

  const ADMIN_NAV = [
    ["/admin", "Overview", "chart"],
    ["/admin/bookings", "Bookings", "calendar"],
    ["/admin/requests", "Service requests", "bus"],
    ["/admin/volunteers", "Volunteers", "users"],
    ["/admin/staff", "Staff", "briefcase"],
    ["/admin/donations", "Donations", "heart"],
    ["/admin/reports", "Reports", "receipt"]
  ];

  function adminShell(content, active, role) {
    const nav = ADMIN_NAV.map(function (item) {
      const current = active === item[0];
      return '<a href="#' + item[0] + '"' + (current ? ' aria-current="page"' : "") + ">" + icon(item[2]) + "<span>" + item[1] + "</span></a>";
    }).join("");
    role = role || STATE.role || "Administrator";
    return '<div class="admin-shell">' +
      '<aside class="admin-side">' +
        '<a class="admin-brand" href="#/admin">' + logoMark() + '<span class="brand-name">Best Community<span>Service</span></span></a>' +
        '<div class="admin-role"><strong>Demo mode</strong>Signed in as ' + esc(role) + "<br>No real auth, database, or payments.</div>" +
        '<nav class="admin-nav" aria-label="Admin sections">' + nav + "</nav>" +
        '<div class="admin-side-foot"><a href="#/">← Public site</a><br><button class="btn btn-sm btn-quiet mt-2" data-action="reset-demo">' + icon("refresh") + " Reset demo data</button></div>" +
      "</aside>" +
      '<main id="main" class="admin-main">' + content + "</main>" +
    "</div>";
  }

  function pageHead(opts) {
    opts = opts || {};
    const back = opts.back ? '<a class="back-link" href="#' + opts.back + '">' + icon("arrowLeft") + " " + (opts.backLabel || "Back") + "</a>" : "";
    if (!opts.title && !opts.eyebrow && !opts.intro) return back;
    return back +
      '<div class="' + (opts.center ? "center" : "") + '">' +
        (opts.eyebrow ? '<div class="eyebrow">' + esc(opts.eyebrow) + "</div>" : "") +
        (opts.title ? "<h1>" + esc(opts.title) + "</h1>" : "") +
        (opts.intro ? '<p class="lede' + (opts.center ? " center" : "") + '">' + opts.intro + "</p>" : "") +
      "</div>";
  }

  function field(o) {
    o = o || {};
    const id = "f-" + o.name;
    const req = o.required ? ' <span class="req" aria-hidden="true">*</span>' : "";
    const hint = o.hint ? '<div class="hint">' + o.hint + "</div>" : "";
    const val = o.value != null ? esc(o.value) : "";
    const type = o.type || "text";
    const auto = o.autocomplete ? ' autocomplete="' + o.autocomplete + '"' : "";
    return '<div class="field"><label for="' + id + '">' + o.label + req + "</label>" +
      '<input id="' + id + '" name="' + o.name + '" type="' + type + '" value="' + val + '"' +
      (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : "") +
      (o.required ? " required" : "") + auto + ">" + hint + "</div>";
  }

  function passwordField(o) {
    o = o || {};
    const id = "f-" + o.name;
    return '<div class="field"><label for="' + id + '">' + o.label + (o.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>" +
      '<div class="input-wrap"><input id="' + id + '" name="' + o.name + '" type="password"' +
      (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : "") + (o.required ? " required" : "") + ">" +
      '<button type="button" class="btn-eye" data-action="toggle-password" data-target="' + id + '" aria-label="Show password">' + icon("eye") + "</button></div>" +
      (o.hint ? '<div class="hint">' + o.hint + "</div>" : "") + "</div>";
  }

  function selectField(o) {
    const id = "f-" + o.name;
    const opts = (o.options || []).map(function (opt) {
      const value = typeof opt === "string" ? opt : opt.value;
      const label = typeof opt === "string" ? opt : opt.label;
      return '<option value="' + esc(value) + '"' + (o.value === value ? " selected" : "") + ">" + esc(label) + "</option>";
    }).join("");
    return '<div class="field"><label for="' + id + '">' + o.label + (o.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>" +
      '<select id="' + id + '" name="' + o.name + '"' + (o.required ? " required" : "") + ">" +
      (o.placeholder ? '<option value="">' + esc(o.placeholder) + "</option>" : "") + opts + "</select>" +
      (o.hint ? '<div class="hint">' + o.hint + "</div>" : "") + "</div>";
  }

  function textareaField(o) {
    const id = "f-" + o.name;
    return '<div class="field"><label for="' + id + '">' + o.label + (o.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>" +
      '<textarea id="' + id + '" name="' + o.name + '"' + (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : "") + (o.required ? " required" : "") + ">" + esc(o.value || "") + "</textarea>" +
      (o.hint ? '<div class="hint">' + o.hint + "</div>" : "") + "</div>";
  }

  function checkField(o) {
    const id = "f-" + o.name;
    return '<div class="field"><div class="check"><input id="' + id + '" name="' + o.name + '" type="checkbox"' + (o.required ? " required" : "") + (o.checked ? " checked" : "") + '><label for="' + id + '">' + o.label + "</label></div>" +
      (o.hint ? '<div class="hint">' + o.hint + "</div>" : "") + "</div>";
  }

  function summaryCard(title, rows, total) {
    const body = (rows || []).map(function (r) {
      return '<div class="summary-row"><span class="k">' + r[0] + '</span><span class="v">' + r[1] + "</span></div>";
    }).join("");
    const totalRow = total ? '<div class="summary-row summary-total"><span class="k">' + (total.label || "Total") + '</span><span class="v">' + total.value + "</span></div>" : "";
    return '<div class="summary"><div class="summary-row" style="background:var(--surface)"><strong>' + esc(title || "Summary") + "</strong></div>" + body + totalRow + "</div>";
  }

  function confirmHero(o) {
    o = o || {};
    return '<div class="confirm-hero ' + (o.pending ? "pending" : "") + '">' +
      '<span class="big-icon">' + icon(o.icon || (o.pending ? "clock" : "circleCheck")) + "</span>" +
      "<div><div class=\"eyebrow\">" + esc(o.eyebrow || (o.pending ? "Pending review" : "Confirmed")) + "</div>" +
      "<h1>" + esc(o.title) + "</h1>" +
      "<p class=\"mb-0\">" + o.text + "</p></div>" +
    "</div>";
  }

  function formatDate(value) {
    if (!value) return "—";
    const parts = String(value).split("-");
    if (parts.length !== 3) return value;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }

  function formatDays(value) {
    const list = Array.isArray(value) ? value : String(value || "").split(",").filter(Boolean);
    return list.map(formatDate).join(", ");
  }

  function monthName(y, m) {
    return new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function calendar(o) {
    o = o || {};
    const year = o.year;
    const month = o.month;
    const key = o.key || "classes";
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const markers = o.markers || {};
    const selected = o.selected || [];
    const selectable = !!o.selectable;
    const today = new Date();
    let cells = "";
    const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(function (d) {
      return '<div class="cal-dow">' + d + "</div>";
    }).join("");
    for (let i = 0; i < first; i++) cells += '<div class="cal-day blank" aria-hidden="true"></div>';
    for (let day = 1; day <= days; day++) {
      const iso = year + "-" + pad(month + 1) + "-" + pad(day);
      const isSelected = selected.indexOf(day) !== -1 || selected.indexOf(iso) !== -1;
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
      const marks = markers[day] || [];
      const markHtml = marks.map(function (m) {
        return '<span class="dot ' + (m.tone || "") + '" title="' + esc(m.label) + '"></span>' + (m.label ? '<span class="marker">' + esc(m.label) + "</span>" : "");
      }).join("");
      const cls = "cal-day" + (isSelected ? " selected" : "") + (isToday ? " today" : "");
      if (selectable) {
        cells += '<button type="button" class="' + cls + '" data-pick-date="' + year + "-" + pad(month + 1) + "-" + pad(day) + '" aria-pressed="' + (isSelected ? "true" : "false") + '"><span class="dnum">' + day + "</span>" + markHtml + "</button>";
      } else {
        cells += '<div class="' + cls + '"><span class="dnum">' + day + "</span>" + markHtml + "</div>";
      }
    }
    return '<div class="calendar" data-calendar="' + key + '">' +
      '<div class="cal-head"><button type="button" class="btn btn-quiet btn-sm" data-cal-nav="prev" data-cal-key="' + key + '" aria-label="Previous month">' + icon("chevronLeft") + "</button>" +
      "<h3>" + monthName(year, month) + "</h3>" +
      '<button type="button" class="btn btn-quiet btn-sm" data-cal-nav="next" data-cal-key="' + key + '" aria-label="Next month">' + icon("chevronRight") + "</button></div>" +
      '<div class="cal-grid">' + dows + cells + "</div>" +
      (o.legend ? '<div class="cal-legend">' + o.legend + "</div>" : "") +
    "</div>";
  }

  function classMarkers(year, month, list) {
    const markers = {};
    (list || DATA.classes).forEach(function (c) {
      const parts = c.date.split("-");
      if (Number(parts[0]) === year && Number(parts[1]) === month + 1) {
        const day = Number(parts[2]);
        markers[day] = markers[day] || [];
        markers[day].push({ label: c.title, tone: c.color || "" });
      }
    });
    return markers;
  }

  function tripMarkers(year, month) {
    const markers = {};
    DATA.trips.forEach(function (t) {
      const parts = t.date.split("-");
      if (Number(parts[0]) === year && Number(parts[1]) === month + 1) {
        const day = Number(parts[2]);
        markers[day] = markers[day] || [];
        markers[day].push({ label: t.route, tone: "green" });
      }
    });
    return markers;
  }

  function agreementNote() {
    return '<p class="form-note">' + icon("info") + " This is a prototype. No request, payment, or message is sent, and no personal data is stored outside your browser.</p>";
  }

  function emptyState(text) {
    return '<div class="empty">' + esc(text) + "</div>";
  }

  window.BCS_UI = {
    DATA: DATA,
    STATE: STATE,
    icon: icon,
    logoMark: logoMark,
    esc: esc,
    money: money,
    moneyShort: moneyShort,
    statusChip: statusChip,
    shell: shell,
    adminShell: adminShell,
    header: header,
    footer: footer,
    pageHead: pageHead,
    field: field,
    passwordField: passwordField,
    selectField: selectField,
    textareaField: textareaField,
    checkField: checkField,
    summaryCard: summaryCard,
    confirmHero: confirmHero,
    formatDate: formatDate,
    formatDays: formatDays,
    monthName: monthName,
    pad: pad,
    calendar: calendar,
    classMarkers: classMarkers,
    tripMarkers: tripMarkers,
    agreementNote: agreementNote,
    emptyState: emptyState
  };
})();
