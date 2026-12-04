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
    // Set after openModal, because openModal calls closeModal, which clears it.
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


  function downloadReceipt() {
    const s = S.session.registeredDonation || {};
    const lines = [
      "BEST COMMUNITY SERVICE (fictional prototype)",
      "Donation receipt — sample only, not a tax document",
      "-----------------------------------------------",
      "Receipt number: " + (s.receiptNumber || "RC-2026-0042"),
      "Donor: " + (s.name || "Jamie Taylor"),
      "Email: " + (s.email || "you@example.com"),
      "Date: " + U.formatDate(s.date || "2026-12-03"),
      "Payment: Card ending " + (s.last4 || "4242"),
      "Amount: " + U.money(Number(s.amount) || 25),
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

  /* Demo "back office": a submitted request is added to the mock Admin data
     (localStorage) so it shows up in the Admin portal. Nothing leaves the browser. */
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function nextId(list, prefix, floor, width) {
    let max = floor;
    list.forEach(function (row) {
      const n = parseInt(String(row.id).replace(/\D/g, ""), 10);
      if (n > max) max = n;
    });
    return prefix + String(max + 1).padStart(width || 0, "0");
  }

  function addAdminRecord(collection, record, activityText) {
    S.admin[collection].unshift(record);
    if (activityText) {
      S.admin.activity.unshift({ text: activityText, when: "Just now (demo)" });
      S.admin.activity.splice(8);
    }
    S.save();
    return record;
  }

  function lastFour(cardNumber) {
    return String(cardNumber || "").replace(/\D/g, "").slice(-4);
  }

  function donationAmount(data) {
    if (data.amount === "other") return Math.round(Number(data.otherAmount) * 100) / 100;
    return Number(data.amount) || 0;
  }

  /* Extra checks the browser cannot do on its own. Card checks are format-only. */
  function customValidate(form) {
    form.querySelectorAll("input").forEach(function (input) { input.setCustomValidity(""); });
    const name = form.getAttribute("data-form");
    if (name !== "donate-anonymous" && name !== "donate-registered") return;

    const field = function (n) { return form.querySelector('[name="' + n + '"]'); };
    const amount = form.querySelector('input[name="amount"]:checked');
    const other = field("otherAmount");
    if (amount && amount.value === "other" && other) {
      const value = Number(other.value);
      if (!(value >= 1 && value <= 10000)) other.setCustomValidity("Enter an amount between $1 and $10,000.");
    }
    const card = field("cardNumber");
    if (card && card.value) {
      const digits = card.value.replace(/[\s-]/g, "");
      if (!/^\d{13,19}$/.test(digits)) card.setCustomValidity("Enter a 13 to 19 digit demo card number, such as 4242 4242 4242 4242.");
    }
    const expiry = field("expiry");
    if (expiry && expiry.value) {
      const m = expiry.value.replace(/\s/g, "").match(/^(\d{2})\/(\d{2})$/);
      const now = new Date();
      if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) {
        expiry.setCustomValidity("Use the format MM / YY.");
      } else if (2000 + Number(m[2]) < now.getFullYear() || (2000 + Number(m[2]) === now.getFullYear() && Number(m[1]) < now.getMonth() + 1)) {
        expiry.setCustomValidity("This expiry date has passed.");
      }
    }
    const cvc = field("cvc");
    if (cvc && cvc.value && !/^\d{3,4}$/.test(cvc.value.trim())) cvc.setCustomValidity("Enter the 3 or 4 digit code.");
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
        const booking = {
          reference: nextId(S.admin.bookings, "BK-", 1040),
          total: Number(data.total) || 320,
          date: first.date || "2026-11-18",
          guests: first.guests || 40,
          services: services
        };
        addAdminRecord("bookings", {
          id: booking.reference, name: (first.eventType || "Event") + " · " + (first.name || "Guest"),
          service: services, date: booking.date, guests: booking.guests, total: booking.total, status: "Pending"
        }, "New event-services request · " + booking.reference);
        remember("roomBooking", booking);
        go("/event-services/confirmation");
        break;
      }
      case "shuttle-ride": {
        const date = data.when === "now" ? todayISO() : data.date;
        const ref = nextId(S.admin.requests, "SR-", 2080);
        addAdminRecord("requests", {
          id: ref, type: "Shuttle ride", name: data.name,
          detail: "Pickup: " + data.pickup + " → " + data.destination + " · " + data.time + " · " + data.passengers + " passenger(s)",
          date: date, status: "New"
        }, "Shuttle ride request · " + ref + " " + data.name);
        // Phone number is not kept after submit.
        remember("ride", {
          reference: ref, pickup: data.pickup, destination: data.destination, date: date,
          time: data.time, passengers: data.passengers, access: data.access, name: data.name
        });
        go("/shuttle/ride-confirmation");
        break;
      }
      case "driver-registration": {
        const id = nextId(S.admin.volunteers, "V-", 0, 2);
        addAdminRecord("volunteers", {
          id: id, name: data.name, track: "Shuttle", role: data.accessible ? "Driver (accessible vehicle)" : "Driver",
          status: "Pending", hours: 0
        }, "Volunteer application · " + data.name + " · Shuttle");
        // Licence number, phone, and email are not kept after submit.
        remember("driverApplication", { volunteerId: id, name: data.name, experience: data.experience, accessible: !!data.accessible });
        go("/shuttle/driver-review");
        break;
      }
      case "driver-availability":
        remember("driverAvailability", data);
        go("/shuttle/availability-review");
        break;
      case "hah-request":
        remember("hahRequest", data);
        go("/help-at-home/review");
        break;
      case "hah-review": {
        const h = S.session.hahRequest || {};
        if (!h.reference) {
          const ref = nextId(S.admin.requests, "SR-", 2080);
          addAdminRecord("requests", {
            id: ref, type: "Help at Home", name: h.name || "Guest",
            detail: (h.helpType || "Help at Home") + (h.address ? " · " + h.address : ""),
            date: h.date || todayISO(), status: "New"
          }, "Help at Home request · " + ref + " " + (h.name || "Guest"));
          h.reference = ref;
          remember("hahRequest", h);
        }
        go("/help-at-home/confirmation");
        break;
      }
      case "hah-volunteer":
        remember("hahVolunteer", data);
        go("/help-at-home/volunteer-availability");
        break;
      case "hah-availability":
        remember("hahAvailability", data);
        go("/help-at-home/volunteer-submitted");
        break;
      case "donate-anonymous":
      case "donate-registered": {
        const anonymous = name === "donate-anonymous";
        const amount = donationAmount(data);
        const ref = nextId(S.admin.donations, "D-", 9000);
        const card = lastFour(data.cardNumber);
        const date = todayISO();
        // Only the amount, date, and last four card digits are kept. No CVC, expiry,
        // or full card number is stored; anonymous gifts keep no name or email.
        addAdminRecord("donations", {
          id: ref, donor: anonymous ? "Anonymous" : data.name, type: anonymous ? "Anonymous" : "Registered",
          amount: amount, date: date, method: "Card •••• " + card
        }, (anonymous ? "Anonymous" : "Registered") + " donation · " + U.money(amount) + (anonymous ? "" : " · " + data.name));
        if (anonymous) {
          remember("anonymousDonation", { reference: ref, amount: amount, last4: card, date: date });
          go("/donations/anonymous-confirmation");
        } else {
          remember("registeredDonation", {
            reference: ref, receiptNumber: "RC-" + date.slice(0, 4) + "-" + ref.replace(/\D/g, ""),
            name: data.name, email: data.email, amount: amount, last4: card, date: date
          });
          go("/donations/receipt");
        }
        break;
      }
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
    if (dateDisplay) dateDisplay.textContent = selected.length ? "Selected: " + selected.join(", ") : "Choose a date on the calendar.";
    const daysDisplay = field.querySelector(".days-display");
    if (daysDisplay) daysDisplay.textContent = selected.length ? "Selected days: " + selected.join(", ") : "Choose one or more days.";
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
      const application = S.session.driverApplication || {};
      const volunteer = S.admin.volunteers.find(function (v) { return v.id === application.volunteerId; });
      if (volunteer) {
        volunteer.status = "Active";
        S.save();
      }
      toast("Demo approval applied. No checks were performed.");
      go("/shuttle/driver-approved");
      return;
    }

    if (action === "book-trip") {
      event.preventDefault();
      const trip = D.trips.find(function (t) { return t.id === target.getAttribute("data-trip"); });
      if (trip) {
        const ref = nextId(S.admin.requests, "SR-", 2080);
        addAdminRecord("requests", {
          id: ref, type: "Shuttle ride", name: "Seat request (demo)",
          detail: "Scheduled trip " + trip.id + " · " + trip.route + " · " + trip.time,
          date: trip.date, status: "New"
        }, "Scheduled trip seat request · " + ref);
        remember("ride", {
          reference: ref,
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
    const asap = form.querySelector('input[name="when"][value="now"]:checked');
    if (missingDate && !missingDate.value && !asap && form.querySelector("[data-pick-date]")) {
      toast("Choose a date on the calendar before continuing.");
      return;
    }
    if (missingDays && !missingDays.value && form.querySelector("[data-pick-date]")) {
      toast("Choose at least one day on the calendar.");
      return;
    }

    customValidate(form);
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

  /* A custom error blocks the browser's own submit, so clear it as soon as the
     user edits the form; customValidate runs again on the next submit. */
  ["input", "change"].forEach(function (type) {
    document.addEventListener(type, function (event) {
      const form = event.target.closest && event.target.closest("form[data-form]");
      if (!form) return;
      form.querySelectorAll("input").forEach(function (input) { input.setCustomValidity(""); });
      updateDonationTotal(form);
    });
  });

  /* Keep the "Donate $X" button and the summary total in step with the chosen amount. */
  function updateDonationTotal(form) {
    const name = form.getAttribute("data-form");
    if (name !== "donate-anonymous" && name !== "donate-registered") return;
    const checked = form.querySelector('input[name="amount"]:checked');
    const other = form.querySelector('[name="otherAmount"]');
    const amount = donationAmount({ amount: checked ? checked.value : "25", otherAmount: other ? other.value : "" });
    const label = amount > 0 ? U.money(amount) : "$0.00";
    document.querySelectorAll("[data-donate-amount]").forEach(function (el) { el.textContent = label; });
    form.querySelectorAll("[data-donate-label]").forEach(function (el) {
      el.textContent = "Donate " + (amount > 0 ? label.replace(".00", "") : "");
    });
  }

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
