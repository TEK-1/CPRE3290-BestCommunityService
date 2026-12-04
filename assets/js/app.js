/* Router, forms, and demo interactions for the Best Community Service prototype. */
(function () {
  "use strict";

  const U = window.BCS_UI;
  const S = window.BCS_STATE;
  const D = window.BCS_DATA;
  const V = window.BCS_VIEWS;
  const app = document.getElementById("app");

  let loginTimer = null;
  let toastTimer = null;
  let pendingConfirm = null;

  const LOGIN_NOTICE_KEY = "bcs-demo-login-notice-v1";
  const LOGIN_NOTICE_ROUTES = [
    "/classes/volunteer-scheduling",
    "/shuttle/driver-availability",
    "/help-at-home/volunteer-availability"
  ];

  /* -------------------------------------------------------------- Routing */

  const ROUTES = {
    "/": V.home,
    "/signin": V.signin,
    "/signup": V.signup,
    "/volunteer": V.volunteer,
    "/ask": V.ask,

    "/packages/coordinated": function () { return V.packageForm("coordinated"); },
    "/packages/class-visit": function () { return V.packageForm("class-visit"); },
    "/packages/hosted": function () { return V.packageForm("hosted"); },
    "/packages/confirmation": V.requestReceived,

    "/classes": V.classes,
    "/classes/calendar": V.classesCalendar,
    "/classes/signup": V.classesSignup,
    "/classes/confirmation": V.classesConfirmation,
    "/classes/volunteer-registration": V.classesVolunteerRegistration,
    "/classes/volunteer-scheduling": V.classesScheduling,
    "/classes/volunteer-review": V.classesVolunteerReview,
    "/classes/session-confirmation": V.sessionConfirmation,

    "/event-services": V.eventServices,
    "/event-services/space": function () { return V.roomRequest("space"); },
    "/event-services/equipment": function () { return V.roomRequest("equipment"); },
    "/event-services/catering": function () { return V.roomRequest("catering"); },
    "/event-services/review": V.roomReview,
    "/event-services/confirmation": V.roomConfirmation,

    "/shuttle": V.shuttle,
    "/shuttle/ride": V.shuttleRide,
    "/shuttle/trips": V.shuttleTrips,
    "/shuttle/ride-confirmation": V.shuttleRideConfirmation,
    "/shuttle/driver-registration": V.shuttleDriverRegistration,
    "/shuttle/driver-review": V.shuttleDriverReview,
    "/shuttle/driver-approved": V.shuttleDriverApproved,
    "/shuttle/driver-availability": V.shuttleDriverAvailability,
    "/shuttle/availability-review": V.shuttleAvailabilityReview,

    "/help-at-home": V.helpAtHome,
    "/help-at-home/request": V.hahRequest,
    "/help-at-home/review": V.hahReview,
    "/help-at-home/confirmation": V.hahConfirmation,
    "/help-at-home/volunteer-registration": V.hahVolunteerRegistration,
    "/help-at-home/volunteer-availability": V.hahVolunteerAvailability,
    "/help-at-home/volunteer-submitted": V.hahVolunteerSubmitted,
    "/help-at-home/volunteer-review": V.hahVolunteerReview,

    "/donations": V.donations,
    "/donations/anonymous": V.donateAnonymous,
    "/donations/registered": V.donateRegistered,
    "/donations/anonymous-confirmation": V.donateAnonymousConfirmation,
    "/donations/receipt": V.donateReceipt,

    "/admin": V.adminOverview,
    "/admin/bookings": V.adminBookings,
    "/admin/requests": V.adminRequests,
    "/admin/volunteers": V.adminVolunteers,
    "/admin/staff": V.adminStaff,
    "/admin/donations": V.adminDonations,
    "/admin/reports": V.adminReports
  };

  function parseHash() {
    const raw = (window.location.hash || "#/").replace(/^#/, "") || "/";
    const split = raw.split("?");
    const pathname = (split[0] || "/").replace(/\/+$/, "") || "/";
    return { pathname: pathname, params: new URLSearchParams(split[1] || "") };
  }

  function resolve(pathname) {
    if (ROUTES[pathname]) return { view: ROUTES[pathname], match: null };
    const m = pathname.match(/^\/classes\/([^/]+)$/);
    if (m) return { view: V.classDetail, match: [decodeURIComponent(m[1])] };
    return { view: V.notFound, match: null };
  }

  function render() {
    const route = parseHash();
    const found = resolve(route.pathname);
    const view = found.view;
    const args = found.match ? found.match.concat([route.params]) : [route.params];
    app.innerHTML = view.apply(null, args);

    const heading = app.querySelector("h1");
    document.title = (heading ? heading.textContent.trim() + " · " : "") + "Best Community Service";

    const nav = app.querySelector(".main-nav");
    if (nav) nav.classList.remove("open");
    const toggle = app.querySelector('[data-action="toggle-menu"]');
    if (toggle) toggle.setAttribute("aria-expanded", "false");

    scheduleLoginNotice(route.pathname);
  }

  function go(path) {
    const next = "#" + path;
    if (window.location.hash === next) {
      render();
    } else {
      window.location.hash = next;
    }
  }

  /* --------------------------------------------------------------- Toasts */

  function toast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.innerHTML = U.esc(message) + '<button type="button" data-action="dismiss-toast">Dismiss</button>';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      const current = document.querySelector(".toast");
      if (current) current.remove();
    }, 4500);
  }

  /* --------------------------------------------------------------- Modals */

  function closeModal() {
    const el = document.querySelector(".modal-backdrop");
    if (el) el.remove();
    document.body.style.overflow = "";
    pendingConfirm = null;
  }

  function openModal(options) {
    closeModal();
    const wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.setAttribute("data-modal-backdrop", "");
    wrap.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
        '<div class="eyebrow">Demo notice</div>' +
        "<h2 id=\"modal-title\">" + U.esc(options.title) + "</h2>" +
        "<div>" + options.body + "</div>" +
        '<div class="modal-actions">' + options.actions + "</div>" +
      "</div>";
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    const focusTarget = wrap.querySelector("button, a");
    if (focusTarget) focusTarget.focus();
  }

  function confirmDialog(options) {
    openModal({
      title: options.title,
      body: "<p>" + options.body + "</p>",
      actions:
        '<button class="btn btn-quiet" type="button" data-modal-close>Cancel</button>' +
        '<button class="btn btn-danger" type="button" data-modal-confirm>' + U.esc(options.confirmLabel) + "</button>"
    });
    pendingConfirm = options.onConfirm;
  }

  function showLoginModal() {
    openModal({
      title: "Sign in required",
      body:
        "<p>This area is for signed-in volunteers. The Figma prototype shows this notice on a five-second timer; this demo copies that behaviour without a real login.</p>" +
        '<p class="small">No account is checked and no personal data is stored.</p>',
      actions:
        '<button class="btn btn-quiet" type="button" data-modal-close>Continue in demo</button>' +
        '<button class="btn btn-primary" type="button" data-modal-link="#/signin">Go to sign in</button>'
    });
  }

  function scheduleLoginNotice(pathname) {
    clearTimeout(loginTimer);
    if (LOGIN_NOTICE_ROUTES.indexOf(pathname) === -1) return;
    let alreadyShown = false;
    try { alreadyShown = sessionStorage.getItem(LOGIN_NOTICE_KEY) === "1"; } catch (err) {}
    if (alreadyShown) return;
    loginTimer = setTimeout(function () {
      try { sessionStorage.setItem(LOGIN_NOTICE_KEY, "1"); } catch (err) {}
      showLoginModal();
    }, 5000);
  }

  /* -------------------------------------------------------------- Downloads */

  function download(filename, text, mime) {
    try {
      const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      return true;
    } catch (err) {
      toast("This browser could not create the download.");
      return false;
    }
  }

  function receiptAmount() {
    const s = S.session.registeredDonation || {};
    const other = Number(s.otherAmount);
    if (s.amount === "other" && other > 0) return other;
    return Number(s.amount) || 25;
  }

  function downloadReceipt() {
    const s = S.session.registeredDonation || {};
    const lines = [
      "BEST COMMUNITY SERVICE (fictional prototype)",
      "Donation receipt — sample only, not a tax document",
      "-----------------------------------------------",
      "Receipt number: RC-2026-0042",
      "Donor: " + (s.name || "Jamie Taylor"),
      "Email: " + (s.email || "you@example.com"),
      "Date: Dec 3, 2026",
      "Payment: Card ending 4242",
      "Amount: " + U.money(receiptAmount()),
      "-----------------------------------------------",
      "No card was charged. This file was generated in your browser.",
      "It has no legal or tax value."
    ];
    if (download("bcs-sample-receipt.txt", lines.join("\n"))) {
      toast("Sample receipt downloaded.");
    }
  }

  function csvCell(value) {
    const text = String(value == null ? "" : value).replace(/"/g, '""');
    return '"' + text + '"';
  }

  function exportReport() {
    const rows = [["Section", "Reference", "Name", "Detail", "Status", "Amount"]];
    S.admin.bookings.forEach(function (b) {
      rows.push(["Bookings", b.id, b.name, b.service + " · " + b.date + " · " + b.guests + " guests", b.status, b.total]);
    });
    S.admin.requests.forEach(function (r) {
      rows.push(["Service requests", r.id, r.name, r.type + " · " + r.detail + " · " + r.date, r.status, ""]);
    });
    S.admin.donations.forEach(function (d) {
      rows.push(["Donations", d.id, d.donor, d.type + " · " + d.date, d.type, d.amount]);
    });
    rows.push([]);
    rows.push(["Totals", "", "", "", "", ""]);
    rows.push(["Donations", "", "", "", "", S.admin.donations.reduce(function (sum, d) { return sum + Number(d.amount || 0); }, 0)]);
    const csv = rows.map(function (row) { return row.map(csvCell).join(","); }).join("\r\n");
    if (download("bcs-demo-report.csv", csv, "text/csv;charset=utf-8")) {
      toast("Demo report downloaded.");
    }
  }

  /* ---------------------------------------------------------------- Forms */

  function remember(key, data) {
    S.session[key] = data;
    S.saveSession();
  }

  function handleForm(name, data) {
    switch (name) {
      case "signin":
        S.setRole("Community member");
        toast("Signed in to the demo.");
        go("/");
        break;
      case "signup":
        S.setRole("Community member");
        toast("Demo account created. No data was stored.");
        go("/");
        break;
      case "ask":
        go("/ask?sent=1");
        break;
      case "package":
        remember("package", data);
        go("/packages/confirmation?type=" + encodeURIComponent(data.packageType || "Request"));
        break;
      case "class-signup":
        remember("classSignup", data);
        go("/classes/confirmation");
        break;
      case "classes-volunteer":
        remember("classVolunteer", data);
        go("/classes/volunteer-review");
        break;
      case "class-session":
        remember("classSession", data);
        go("/classes/session-confirmation");
        break;
      case "room-space":
      case "room-equipment":
      case "room-catering": {
        const key = data.kind || name.replace("room-", "");
        const reqs = S.session.roomRequests || {};
        reqs[key] = data;
        S.session.roomRequests = reqs;
        S.saveSession();
        toast("Request added to the sample review.");
        go("/event-services/review");
        break;
      }
      case "room-payment": {
        const reqs = S.session.roomRequests || {};
        const keys = Object.keys(reqs);
        const services = keys.length ? keys.map(function (k) {
          return k === "space" ? "Event space" : k === "equipment" ? "Equipment rental" : "Catering";
        }).join(" + ") : "Event space";
        const first = reqs.space || reqs.equipment || reqs.catering || {};
        remember("roomBooking", {
          reference: "BK-" + Math.floor(1050 + Math.random() * 850),
          total: Number(data.total) || 320,
          date: first.date || "2026-11-18",
          guests: first.guests || 40,
          services: services
        });
        go("/event-services/confirmation");
        break;
      }
      case "shuttle-ride":
        remember("ride", data);
        go("/shuttle/ride-confirmation");
        break;
      case "driver-registration":
        remember("driverApplication", data);
        go("/shuttle/driver-review");
        break;
      case "driver-availability":
        remember("driverAvailability", data);
        go("/shuttle/availability-review");
        break;
      case "hah-request":
        remember("hahRequest", data);
        go("/help-at-home/review");
        break;
      case "hah-review":
        go("/help-at-home/confirmation");
        break;
      case "hah-volunteer":
        remember("hahVolunteer", data);
        go("/help-at-home/volunteer-availability");
        break;
      case "hah-availability":
        remember("hahAvailability", data);
        go("/help-at-home/volunteer-submitted");
        break;
      case "donate-anonymous":
        remember("anonymousDonation", data);
        go("/donations/anonymous-confirmation");
        break;
      case "donate-registered":
        remember("registeredDonation", data);
        go("/donations/receipt");
        break;
      default:
        toast("This demo form is not connected to a service.");
    }
  }

  /* ------------------------------------------------------------- Calendar */

  function updateDateField(button) {
    const calEl = button.closest(".calendar");
    if (!calEl) return;
    const key = calEl.getAttribute("data-calendar");
    if (!key || !S.cal[key]) return;
    const multi = !!button.closest('[data-multi="true"]');
    const iso = button.getAttribute("data-pick-date");
    let selected = (S.cal[key].selected || []).slice();

    if (multi) {
      const index = selected.indexOf(iso);
      if (index === -1) selected.push(iso);
      else selected.splice(index, 1);
    } else {
      selected = [iso];
    }
    S.cal[key].selected = selected;

    calEl.querySelectorAll("[data-pick-date]").forEach(function (dayButton) {
      const on = selected.indexOf(dayButton.getAttribute("data-pick-date")) !== -1;
      dayButton.classList.toggle("selected", on);
      dayButton.setAttribute("aria-pressed", on ? "true" : "false");
    });

    const field = calEl.closest(".field");
    if (!field) return;
    const hidden = field.querySelector('input[type="hidden"]');
    if (hidden) hidden.value = multi ? selected.join(",") : (selected[0] || "");
    const dateDisplay = field.querySelector(".date-display");
    if (dateDisplay) dateDisplay.textContent = selected.length ? "Selected: " + U.formatDays(selected) : "Choose a date on the calendar.";
    const daysDisplay = field.querySelector(".days-display");
    if (daysDisplay) daysDisplay.textContent = selected.length ? "Selected days: " + U.formatDays(selected) : "Choose one or more days.";
  }

  /* ----------------------------------------------------------- Delegation */

  document.addEventListener("click", function (event) {
    const target = event.target.closest(
      "[data-action],[data-demo-role],[data-scroll],[data-cal-nav],[data-pick-date],[data-filter]," +
      "[data-modal-close],[data-modal-confirm],[data-modal-link]"
    );
    if (!target) return;

    if (target.hasAttribute("data-modal-close")) {
      event.preventDefault();
      closeModal();
      return;
    }

    if (target.hasAttribute("data-modal-confirm")) {
      event.preventDefault();
      const callback = pendingConfirm;
      closeModal();
      if (callback) callback();
      return;
    }

    if (target.hasAttribute("data-modal-link")) {
      event.preventDefault();
      const link = target.getAttribute("data-modal-link");
      closeModal();
      go(link.replace(/^#/, ""));
      return;
    }

    if (target.hasAttribute("data-pick-date")) {
      event.preventDefault();
      updateDateField(target);
      return;
    }

    if (target.hasAttribute("data-cal-nav")) {
      event.preventDefault();
      const key = target.getAttribute("data-cal-key");
      if (!S.cal[key]) return;
      const direction = target.getAttribute("data-cal-nav") === "prev" ? -1 : 1;
      const date = new Date(S.cal[key].year, S.cal[key].month + direction, 1);
      S.cal[key].year = date.getFullYear();
      S.cal[key].month = date.getMonth();
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }

    if (target.hasAttribute("data-filter")) {
      event.preventDefault();
      const filter = target.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (button) {
        button.classList.toggle("active", button === target);
      });
      let count = 0;
      document.querySelectorAll("#class-list .class-item").forEach(function (item) {
        const show = filter === "All" || item.getAttribute("data-category") === filter;
        item.classList.toggle("hidden", !show);
        if (show) count += 1;
      });
      const countEl = document.getElementById("filter-count");
      if (countEl) countEl.textContent = count + (count === 1 ? " session" : " sessions");
      return;
    }

    if (target.hasAttribute("data-scroll")) {
      event.preventDefault();
      const section = document.getElementById(target.getAttribute("data-scroll"));
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (target.hasAttribute("data-demo-role")) {
      event.preventDefault();
      S.setRole(target.getAttribute("data-demo-role"));
      toast("Opening the demo portal as " + S.role + ".");
      go("/admin");
      return;
    }

    const action = target.getAttribute("data-action");

    if (action === "toggle-menu") {
      const nav = document.querySelector(".main-nav");
      if (!nav) return;
      const open = nav.classList.toggle("open");
      target.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }

    if (action === "toggle-password") {
      const input = document.getElementById(target.getAttribute("data-target"));
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      target.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      return;
    }

    if (action === "show-login-modal") {
      event.preventDefault();
      showLoginModal();
      return;
    }

    if (action === "set-status") {
      event.preventDefault();
      const collection = target.getAttribute("data-collection");
      const id = target.getAttribute("data-id");
      const status = target.getAttribute("data-status");
      const list = S.admin[collection] || [];
      const item = list.find(function (row) { return row.id === id; });
      if (!item) return;
      item.status = status;
      S.save();
      render();
      toast(item.id + " marked " + status + " in the demo.");
      return;
    }

    if (action === "simulate-driver-approval") {
      event.preventDefault();
      toast("Demo approval applied. No checks were performed.");
      go("/shuttle/driver-approved");
      return;
    }

    if (action === "book-trip") {
      event.preventDefault();
      const trip = D.trips.find(function (t) { return t.id === target.getAttribute("data-trip"); });
      if (trip) {
        remember("ride", {
          route: trip.route,
          date: trip.date,
          time: trip.time,
          pickup: "Community centre",
          destination: trip.route,
          passengers: "1"
        });
      }
      go("/shuttle/ride-confirmation" + (trip ? "?trip=" + encodeURIComponent(trip.id) : ""));
      return;
    }

    if (action === "download-receipt") {
      event.preventDefault();
      downloadReceipt();
      return;
    }

    if (action === "export-report") {
      event.preventDefault();
      exportReport();
      return;
    }

    if (action === "dismiss-toast") {
      const el = document.querySelector(".toast");
      if (el) el.remove();
      return;
    }

    if (action === "reset-demo") {
      event.preventDefault();
      confirmDialog({
        title: "Reset demo data?",
        body: "This clears local status changes and form progress in this browser. It does not affect any real system.",
        confirmLabel: "Reset demo",
        onConfirm: function () {
          S.reset();
          render();
          toast("Demo data reset.");
        }
      });
    }
  });

  document.addEventListener("submit", function (event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();

    const missingDate = form.querySelector('input[type="hidden"][name="date"]');
    const missingDays = form.querySelector('input[type="hidden"][name="days"]');
    if (missingDate && !missingDate.value && form.querySelector("[data-pick-date]")) {
      const when = form.querySelector('input[name="when"]:checked');
      if (when && when.value === "now") {
        const today = new Date();
        missingDate.value = today.getFullYear() + "-" + U.pad(today.getMonth() + 1) + "-" + U.pad(today.getDate());
      } else {
        toast("Choose a date on the calendar before continuing.");
        return;
      }
    }
    if (missingDays && !missingDays.value && form.querySelector("[data-pick-date]")) {
      toast("Choose at least one day on the calendar.");
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = {};
    new FormData(form).forEach(function (value, key) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        if (!Array.isArray(data[key])) data[key] = [data[key]];
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });
    handleForm(form.getAttribute("data-form"), data);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });

  document.addEventListener("click", function (event) {
    if (event.target && event.target.hasAttribute && event.target.hasAttribute("data-modal-backdrop")) {
      closeModal();
    }
  });

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo(0, 0);
  });

  if (!window.location.hash) {
    try {
      window.history.replaceState(null, "", "#/");
    } catch (err) {
      window.location.hash = "#/";
    }
  }

  render();
})();
