/* All screens for the Best Community Service prototype. */
(function () {
  "use strict";

  const U = window.BCS_UI;
  const D = window.BCS_DATA;
  const S = window.BCS_STATE;
  const esc = U.esc;
  const money = U.money;
  const icon = U.icon;

  function formShell(o) {
    return U.shell(`
      ${U.pageHead({ eyebrow: o.eyebrow, title: o.title, intro: o.intro, back: o.back, backLabel: o.backLabel })}
      <div class="form-layout page-mid" style="margin:0 auto">
        <div class="form-card">
          <form data-form="${o.formId}">
            ${o.body}
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">${o.submitLabel || "Continue"} ${icon("arrowRight")}</button>
              ${o.back ? `<a class="btn btn-quiet" href="#${o.back}">${o.backLabel || "Back"}</a>` : ""}
            </div>
            ${o.note === false ? "" : U.agreementNote()}
          </form>
        </div>
        <aside>${o.aside || ""}</aside>
      </div>
    `, o.active || "");
  }

  function dateField(label, key, selected) {
    const cal = S.cal[key] || S.cal.request;
    const sel = selected || cal.selected || [];
    return `<div class="field">
      <span class="label">${label} <span class="req" aria-hidden="true">*</span></span>
      ${U.calendar({ year: cal.year, month: cal.month, key: key, selectable: true, selected: sel })}
      <div class="hint date-display" id="date-display">${sel.length ? "Selected: " + sel.join(", ") : "Choose a date on the calendar."}</div>
      <input type="hidden" name="date" value="${sel[0] || ""}">
    </div>`;
  }

  function availabilityField(label, key, selected) {
    const cal = S.cal[key] || S.cal.request;
    const sel = selected || cal.selected || [];
    return `<div class="field">
      <span class="label">${label} <span class="req" aria-hidden="true">*</span></span>
      <div data-multi="true">${U.calendar({ year: cal.year, month: cal.month, key: key, selectable: true, selected: sel })}</div>
      <div class="hint days-display" id="days-display">${sel.length ? "Selected days: " + sel.join(", ") : "Choose one or more days."}</div>
      <input type="hidden" name="days" value="${sel.length ? sel.join(",") : ""}">
    </div>`;
  }

  function serviceCard(o) {
    return `<article class="card">
      <div class="card-icon ${o.warm ? "warm" : ""}">${icon(o.icon)}</div>
      <h3>${esc(o.title)}</h3>
      <p>${o.text}</p>
      <a class="card-link" href="#${o.href}">${esc(o.link)} ${icon("arrowRight")}</a>
    </article>`;
  }

  /* ---------------------------------------------------------------- Home */

  function home() {
    const services = [
      { icon: "calendar", title: "Event Services", text: "Book the hall for a wedding, meeting, or memorial — then add equipment or catering.", href: "/event-services", link: "Explore Event Services" },
      { icon: "book", title: "Classes", text: "Spanish, painting, and arts and crafts led by volunteer teachers.", href: "/classes", link: "Browse classes" },
      { icon: "bus", title: "Shuttle", text: "Scheduled trips and on-demand rides for appointments, shopping, and social outings.", href: "/shuttle", link: "Plan a ride" },
      { icon: "house", title: "Help at Home", text: "Free practical help for older neighbours and people with disabilities.", href: "/help-at-home", link: "Request help" },
      { icon: "heart", title: "Donations", text: "Support free services with a one-time gift, anonymously or as a known donor.", href: "/donations", link: "Make a donation" },
      { icon: "handHeart", title: "Volunteer", text: "Teach, drive, or help at home. Give a little time; make a big difference.", href: "/volunteer", link: "Get involved" }
    ];
    return U.shell(`
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">Best Community Service</div>
          <h1>Neighbours helping neighbours, every day.</h1>
          <p class="lede">One friendly place to book a space, join a class, catch a ride, ask for a hand at home, or support the work.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-scroll="services">Explore services ${icon("arrowRight")}</button>
            <a class="btn btn-secondary" href="#/volunteer">Volunteer with us</a>
          </div>
          <div class="pill-row mt-3">
            <span class="pill">${icon("shield")} Free Help at Home</span>
            <span class="pill">${icon("users")} Volunteer-led</span>
            <span class="pill">${icon("house")} Local</span>
          </div>
        </div>
        <div class="hero-art"><div class="scene">${icon("handHeart")}<p>A place to belong.</p></div></div>
      </section>

      <section id="services">
        <div class="section-head"><div><h2>What we offer</h2><p>Seven service areas, one community.</p></div></div>
        <div class="grid grid-3">${services.map(serviceCard).join("")}</div>
      </section>

      <section>
        <div class="section-head"><div><h2>Combine services</h2><p>Package a room, ride, and catering in one request.</p></div></div>
        <div class="grid grid-3">
          <article class="card card-warm"><div class="card-icon warm">${icon("sparkles")}</div><h3>Coordinated Events</h3><p>Event space plus guest pickup and drop-off.</p><a class="card-link" href="#/packages/coordinated">Request a plan ${icon("arrowRight")}</a></article>
          <article class="card card-warm"><div class="card-icon warm">${icon("book")}</div><h3>Class Visit</h3><p>A class session with shuttle travel for your group.</p><a class="card-link" href="#/packages/class-visit">Plan a class visit ${icon("arrowRight")}</a></article>
          <article class="card card-warm"><div class="card-icon warm">${icon("utensils")}</div><h3>Hosted Gathering</h3><p>Room, equipment, and catering for a celebration.</p><a class="card-link" href="#/packages/hosted">Plan a gathering ${icon("arrowRight")}</a></article>
        </div>
      </section>

      <section>
        <div class="section-head"><div><h2>How it works</h2><p>Simple, friendly, and local.</p></div></div>
        <div class="steps">
          <div class="step"><h3>Choose a service</h3><p>Browse Event Services, Classes, Shuttle, Help at Home, or Donations.</p></div>
          <div class="step"><h3>Share the details</h3><p>Complete a short request form. Required fields are marked.</p></div>
          <div class="step"><h3>We confirm</h3><p>A coordinator reviews the request and follows up with next steps.</p></div>
        </div>
      </section>

      <section class="mt-4">
        <div class="callout">
          <div class="card-icon">${icon("mail")}</div>
          <div><h3>Not sure where to start?</h3><p>Ask the team and a real person would get back to you. In this prototype the form is a demo only.</p><a class="card-link" href="#/ask">Ask the team ${icon("arrowRight")}</a></div>
        </div>
      </section>
    `, "/");
  }

  /* --------------------------------------------------------------- Auth */

  function signin() {
    return U.shell(`
      <div class="form-layout page-mid" style="margin:0 auto">
        <div>
          ${U.pageHead({ eyebrow: "Welcome back", title: "Sign in", intro: "Access your requests, volunteer schedule, and donations." })}
          <div class="form-card">
            <form data-form="signin">
              ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com", autocomplete: "email" })}
              ${U.passwordField({ name: "password", label: "Password", required: true, placeholder: "Enter your password" })}
              <div class="check" style="justify-content:space-between"><span><a href="#/ask">Forgot password?</a></span><span class="tiny">Demo only</span></div>
              <div class="form-actions"><button class="btn btn-primary btn-block" type="submit">Sign in</button></div>
              <p class="form-note">No real account is checked. Any values open the demo.</p>
            </form>
            <hr class="divider">
            <div class="banner banner-info">${icon("lock")}<div><strong>Staff &amp; admin demo access</strong><br>This prototype has no login system. Use a demo role to open the mock Admin/staff portal.</div></div>
            <div class="form-actions">
              <button class="btn btn-primary" type="button" data-demo-role="Administrator">Continue as administrator ${icon("arrowRight")}</button>
              <button class="btn btn-secondary" type="button" data-demo-role="Full-time employee">Continue as staff ${icon("arrowRight")}</button>
            </div>
            <p class="form-note">${icon("info")} The portal uses fake demo data in your browser. It is not connected to a database.</p>
          </div>
        </div>
        <aside>
          <div class="aside-card">
            <h3>New here?</h3>
            <p>Create a demo account to keep track of requests and volunteer shifts.</p>
            <a class="btn btn-secondary btn-block" href="#/signup">Create an account</a>
            <hr class="divider">
            <h3>Just browsing?</h3>
            <p>All public service pages are open without an account.</p>
            <a class="btn btn-quiet btn-block" href="#/">Browse services</a>
            <hr class="divider">
            <p class="small mb-0">Need help? <a href="#/ask">Contact the team</a>.</p>
          </div>
        </aside>
      </div>
    `, "/signin");
  }

  function signup() {
    return U.shell(`
      <div class="form-layout page-mid" style="margin:0 auto">
        <div>
          ${U.pageHead({ eyebrow: "Join us", title: "Create an account", intro: "Save your details, track requests, and manage volunteer shifts." })}
          <div class="form-card">
            <form data-form="signup">
              ${U.field({ name: "name", label: "Full name", required: true, placeholder: "Jamie Taylor", autocomplete: "name" })}
              ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com", autocomplete: "email" })}
              ${U.passwordField({ name: "password", label: "Password", required: true, placeholder: "At least 8 characters", hint: "Use at least 8 characters. Demo only — do not use a real password." })}
              ${U.checkField({ name: "privacy", label: "I understand this is a prototype and no real account is created.", required: true })}
              <div class="form-actions"><button class="btn btn-primary btn-block" type="submit">Create account</button></div>
              <p class="form-note">Already have an account? <a href="#/signin">Sign in</a>.</p>
            </form>
          </div>
        </div>
        <aside><div class="aside-card"><h3>What you can do</h3><ul class="aside-list"><li><span class="k">Requests</span><span class="v">Track</span></li><li><span class="k">Volunteering</span><span class="v">Schedule</span></li><li><span class="k">Donations</span><span class="v">Receipts</span></li></ul><p class="small mt-2 mb-0">Demo data only. No real personal information is stored.</p></div></aside>
      </div>
    `, "/signup");
  }

  /* ----------------------------------------------------------- Volunteer */

  function volunteer() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Give a little time", title: "Volunteer opportunities", intro: "Teach a class, drive a shuttle, or help a neighbour at home. Training and support are provided." })}
      <div class="grid grid-3 mt-3">
        <article class="card">
          <div class="card-icon">${icon("book")}</div><h3>Teach or assist a class</h3><p>Share Spanish, painting, or crafts with a small friendly group.</p><p class="small">Classes · 2–4 hours a month</p>
          <div class="form-actions"><a class="btn btn-primary btn-sm" href="#/classes/volunteer-registration">Apply to teach</a><a class="btn btn-quiet btn-sm" href="#/classes/volunteer-scheduling">Manage my schedule</a></div>
        </article>
        <article class="card">
          <div class="card-icon warm">${icon("bus")}</div><h3>Drive a shuttle</h3><p>Help neighbours get to appointments, shopping, and community events.</p><p class="small">Shuttle · flexible shifts</p>
          <div class="form-actions"><a class="btn btn-primary btn-sm" href="#/shuttle/driver-registration">Apply to drive</a><a class="btn btn-quiet btn-sm" href="#/shuttle/driver-availability">Set my availability</a></div>
        </article>
        <article class="card">
          <div class="card-icon">${icon("house")}</div><h3>Help at Home</h3><p>Offer practical help like light cleaning, laundry, or grocery pickup.</p><p class="small">Help at Home · flexible</p>
          <div class="form-actions"><a class="btn btn-primary btn-sm" href="#/help-at-home/volunteer-registration">Apply to help</a><a class="btn btn-quiet btn-sm" href="#/help-at-home/volunteer-availability">Update my calendar</a></div>
        </article>
      </div>
      <div class="callout mt-3"><div class="card-icon">${icon("shield")}</div><div><h3>Before you start</h3><p>Volunteer applications are reviewed by a coordinator. Some roles need a background check and a short orientation. In this prototype, review and approval are simulated.</p></div></div>
    `, "/volunteer");
  }

  /* --------------------------------------------------------------- Ask */

  function ask(params) {
    const sent = params && params.get("sent") === "1";
    return U.shell(`
      ${U.pageHead({ eyebrow: "Contact", title: "Ask the team", intro: "Questions about a service, a booking, or volunteering? Send a note and a coordinator would follow up.", back: "/", backLabel: "Home" })}
      <div class="form-layout page-mid mt-2" style="margin:0 auto">
        <div class="form-card">
          ${sent ? `<div class="banner banner-success">${icon("circleCheck")}<div><strong>Message received (demo).</strong><br>No email was sent. A coordinator would reply during office hours.</div></div>` : ""}
          <form data-form="ask">
            <div class="field-row">
              ${U.field({ name: "name", label: "Your name", required: true, placeholder: "Jamie Taylor" })}
              ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" })}
            </div>
            ${U.selectField({ name: "topic", label: "Topic", required: true, placeholder: "Choose a topic", options: ["Event Services", "Classes", "Shuttle", "Help at Home", "Donations", "Volunteering", "Something else"] })}
            ${U.field({ name: "reference", label: "Request or booking reference", placeholder: "Optional, e.g. BK-1042" })}
            ${U.textareaField({ name: "message", label: "Message", required: true, placeholder: "How can we help?" })}
            <div class="form-actions"><button class="btn btn-primary" type="submit">Send message ${icon("arrowRight")}</button></div>
            <p class="form-note">${icon("info")} Demo only. The message is not sent or stored.</p>
          </form>
        </div>
        <aside>
          <div class="aside-card"><h3>Office hours</h3><ul class="aside-list"><li><span class="k">Mon–Fri</span><span class="v">9:00–5:00</span></li><li><span class="k">Saturday</span><span class="v">10:00–2:00</span></li><li><span class="k">Sunday</span><span class="v">Closed</span></li></ul><hr class="divider"><h3>Reach us</h3><p class="small">${icon("mail")} hello@bestcommunity.example<br>${icon("phone")} (555) 010-2030<br>${icon("pin")} 12 Community Lane</p><p class="tiny mb-0">Fake contact details for the prototype.</p></div>
        </aside>
      </div>
    `, "/ask");
  }

  /* ------------------------------------------------------------ Packages */

  function packageForm(kind) {
    const config = {
      coordinated: {
        eyebrow: "Coordinated Events",
        title: "Plan your event and shuttle service",
        intro: "Request a room and coordinated guest pickup and drop-off. Event and shuttle arrangements are subject to confirmation.",
        back: "/",
        backLabel: "Combined options",
        formId: "package",
        type: "Coordinated Events",
        fields: `
          ${U.selectField({ name: "occasion", label: "Occasion type", required: true, placeholder: "Select an occasion", options: ["Wedding", "Community meeting", "Funeral or memorial", "Celebration", "Other"] })}
          <div class="field-row">
            ${U.field({ name: "guests", label: "Guest count", type: "number", required: true, placeholder: "Estimated number of guests" })}
            ${U.field({ name: "date", label: "Event date", type: "date", required: true })}
          </div>
          <div class="field-row">
            ${U.field({ name: "start", label: "Event start", type: "time", required: true })}
            ${U.field({ name: "end", label: "Event end", type: "time", required: true })}
          </div>
          <div class="field-row">
            ${U.field({ name: "pickup", label: "Guests needing pickup", type: "number", required: true, placeholder: "Number of guests" })}
            ${U.field({ name: "dropoff", label: "Guests needing drop-off", type: "number", required: true, placeholder: "Number of guests" })}
          </div>
          <div class="field-row">
            ${U.field({ name: "organizer", label: "Organizer name", required: true, placeholder: "Your full name" })}
            ${U.field({ name: "contact", label: "Phone or email", required: true, placeholder: "How we can reach you" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Accessibility or shuttle notes", placeholder: "Mobility aids, assistance needs, or special pickup / drop-off arrangements" })}
        `,
        aside: U.summaryCard("In your request", [["Room", "Event space"], ["Travel", "Guest shuttle"], ["Review", "Coordinator follow-up"]])
      },
      "class-visit": {
        eyebrow: "Class Visit",
        title: "Combine a class with shuttle travel",
        intro: "Choose a class, tell us who is coming, and request travel to and from the community building.",
        back: "/",
        backLabel: "Combined options",
        formId: "package",
        type: "Class Visit",
        fields: `
          ${U.selectField({ name: "class", label: "Class", required: true, placeholder: "Choose a class", options: D.classes.map(function (c) { return { value: c.id, label: c.title }; }) })}
          ${U.selectField({ name: "session", label: "Session", required: true, placeholder: "Choose a class first", options: [{ value: "nov-10", label: "Tue, Nov 10 · 6:00 PM" }, { value: "nov-14", label: "Sat, Nov 14 · 10:00 AM" }, { value: "nov-24", label: "Tue, Nov 24 · 5:30 PM" }], hint: "Session choices become available after a class is selected." })}
          <div class="field-row">
            ${U.field({ name: "pickup", label: "Pickup location", required: true, placeholder: "Street address or landmark" })}
            ${U.selectField({ name: "travel", label: "Travel type", required: true, options: ["Shuttle", "Van", "Accessible shuttle"], value: "Shuttle" })}
          </div>
          <div class="field-row">
            ${U.field({ name: "passengers", label: "Passengers", type: "number", required: true, placeholder: "Number of people" })}
            ${U.field({ name: "contact", label: "Contact", required: true, placeholder: "Phone or email" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Accessibility notes", placeholder: "Mobility aids or assistance needs" })}
        `,
        aside: U.summaryCard("In your request", [["Class", "One session"], ["Travel", "Pickup and return"], ["Review", "Coordinator follow-up"]])
      },
      hosted: {
        eyebrow: "Hosted Gathering",
        title: "Room, equipment, and catering in one request",
        intro: "Tell us about your gathering and we will coordinate the space, equipment, and meal service.",
        back: "/",
        backLabel: "Combined options",
        formId: "package",
        type: "Hosted Gathering",
        fields: `
          ${U.selectField({ name: "occasion", label: "Occasion type", required: true, placeholder: "Select an occasion", options: ["Wedding", "Community meeting", "Funeral or memorial", "Celebration", "Other"] })}
          <div class="field-row">
            ${U.field({ name: "guests", label: "Guest count", type: "number", required: true, placeholder: "Estimated number of guests" })}
            ${U.field({ name: "date", label: "Event date", type: "date", required: true })}
          </div>
          <div class="field-row">
            ${U.field({ name: "start", label: "Event start", type: "time", required: true })}
            ${U.field({ name: "end", label: "Event end", type: "time", required: true })}
          </div>
          ${U.textareaField({ name: "equipment", label: "Equipment needs", placeholder: "Tables, chairs, projector, accessibility equipment…" })}
          <div class="field-row">
            ${U.field({ name: "meal", label: "Meal preference", placeholder: "e.g. light lunch, coffee and cake" })}
            ${U.field({ name: "dietary", label: "Dietary needs", placeholder: "Allergies or dietary requirements" })}
          </div>
          <div class="field-row">
            ${U.field({ name: "organizer", label: "Organizer name", required: true, placeholder: "Your full name" })}
            ${U.field({ name: "contact", label: "Phone or email", required: true, placeholder: "How we can reach you" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Accessibility or setup notes", placeholder: "Anything else we should know" })}
        `,
        aside: U.summaryCard("In your request", [["Room", "Event space"], ["Extras", "Equipment + catering"], ["Review", "Quote and confirmation"]])
      }
    }[kind];

    if (!config) return notFound();

    return formShell({
      eyebrow: config.eyebrow,
      title: config.title,
      intro: config.intro,
      back: config.back,
      backLabel: config.backLabel,
      formId: config.formId,
      body: `${config.fields}<input type="hidden" name="packageType" value="${esc(config.type)}">`,
      submitLabel: "Submit request",
      aside: config.aside
    });
  }

  /* -------------------------------------------------------------- Classes */

  function classes() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Learn together", title: "Classes at the community building", intro: "Small, friendly classes led by volunteer teachers. Browse what is coming up, or volunteer to teach." })}
      <div class="grid grid-3 mt-3">
        <article class="card"><div class="card-icon">${icon("calendarCheck")}</div><h3>Find a class</h3><p>See the read-only calendar and choose a session that suits you.</p><a class="card-link" href="#/classes/calendar">Browse the calendar ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon warm">${icon("book")}</div><h3>Teach a class</h3><p>Share a skill. We help with the room, materials, and sign-ups.</p><a class="card-link" href="#/classes/volunteer-registration">Apply to teach ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon">${icon("users")}</div><h3>Manage my schedule</h3><p>Volunteer teachers can review and add upcoming sessions.</p><a class="card-link" href="#/classes/volunteer-scheduling">Open my schedule ${icon("arrowRight")}</a></article>
      </div>
      <div class="section-head"><div><h2>Coming up</h2><p>November 2026 · sample sessions</p></div><a class="btn btn-quiet btn-sm" href="#/classes/calendar">Full calendar</a></div>
      <div class="class-list">
        ${D.classes.slice(0, 4).map(function (c) {
          return `<div class="class-item"><div><h4>${esc(c.title)}</h4><div class="meta">${esc(c.dateLabel)} · ${esc(c.time)} · ${esc(c.location)}</div></div><div class="cta"><span class="chip chip-neutral">${money(c.cost)}</span> <a class="btn btn-secondary btn-sm" href="#/classes/${c.id}">Details</a></div></div>`;
        }).join("")}
      </div>
      <div class="callout mt-4"><div class="card-icon">${icon("info")}</div><div><h3>Free and fee-based</h3><p>Classes have a small fee to cover materials. Help at Home is always free. Fee-based services are shown clearly before you confirm.</p></div></div>
    `, "/classes");
  }

  function classesCalendar() {
    const cal = S.cal.classes;
    const markers = U.classMarkers(cal.year, cal.month);
    return U.shell(`
      ${U.pageHead({ eyebrow: "Classes", title: "Read-only class calendar", intro: "Browse November 2026. Choose a class to see details and sign up.", back: "/classes", backLabel: "Classes" })}
      <div class="form-layout mt-2">
        <div>
          <div class="filters mb-2" role="group" aria-label="Filter classes">
            <button class="filter active" type="button" data-filter="All">All</button>
            <button class="filter" type="button" data-filter="Spanish">Spanish</button>
            <button class="filter" type="button" data-filter="Painting">Painting</button>
            <button class="filter" type="button" data-filter="Arts">Arts &amp; crafts</button>
          </div>
          ${U.calendar({ year: cal.year, month: cal.month, key: "classes", markers: markers, legend: `<span><i class="legend-dot" style="background:var(--success)"></i> Spanish</span><span><i class="legend-dot" style="background:var(--pending)"></i> Painting</span><span><i class="legend-dot" style="background:var(--primary)"></i> Arts &amp; crafts</span>` })}
          <div class="section-head"><div><h2>Coming up</h2><p class="small" id="filter-count">${D.classes.length} sessions</p></div></div>
          <div class="class-list" id="class-list">
            ${D.classes.map(function (c) {
              return `<div class="class-item" data-category="${esc(c.category)}"><div><h4>${esc(c.title)}</h4><div class="meta">${esc(c.dateLabel)} · ${esc(c.time)} · ${esc(c.location)} · ${c.filled}/${c.spots} places</div></div><div class="cta"><span class="chip chip-neutral">${money(c.cost)}</span> <a class="btn btn-secondary btn-sm" href="#/classes/${c.id}">Details</a></div></div>`;
            }).join("")}
          </div>
        </div>
        <aside>
          <div class="aside-card"><h3>Good to know</h3><ul class="aside-list"><li><span class="k">Cost</span><span class="v">$8–$15</span></li><li><span class="k">Duration</span><span class="v">90 minutes</span></li><li><span class="k">Materials</span><span class="v">Included</span></li><li><span class="k">Accessibility</span><span class="v">Step-free</span></li></ul><hr class="divider"><p class="small">Places are limited. If a class is full, contact the team to join the waitlist.</p><a class="btn btn-secondary btn-block" href="#/ask">Ask about a class</a></div>
        </aside>
      </div>
    `, "/classes");
  }

  function classDetail(id) {
    const c = D.classes.find(function (x) { return x.id === id; });
    if (!c) return notFound();
    return U.shell(`
      ${U.pageHead({ eyebrow: c.category + " class", title: c.title, intro: c.blurb, back: "/classes/calendar", backLabel: "Class calendar" })}
      <div class="form-layout page-mid mt-2" style="margin:0 auto">
        <div>
          <div class="card"><h2>About this class</h2><p>${esc(c.about)}</p>
            <h3 class="mt-3">What to expect</h3><ul>${c.expect.map(function (x) { return `<li>${esc(x)}</li>`; }).join("")}</ul>
            <h3 class="mt-3">What to bring</h3><p>${esc(c.bring)}</p>
          </div>
          <div class="callout mt-2"><div class="card-icon">${icon("users")}</div><div><h3>Led by a volunteer</h3><p>Volunteer teachers make these classes possible. New volunteers are welcome.</p><a class="card-link" href="#/classes/volunteer-registration">Apply to teach ${icon("arrowRight")}</a></div></div>
        </div>
        <aside>
          <div class="aside-card"><h3>Session details</h3><ul class="aside-list"><li><span class="k">Date</span><span class="v">${esc(c.dateLabel)}</span></li><li><span class="k">Time</span><span class="v">${esc(c.time)}</span></li><li><span class="k">Location</span><span class="v">${esc(c.location)}</span></li><li><span class="k">Cost</span><span class="v">${money(c.cost)}</span></li><li><span class="k">Places left</span><span class="v">${Math.max(0, c.spots - c.filled)} of ${c.spots}</span></li></ul>
            <a class="btn btn-primary btn-block mt-2" href="#/classes/signup?class=${c.id}">Sign up ${icon("arrowRight")}</a>
            <p class="tiny center mt-1 mb-0">You will review the details before confirming.</p>
          </div>
        </aside>
      </div>
    `, "/classes");
  }

  function classesSignup(params) {
    const id = (params && params.get("class")) || "painting";
    const c = D.classes.find(function (x) { return x.id === id; }) || D.classes[1];
    return formShell({
      eyebrow: "Class sign-up",
      title: "Sign up for " + c.title,
      intro: "Enter the participant details. Required fields are marked with an asterisk.",
      back: "/classes/" + c.id,
      backLabel: "Back to class",
      formId: "class-signup",
      body: `
        <input type="hidden" name="classId" value="${esc(c.id)}">
        <div class="field-row">
          ${U.field({ name: "firstName", label: "First name", required: true, placeholder: "Jamie" })}
          ${U.field({ name: "lastName", label: "Last name", required: true, placeholder: "Taylor" })}
        </div>
        <div class="field-row">
          ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" })}
          ${U.field({ name: "phone", label: "Phone", type: "tel", placeholder: "(555) 010-2030" })}
        </div>
        ${U.textareaField({ name: "accessibility", label: "Accessibility needs", placeholder: "Mobility, hearing, sight, or other support needs" })}
        ${U.checkField({ name: "updates", label: "Email me updates about this class.", checked: true })}
        ${U.checkField({ name: "consent", label: "I understand this is a prototype and no real booking is created.", required: true })}
      `,
      submitLabel: "Confirm sign-up",
      note: false,
      aside: U.summaryCard("Your class", [["Class", c.title], ["Date", c.dateLabel], ["Time", c.time], ["Location", c.location]], { label: "Cost", value: money(c.cost) }) + '<p class="tiny mt-2">Demo only. No payment is taken and no confirmation email is sent.</p>'
    });
  }

  function classesConfirmation() {
    const s = S.session.classSignup || {};
    const c = D.classes.find(function (x) { return x.id === s.classId; }) || D.classes[1];
    const ref = c.id === "painting" ? "2048" : c.id === "spanish" ? "2044" : "2051";
    return U.shell(`
      ${U.pageHead({ back: "/classes", backLabel: "Back to Classes" })}
      ${U.confirmHero({ title: "You are signed up", text: "A confirmation would be sent to " + esc(s.email || "your email") + ". Bring your booking reference if you need to change anything." })}
      ${U.summaryCard("Sign-up summary", [
        ["Reference", "CL-" + ref],
        ["Class", c.title],
        ["Participant", esc((s.firstName || "Jamie") + " " + (s.lastName || "Taylor"))],
        ["Date", c.dateLabel],
        ["Time", c.time],
        ["Location", c.location]
      ], { label: "Paid (demo)", value: money(c.cost) })}
      <div class="banner banner-info mt-2">${icon("info")}<div><strong>Before the class</strong><br>Arrive 10 minutes early. Materials are provided. Contact the team if you need to cancel or change your place.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/classes/calendar">Browse more classes</a><a class="btn btn-quiet" href="#/classes">Classes home</a></div>
    `, "/classes");
  }

  function classesVolunteerRegistration() {
    return formShell({
      eyebrow: "Volunteer · Classes",
      title: "Volunteer to teach a class",
      intro: "Tell us what you would like to teach and how we can support you.",
      back: "/volunteer",
      backLabel: "Volunteer opportunities",
      formId: "classes-volunteer",
      body: `
        <div class="field-row">
          ${U.field({ name: "name", label: "Full name", required: true, placeholder: "Jamie Taylor" })}
          ${U.field({ name: "phone", label: "Phone", type: "tel", required: true, placeholder: "(555) 010-2030" })}
        </div>
        ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" })}
        ${U.selectField({ name: "subject", label: "What would you like to teach?", required: true, placeholder: "Choose a subject", options: ["Spanish", "Painting", "Arts and crafts", "Another skill"] })}
        ${U.textareaField({ name: "qualifications", label: "Experience or qualifications", required: true, placeholder: "Teaching, facilitation, or lived experience" })}
        ${U.textareaField({ name: "availability", label: "General availability", placeholder: "e.g. weekday evenings or Saturday mornings" })}
        ${U.checkField({ name: "consent", label: "I understand this is a demo application and no real review takes place.", required: true })}
      `,
      submitLabel: "Submit application",
      note: false,
      aside: U.summaryCard("What happens next", [["1", "Coordinator review"], ["2", "Short orientation"], ["3", "Add sessions"]]) + '<p class="tiny mt-2">Demo only. No application is stored or sent.</p>'
    });
  }

  function classesVolunteerReview() {
    const s = S.session.classVolunteer || {};
    return U.shell(`
      ${U.pageHead({ back: "/volunteer", backLabel: "Volunteer opportunities" })}
      ${U.confirmHero({ pending: true, title: "Application received", text: "Your teaching application is with a coordinator for review. This is a demo status; no real review is happening." })}
      ${U.summaryCard("Application summary", [["Reference", "VA-3310"], ["Applicant", esc(s.name || "Jamie Taylor")], ["Subject", esc(s.subject || "Spanish")], ["Status", "Under review"], ["Next step", "Short orientation"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/classes">Return to Classes</a><a class="btn btn-quiet" href="#/classes/volunteer-scheduling">Preview scheduling</a></div>
      <p class="tiny mt-2">In the full product, approval would unlock the volunteer schedule and send an email.</p>
    `, "/classes");
  }

  function classesScheduling() {
    const cal = S.cal.classes;
    return U.shell(`
      ${U.pageHead({ eyebrow: "Volunteer", title: "My class schedule", intro: "Review upcoming sessions and add a new one. Changes are saved in this browser only.", back: "/volunteer", backLabel: "Volunteer opportunities" })}
      <div class="banner banner-warn">${icon("lock")}<div><strong>Login notice after 5 seconds.</strong> The Figma prototype shows a login notice on a timer. This demo reproduces it without a real login. <button class="btn btn-quiet btn-sm" type="button" data-action="show-login-modal">Preview notice</button></div></div>
      <div class="form-layout mt-2" style="grid-template-columns:minmax(0,1fr) 380px">
        <div>
          ${U.calendar({ year: cal.year, month: cal.month, key: "classes", markers: U.classMarkers(cal.year, cal.month), legend: '<span><i class="legend-dot" style="background:var(--success)"></i> Published</span><span><i class="legend-dot" style="background:var(--pending)"></i> Draft</span>' })}
          <div class="card mt-2"><h3>Upcoming sessions</h3><div class="class-list">
            ${D.classes.slice(0, 3).map(function (c, i) {
              return `<div class="class-item"><div><h4>${esc(c.title)}</h4><div class="meta">${esc(c.dateLabel)} · ${esc(c.time)}</div></div><span class="chip ${i === 2 ? "chip-pending" : "chip-success"}">${i === 2 ? "Draft" : "Published"}</span></div>`;
            }).join("")}
          </div></div>
        </div>
        <aside>
          <div class="aside-card"><h3>New session</h3>
            <form data-form="class-session">
              ${U.field({ name: "title", label: "Session title", required: true, placeholder: "Everyday Spanish" })}
              <div class="field-row">
                ${U.field({ name: "date", label: "Date", type: "date", required: true, value: "2026-11-17" })}
                ${U.field({ name: "time", label: "Start time", type: "time", required: true, value: "18:00" })}
              </div>
              ${U.field({ name: "location", label: "Location", required: true, value: "Community Room A" })}
              ${U.textareaField({ name: "notes", label: "Notes", placeholder: "Materials, accessibility, or setup notes" })}
              <div class="form-actions"><button class="btn btn-primary btn-block" type="submit">Save session</button></div>
              <p class="form-note">Saves as a draft in this browser. No email is sent.</p>
            </form>
          </div>
        </aside>
      </div>
    `, "/classes");
  }

  function sessionConfirmation() {
    const s = S.session.classSession || {};
    return U.shell(`
      ${U.pageHead({ back: "/classes/volunteer-scheduling", backLabel: "Back to my schedule" })}
      ${U.confirmHero({ pending: true, title: "Session saved as a draft", text: "A coordinator would review the session before it appears on the public calendar." })}
      ${U.summaryCard("Session summary", [["Title", esc(s.title || "Everyday Spanish")], ["Date", U.formatDate(s.date || "2026-11-17")], ["Start time", esc(s.time || "18:00")], ["Location", esc(s.location || "Community Room A")], ["Status", "Draft"]])}
      <div class="banner banner-info mt-2">${icon("info")}<div><strong>Next steps</strong><br>1. Coordinator review · 2. Publish to the calendar · 3. Sign-ups open.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/classes/volunteer-scheduling">Back to schedule</a><a class="btn btn-quiet" href="#/classes">Classes home</a></div>
    `, "/classes");
  }

  /* ------------------------------------------------------- Event Services */

  function eventServices() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Event Services", title: "Bring people together", intro: "Book the community hall, add equipment, and coordinate catering. Room is our shorthand for Event Services." })}
      <div class="grid grid-3 mt-3">
        <article class="card"><div class="card-icon">${icon("calendar")}</div><h3>Event space</h3><p>The large hall for weddings, community meetings, and funerals. Capacity and fees are confirmed by a coordinator.</p><a class="card-link" href="#/event-services/space">Request the space ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon warm">${icon("chair")}</div><h3>Equipment rental</h3><p>Tables, chairs, projector, and accessibility equipment for your booking.</p><a class="card-link" href="#/event-services/equipment">Request equipment ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon">${icon("utensils")}</div><h3>Catering</h3><p>Simple menus and refreshments for meetings, celebrations, and memorials.</p><a class="card-link" href="#/event-services/catering">Request catering ${icon("arrowRight")}</a></article>
      </div>
      <div class="callout mt-4"><div class="card-icon">${icon("info")}</div><div><h3>Fee-based service</h3><p>Event Services are fee-based. A sample total is shown at review; the prototype does not charge a card. Submit each request separately if you need more than one service.</p><a class="card-link" href="#/event-services/review">View the sample review ${icon("arrowRight")}</a></div></div>
    `, "/event-services");
  }

  function roomRequest(kind) {
    const cfg = {
      space: {
        eyebrow: "Event Services · Events",
        title: "Request the event space",
        intro: "Tell us about your event. A coordinator will confirm availability and fees.",
        formId: "room-space",
        body: `
          ${U.selectField({ name: "eventType", label: "Event type", required: true, placeholder: "Select an event type", options: ["Wedding", "Community meeting", "Funeral or memorial", "Celebration", "Other"] })}
          <div class="field-row">
            ${U.field({ name: "guests", label: "Guest count", type: "number", required: true, placeholder: "Estimated guests" })}
            ${U.field({ name: "start", label: "Start time", type: "time", required: true })}
          </div>
          ${dateField("Event date", "request")}
          ${U.field({ name: "end", label: "End time", type: "time", required: true })}
          ${U.textareaField({ name: "needs", label: "Room or setup needs", placeholder: "Layout, accessibility, AV, or other requirements" })}
          <div class="field-row">
            ${U.field({ name: "name", label: "Contact name", required: true, placeholder: "Your full name" })}
            ${U.field({ name: "email", label: "Contact email", type: "email", required: true, placeholder: "you@example.com" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Accessibility notes", placeholder: "Anything else we should know" })}
        `
      },
      equipment: {
        eyebrow: "Event Services · Equipment",
        title: "Request equipment rental",
        intro: "Add tables, chairs, or other equipment to an event booking.",
        formId: "room-equipment",
        body: `
          <div class="field-row">
            ${U.field({ name: "tables", label: "Tables", type: "number", value: "4", placeholder: "0" })}
            ${U.field({ name: "chairs", label: "Chairs", type: "number", value: "40", placeholder: "0" })}
          </div>
          ${U.textareaField({ name: "other", label: "Other equipment", placeholder: "Projector, screen, accessible seating, kitchen items…" })}
          ${dateField("Rental date", "request")}
          <div class="field-row">
            ${U.field({ name: "from", label: "From", type: "time", required: true })}
            ${U.field({ name: "to", label: "To", type: "time", required: true })}
          </div>
          ${U.field({ name: "bookingRef", label: "Related booking reference", placeholder: "Optional, e.g. BK-1042" })}
          <div class="field-row">
            ${U.field({ name: "name", label: "Contact name", required: true, placeholder: "Your full name" })}
            ${U.field({ name: "email", label: "Contact email", type: "email", required: true, placeholder: "you@example.com" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Notes", placeholder: "Setup or delivery notes" })}
        `
      },
      catering: {
        eyebrow: "Event Services · Catering",
        title: "Request catering",
        intro: "Choose a simple menu or refreshments. Dietary needs can be added below.",
        formId: "room-catering",
        body: `
          ${U.selectField({ name: "eventType", label: "Event type", required: true, placeholder: "Select an event type", options: ["Wedding", "Community meeting", "Funeral or memorial", "Celebration", "Other"] })}
          <div class="field-row">
            ${U.field({ name: "guests", label: "Guest count", type: "number", required: true, placeholder: "Estimated guests" })}
            ${U.field({ name: "serving", label: "Serving time", type: "time", required: true })}
          </div>
          ${dateField("Event date", "request")}
          ${U.selectField({ name: "menu", label: "Menu or package", required: true, placeholder: "Choose a package", options: ["Coffee and cake", "Light lunch", "Hot buffet", "Afternoon tea", "Custom (describe below)"] })}
          ${U.textareaField({ name: "dietary", label: "Dietary needs", placeholder: "Allergies, vegetarian/vegan, or other requirements" })}
          <div class="field-row">
            ${U.field({ name: "name", label: "Contact name", required: true, placeholder: "Your full name" })}
            ${U.field({ name: "email", label: "Contact email", type: "email", required: true, placeholder: "you@example.com" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Notes", placeholder: "Service style, setup, or other requests" })}
        `
      }
    }[kind];
    if (!cfg) return notFound();
    return formShell({
      eyebrow: cfg.eyebrow,
      title: cfg.title,
      intro: cfg.intro,
      back: "/event-services",
      backLabel: "Event Services",
      formId: cfg.formId,
      body: `<input type="hidden" name="kind" value="${kind}">` + cfg.body,
      submitLabel: "Review request",
      aside: U.summaryCard("In your request", [["Service", kind === "space" ? "Event space" : kind === "equipment" ? "Equipment rental" : "Catering"], ["Payment", "Sample at review"], ["Confirmation", "Coordinator follow-up"]]) + '<p class="tiny mt-2">No availability check or payment is made in this prototype.</p>'
    });
  }

  function roomReview() {
    const reqs = S.session.roomRequests || {};
    const rows = [];
    let total = 0;
    let guests = 40;
    if (reqs.space) { rows.push(["Event space", "Requested"]); total += 320; guests = Number(reqs.space.guests) || guests; }
    if (reqs.equipment) { rows.push(["Equipment rental", "Requested"]); total += 180; }
    if (reqs.catering) { rows.push(["Catering", esc(reqs.catering.menu || "Selected menu")]); total += guests * 22; guests = Number(reqs.catering.guests) || guests; }
    if (!rows.length) { rows.push(["Requests", "Nothing selected yet"]); total = 0; }
    const date = (reqs.space && reqs.space.date) || (reqs.equipment && reqs.equipment.date) || (reqs.catering && reqs.catering.date) || "2026-11-18";
    return U.shell(`
      ${U.pageHead({ eyebrow: "Event Services", title: "Review and sample payment", intro: "Check the request summary, then complete the sample payment details. No card is charged.", back: "/event-services", backLabel: "Event Services" })}
      <div class="form-layout page-mid mt-2" style="margin:0 auto">
        <div>
          <div class="card"><h2>Request summary</h2>
            ${U.summaryCard("Selected services", rows, { label: "Sample total", value: money(total) })}
            <div class="banner banner-warn mt-2">${icon("info")}<div><strong>Sample fees only.</strong> The full product would calculate fees from capacity, inventory, and menu pricing. This prototype uses fixed demo amounts.</div></div>
            ${Object.keys(reqs).length ? `<div class="pill-row mt-2">${Object.keys(reqs).map(function (k) { return `<span class="pill">${esc(k)}</span>`; }).join("")}</div>` : '<p class="small mt-2">No requests added. <a href="#/event-services/space">Start with the event space</a> or <a href="#/event-services/catering">catering</a>.</p>'}
          </div>
          <div class="card mt-2"><h2>Sample payment</h2>
            <form data-form="room-payment">
              <input type="hidden" name="total" value="${total}">
              ${U.field({ name: "cardName", label: "Name on card", required: true, placeholder: "Jamie Taylor" })}
              ${U.field({ name: "cardNumber", label: "Card number", required: true, placeholder: "4242 4242 4242 4242", hint: "Demo only. Never enter a real card number." })}
              <div class="field-row">
                ${U.field({ name: "expiry", label: "Expiry", required: true, placeholder: "MM / YY" })}
                ${U.field({ name: "cvc", label: "CVC", required: true, placeholder: "123" })}
              </div>
              ${U.checkField({ name: "consent", label: "I understand this is a sample payment and no charge will be made.", required: true })}
              <div class="form-actions"><button class="btn btn-primary" type="submit">Confirm booking ${icon("arrowRight")}</button><a class="btn btn-quiet" href="#/event-services">Back</a></div>
            </form>
          </div>
        </div>
        <aside>
          ${U.summaryCard("Booking details", [["Date", U.formatDate(date)], ["Guest count", String(guests)], ["Payment", "Sample card"], ["Status", "Pending approval"]])}
          <p class="tiny mt-2">A booking reference is created on the next screen. No email is sent.</p>
        </aside>
      </div>
    `, "/event-services");
  }

  function roomConfirmation() {
    const s = S.session.roomBooking || {};
    return U.shell(`
      ${U.pageHead({ back: "/event-services", backLabel: "Event Services" })}
      ${U.confirmHero({ title: "Booking confirmed (demo)", text: "Your sample payment was accepted and the booking is pending coordinator approval. No card was charged." })}
      ${U.summaryCard("Booking summary", [["Reference", esc(s.reference || "BK-1049")], ["Event date", U.formatDate(s.date || "2026-11-18")], ["Guest count", esc(s.guests || "40")], ["Services", esc(s.services || "Event space")], ["Status", "Pending approval"]], { label: "Sample total paid", value: money(s.total || 320) })}
      <div class="banner banner-info mt-2">${icon("info")}<div><strong>What happens next</strong><br>1. Coordinator reviews availability · 2. You receive a confirmation · 3. Final details are agreed.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/event-services">Back to Event Services</a><a class="btn btn-quiet" href="#/admin/bookings">See it in the admin demo</a></div>
    `, "/event-services");
  }

  /* -------------------------------------------------------------- Shuttle */

  function badgeCard(o) {
    return `<article class="card"><div class="card-top"><div class="card-icon ${o.warm ? "warm" : ""}">${icon(o.icon)}</div><span class="chip chip-pending">${esc(o.badge)}</span></div><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p><a class="card-link" href="#${o.href}">${esc(o.link)} ${icon("arrowRight")}</a></article>`;
  }

  function shuttle() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Around the neighborhood", title: "A little help getting there.", intro: "Request a local ride, explore scheduled shuttle trips or volunteer your time as a driver. Start with the option that works for you." })}
      <div class="grid grid-4 mt-3">
        ${badgeCard({ icon: "car", badge: "On demand", title: "Request a ride", text: "Ask for a ride now or choose a date and time. Share where you need to go.", link: "Plan a ride", href: "/shuttle/ride" })}
        ${badgeCard({ icon: "calendar", warm: true, badge: "Scheduled trips", title: "Scheduled shuttle", text: "See planned trips on the shuttle calendar and check pickup and return details.", link: "View shuttle calendar", href: "/shuttle/trips" })}
        ${badgeCard({ icon: "users", badge: "Volunteer", title: "Volunteer to drive", text: "Register your interest, share your experience and set the times you can help.", link: "Become a driver", href: "/shuttle/driver-registration" })}
        ${badgeCard({ icon: "clock", warm: true, badge: "Registered volunteers", title: "Schedule your time", text: "Already registered? Choose the dates and times you\u2019re available to drive.", link: "Schedule my time", href: "/shuttle/driver-availability" })}
      </div>
      <div class="callout callout-action mt-4"><div><h3>Tell us what makes travel easier for you.</h3><p>Share mobility and accessibility needs in your request. The team will review availability, arrangements and any applicable cost before confirming a ride.</p></div><a class="btn btn-secondary" href="#/ask">Ask the team</a></div>
      <div class="section-head"><div><h2>This month's trips</h2><p>Sample schedule for November 2026 (prototype addition; not in the Figma hub).</p></div><a class="btn btn-quiet btn-sm" href="#/shuttle/trips">Full calendar</a></div>
      <div class="class-list">
        ${D.trips.slice(0, 3).map(function (t) {
          return `<div class="class-item"><div><h4>${esc(t.route)}</h4><div class="meta">${esc(t.dateLabel)} · ${esc(t.time)} · ${esc(t.detail)}</div></div><div class="cta"><span class="chip chip-neutral">${t.seats - t.booked} seats</span> <button class="btn btn-secondary btn-sm" type="button" data-action="book-trip" data-trip="${t.id}">Request seat</button></div></div>`;
        }).join("")}
      </div>
    `, "/shuttle");
  }

  function shuttleRide() {
    return formShell({
      title: "Where would you like to go?",
      intro: "Request a ride now or plan ahead. A ride is only confirmed after the team reviews availability.",
      back: "/shuttle",
      backLabel: "Back to Shuttle",
      formId: "shuttle-ride",
      body: `
        <h2 class="form-section">Pickup &amp; destination</h2>
        ${U.field({ name: "pickup", label: "Pickup address", required: true, placeholder: "14 Willow Lane" })}
        ${U.field({ name: "destination", label: "Destination", required: true, placeholder: "Community center · Main entrance" })}
        <div class="field"><div class="choice-grid">
          <label class="choice"><input type="radio" name="when" value="now"><strong>Ride now</strong></label>
          <label class="choice"><input type="radio" name="when" value="later" checked><strong>Choose date &amp; time</strong></label>
        </div><div class="hint">\u201cRide now\u201d sends a request for the next available ride. It does not guarantee immediate pickup.</div></div>
        ${dateField("Choose a date", "request")}
        <div class="field-row">
          ${U.field({ name: "time", label: "Pickup time", type: "time", required: true, value: "09:30" })}
          ${U.field({ name: "passengers", label: "Number of passengers", type: "number", required: true, value: "1" })}
        </div>
        ${U.textareaField({ name: "notes", label: "Mobility, accessibility or pickup notes (optional)", placeholder: "I use a walking frame. Please meet me at the front gate." })}
        <div class="field-row">
          ${U.field({ name: "name", label: "Your name", required: true, placeholder: "Jamie Taylor" })}
          ${U.field({ name: "phone", label: "Phone number", type: "tel", required: true, placeholder: "555-010-0168" })}
        </div>
      `,
      submitLabel: "Send ride request",
      note: false,
      aside: `<div class="aside-card"><h3>Your ride request</h3><span class="chip chip-pending">Choose date &amp; time</span><p class="small mt-2">Pick a date and time on the left. The team confirms the pickup window after review.</p><div class="banner banner-info mt-2">${icon("info")}<div><strong>Before a ride is confirmed</strong><br>The team will discuss driver availability, access needs and any applicable cost. No fare is charged here.</div></div></div>`
    });
  }

  function shuttleTrips() {
    const cal = S.cal.trips;
    return U.shell(`
      ${U.pageHead({ eyebrow: "Shuttle", title: "Scheduled trips", intro: "A read-only calendar of regular trips. Choose a trip to reserve a seat.", back: "/shuttle", backLabel: "Shuttle" })}
      ${U.calendar({ year: cal.year, month: cal.month, key: "trips", markers: U.tripMarkers(cal.year, cal.month), legend: '<span><i class="legend-dot" style="background:var(--success)"></i> Scheduled trip</span>' })}
      <div class="section-head"><div><h2>Available trips</h2><p>November 2026</p></div></div>
      <div class="class-list">
        ${D.trips.map(function (t) {
          return `<div class="class-item"><div><h4>${esc(t.route)}</h4><div class="meta">${esc(t.dateLabel)} · ${esc(t.time)} · ${esc(t.detail)}</div></div><div class="cta"><span class="chip chip-neutral">${t.seats - t.booked} of ${t.seats} seats</span> <button class="btn btn-secondary btn-sm" type="button" data-action="book-trip" data-trip="${t.id}">Request seat</button></div></div>`;
        }).join("")}
      </div>
      <div class="banner banner-info mt-3">${icon("info")}<div>Reserving a seat is a demo action. No seat is held and no email is sent.</div></div>
    `, "/shuttle");
  }

  function shuttleRideConfirmation(params) {
    let trip = null;
    if (params && params.get("trip")) trip = D.trips.find(function (t) { return t.id === params.get("trip"); });
    let ride = S.session.ride || {};
    if (trip && ride.route !== trip.route) ride = { route: trip.route, date: trip.date, time: trip.time, pickup: "Community centre", destination: trip.route, name: "Guest" };
    const route = ride.route || (ride.pickup ? ride.pickup + " → " + (ride.destination || "Destination") : "Community centre → Destination");
    return U.shell(`
      ${U.pageHead({ back: "/shuttle", backLabel: "Shuttle" })}
      ${U.confirmHero({ pending: true, title: "Ride request received", text: "Your request is awaiting driver assignment. No ride is confirmed and no email or SMS is sent." })}
      ${U.summaryCard("Ride summary", [["Reference", esc(ride.reference || "SR-2085 (sample)")], ["Route", esc(route)], ["Date", U.formatDate(ride.date || (trip ? trip.date : "2026-11-18"))], ["Pickup time", esc(ride.time || (trip ? trip.time : "10:00 AM"))], ["Passengers", esc(ride.passengers || "1")], ["Status", "Awaiting driver"]])}
      <div class="banner banner-info mt-2">${icon("info")}<div><strong>Next steps</strong><br>1. Coordinator checks driver availability · 2. You receive a pickup window · 3. Driver details are shared.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/shuttle">Back to Shuttle</a><a class="btn btn-quiet" href="#/admin/requests">See it in the admin demo</a></div>
    `, "/shuttle");
  }

  function shuttleDriverRegistration() {
    return formShell({
      eyebrow: "Shuttle · Volunteer",
      title: "Apply to drive",
      intro: "Tell us about your licence and experience. A coordinator would follow up about checks and orientation.",
      back: "/volunteer",
      backLabel: "Volunteer opportunities",
      formId: "driver-registration",
      body: `
        <div class="field-row">
          ${U.field({ name: "name", label: "Full name", required: true, placeholder: "Alex Morgan" })}
          ${U.field({ name: "phone", label: "Phone", type: "tel", required: true, placeholder: "(555) 010-2030" })}
        </div>
        ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" })}
        ${U.field({ name: "licence", label: "Driver licence number", required: true, placeholder: "Demo licence only" })}
        ${U.selectField({ name: "experience", label: "Driving experience", required: true, options: ["Less than 1 year", "1–3 years", "3–10 years", "10+ years"] })}
        ${U.checkField({ name: "accessible", label: "I can drive an accessible vehicle (or am willing to train)." })}
        ${U.checkField({ name: "consent", label: "I understand this is a demo application and no checks are performed.", required: true })}
      `,
      submitLabel: "Submit application",
      note: false,
      aside: U.summaryCard("What happens next", [["1", "Application review"], ["2", "Licence and reference checks"], ["3", "Orientation and availability"]]) + '<p class="tiny mt-2">Demo only. No document upload or check is performed.</p>'
    });
  }

  function shuttleDriverReview() {
    const s = S.session.driverApplication || {};
    return U.shell(`
      ${U.pageHead({ back: "/volunteer", backLabel: "Volunteer opportunities" })}
      ${U.confirmHero({ pending: true, title: "Driver application under review", text: "A coordinator would review your licence and references before approving you. This extra review step is proposed for the full product." })}
      ${U.summaryCard("Application summary", [["Reference", esc(s.volunteerId || "V-05 (sample)")], ["Applicant", esc(s.name || "Alex Morgan")], ["Experience", esc(s.experience || "3–10 years")], ["Status", "Under review"]])}
      <div class="form-actions"><button class="btn btn-primary" type="button" data-action="simulate-driver-approval">Simulate approval ${icon("arrowRight")}</button><a class="btn btn-quiet" href="#/shuttle">Back to Shuttle</a></div>
      <p class="tiny mt-2">The Figma file jumps straight from registration to approved. This prototype adds the missing under-review state. The application is also listed as Pending in <a href="#/admin/volunteers">Admin → Volunteers</a>.</p>
    `, "/shuttle");
  }

  function driverName() {
    return esc((S.session.driverApplication || {}).name || "Alex Morgan");
  }

  function shuttleDriverApproved() {
    return U.shell(`
      ${U.pageHead({ back: "/shuttle", backLabel: "Shuttle" })}
      ${U.confirmHero({ title: "You are approved to drive (demo)", text: "Welcome to the shuttle team. Set your availability so a coordinator can assign trips." })}
      ${U.summaryCard("Driver summary", [["Driver", driverName()], ["Status", "Approved"], ["Next step", "Set availability"], ["Orientation", "Complete"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/shuttle/driver-availability">Set my availability ${icon("arrowRight")}</a><a class="btn btn-quiet" href="#/shuttle">Back to Shuttle</a></div>
    `, "/shuttle");
  }

  function shuttleDriverAvailability() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Shuttle · Volunteer", title: "My driving availability", intro: "Select the days you can drive and the time window. Availability is a demo saved in this browser.", back: "/volunteer", backLabel: "Volunteer opportunities" })}
      <div class="banner banner-warn">${icon("lock")}<div><strong>Login notice after 5 seconds.</strong> The Figma prototype shows a login notice on a timer. No real login is required here. <button class="btn btn-quiet btn-sm" type="button" data-action="show-login-modal">Preview notice</button></div></div>
      <form data-form="driver-availability" class="form-layout mt-2">
        <div>${availabilityField("Days I can drive", "driverAvail")}
          <div class="field-row">
            ${U.selectField({ name: "from", label: "From", required: true, options: ["8:00 AM", "9:00 AM", "10:00 AM", "12:00 PM"], value: "9:00 AM" })}
            ${U.selectField({ name: "to", label: "To", required: true, options: ["12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"], value: "2:00 PM" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Notes", placeholder: "Vehicle type, accessibility, or restrictions" })}
          <div class="form-actions"><button class="btn btn-primary" type="submit">Save availability</button><a class="btn btn-quiet" href="#/shuttle">Cancel</a></div>
        </div>
        <aside>${U.summaryCard("My availability", [["Driver", driverName()], ["Status", "Approved"], ["Pattern", "Weekly"]])}<p class="tiny mt-2">Saving updates a local demo only. No coordinator is notified.</p></aside>
      </form>
    `, "/shuttle");
  }

  function shuttleAvailabilityReview() {
    const s = S.session.driverAvailability || {};
    return U.shell(`
      ${U.pageHead({ back: "/shuttle", backLabel: "Shuttle" })}
      ${U.confirmHero({ pending: true, title: "Availability submitted", text: "Your driving availability is pending coordinator review. No real review is happening in this prototype." })}
      ${U.summaryCard("Availability summary", [["Driver", driverName()], ["Days", esc(s.days || "12, 13, 19")], ["Time window", esc((s.from || "9:00 AM") + " – " + (s.to || "2:00 PM"))], ["Status", "Pending review"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/shuttle/driver-availability">Edit availability</a><a class="btn btn-quiet" href="#/shuttle">Back to Shuttle</a></div>
    `, "/shuttle");
  }

  /* ---------------------------------------------------------- Help at Home */

  function helpAtHome() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Help at Home", title: "A helping hand at home", intro: "Free practical support for older neighbours and people with disabilities. Home Care and Help at Home are the same service." })}
      <div class="grid grid-3 mt-3">
        <article class="card"><div class="card-icon">${icon("house")}</div><h3>Request help</h3><p>Light cleaning, laundry, grocery pickup, or a friendly visit.</p><a class="card-link" href="#/help-at-home/request">Request help ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon warm">${icon("handHeart")}</div><h3>Volunteer to help</h3><p>Offer a few hours a week to support a neighbour.</p><a class="card-link" href="#/help-at-home/volunteer-registration">Apply to help ${icon("arrowRight")}</a></article>
        <article class="card"><div class="card-icon">${icon("calendar")}</div><h3>Set availability</h3><p>Existing volunteers can update the days they can help.</p><a class="card-link" href="#/help-at-home/volunteer-availability">Update my calendar ${icon("arrowRight")}</a></article>
      </div>
      <div class="callout mt-4"><div class="card-icon">${icon("heart")}</div><div><h3>Always free</h3><p>Help at Home is free. Donations and event fees support the service. In this prototype, requests are demonstrations and no visit is scheduled.</p><a class="card-link" href="#/donations">Support the service ${icon("arrowRight")}</a></div></div>
    `, "/help-at-home");
  }

  function hahRequest() {
    return formShell({
      eyebrow: "Help at Home",
      title: "Request help at home",
      intro: "Tell us what would help and when. A coordinator would call to confirm the details.",
      back: "/help-at-home",
      backLabel: "Help at Home",
      formId: "hah-request",
      body: `
        ${U.selectField({ name: "helpType", label: "Type of help", required: true, placeholder: "Choose a type of help", options: ["Light cleaning", "Laundry", "Grocery pickup", "Friendly visit", "Other practical help"] })}
        ${U.textareaField({ name: "description", label: "What would help?", required: true, placeholder: "Describe the support you need" })}
        ${dateField("Preferred date", "request")}
        <div class="field-row">
          ${U.field({ name: "time", label: "Preferred time", type: "time", required: true })}
          ${U.field({ name: "hours", label: "Hours needed", type: "number", required: true, value: "2" })}
        </div>
        ${U.field({ name: "address", label: "Home address", required: true, placeholder: "Street address" })}
        <div class="field-row">
          ${U.field({ name: "name", label: "Contact name", required: true, placeholder: "Your full name" })}
          ${U.field({ name: "phone", label: "Phone", type: "tel", required: true, placeholder: "(555) 010-2030" })}
        </div>
        ${U.textareaField({ name: "access", label: "Access notes", placeholder: "Parking, entry, pets, or support needs" })}
        ${U.checkField({ name: "consent", label: "I understand this is a demo request and no visit will be scheduled.", required: true })}
      `,
      submitLabel: "Review request",
      note: false,
      aside: U.summaryCard("Help at Home", [["Cost", "Free"], ["Visit", "2 hours (sample)"], ["Review", "Coordinator call"]]) + '<p class="tiny mt-2">No personal data leaves this browser.</p>'
    });
  }

  function hahReview() {
    const s = S.session.hahRequest || {};
    return U.shell(`
      ${U.pageHead({ eyebrow: "Help at Home", title: "Review your request", intro: "Check the details before sending. A coordinator would call to confirm.", back: "/help-at-home/request", backLabel: "Edit request" })}
      <div class="form-layout page-mid mt-2" style="margin:0 auto">
        <div>
          ${U.summaryCard("Request summary", [["Person", esc(s.name || "R. Chen")], ["Support", esc(s.helpType || "Light cleaning")], ["Visit date", U.formatDate(s.date || "2026-11-13")], ["Time", esc(s.time || "10:00")], ["Address", esc(s.address || "14 Cedar Street")], ["Contact", esc(s.phone || "(555) 010-2030")], ["Notes", esc(s.access || "No access notes")], ["Cost", "Free"]])}
          <form data-form="hah-review" class="mt-2">
            ${U.checkField({ name: "consent", label: "I confirm these details are correct and understand this is a demo.", required: true })}
            <div class="form-actions"><button class="btn btn-primary" type="submit">Send request ${icon("arrowRight")}</button><a class="btn btn-quiet" href="#/help-at-home/request">Edit request</a></div>
          </form>
        </div>
        <aside>${U.summaryCard("What happens next", [["1", "Coordinator call"], ["2", "Volunteer match"], ["3", "Visit confirmed"]])}<p class="tiny mt-2">No call, email, or visit is scheduled in this prototype.</p></aside>
      </div>
    `, "/help-at-home");
  }

  function hahConfirmation() {
    const s = S.session.hahRequest || {};
    return U.shell(`
      ${U.pageHead({ back: "/help-at-home", backLabel: "Help at Home" })}
      ${U.confirmHero({ title: "Request received", text: "A coordinator would call to confirm the details. Help at Home is free; no payment is needed." })}
      ${U.summaryCard("Request summary", [["Reference", "HH-5521"], ["Support", esc(s.helpType || "Light cleaning")], ["Date", U.formatDate(s.date || "2026-11-13")], ["Person", esc(s.name || "R. Chen")], ["Contact", esc(s.phone || "(555) 010-2030")], ["Cost", "Free"]])}
      <div class="banner banner-info mt-2">${icon("info")}<div><strong>Next steps</strong><br>1. Coordinator call · 2. Volunteer match · 3. Visit confirmation.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/help-at-home">Back to Help at Home</a><a class="btn btn-quiet" href="#/donations">Support the service</a></div>
    `, "/help-at-home");
  }

  function hahVolunteerRegistration() {
    return formShell({
      eyebrow: "Help at Home · Volunteer",
      title: "Volunteer to help at home",
      intro: "Tell us how you would like to help. A coordinator would follow up about orientation and checks.",
      back: "/volunteer",
      backLabel: "Volunteer opportunities",
      formId: "hah-volunteer",
      body: `
        <div class="field-row">
          ${U.field({ name: "name", label: "Full name", required: true, placeholder: "Sam Rivera" })}
          ${U.field({ name: "phone", label: "Phone", type: "tel", required: true, placeholder: "(555) 010-2030" })}
        </div>
        ${U.field({ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" })}
        ${U.selectField({ name: "support", label: "What support can you offer?", required: true, options: ["Light cleaning", "Laundry", "Grocery pickup", "Friendly visits", "Several of these"] })}
        ${U.textareaField({ name: "experience", label: "Relevant experience", placeholder: "Paid or volunteer experience, or lived experience" })}
        ${U.checkField({ name: "consent", label: "I understand this is a demo application and no checks are performed.", required: true })}
      `,
      submitLabel: "Continue to availability",
      note: false,
      aside: U.summaryCard("What happens next", [["1", "Application details"], ["2", "Set availability"], ["3", "Coordinator review"]]) + '<p class="tiny mt-2">Demo only. No application is stored or sent.</p>'
    });
  }

  function hahVolunteerAvailability() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Help at Home · Volunteer", title: "When can you help?", intro: "Choose the days and times you are available. You can change this later.", back: "/volunteer", backLabel: "Volunteer opportunities" })}
      <div class="banner banner-warn">${icon("lock")}<div><strong>Login notice after 5 seconds.</strong> The Figma prototype shows a login notice on a timer. No real login is required here. <button class="btn btn-quiet btn-sm" type="button" data-action="show-login-modal">Preview notice</button></div></div>
      <form data-form="hah-availability" class="form-layout mt-2">
        <div>${availabilityField("Days I can help", "hahAvail")}
          <div class="field-row">
            ${U.selectField({ name: "from", label: "From", required: true, options: ["9:00 AM", "10:00 AM", "12:00 PM", "2:00 PM"], value: "10:00 AM" })}
            ${U.selectField({ name: "to", label: "To", required: true, options: ["12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"], value: "2:00 PM" })}
          </div>
          ${U.textareaField({ name: "notes", label: "Notes", placeholder: "Travel, accessibility, or preferences" })}
          <div class="form-actions"><button class="btn btn-primary" type="submit">Save availability</button><a class="btn btn-quiet" href="#/help-at-home">Cancel</a></div>
        </div>
        <aside>${U.summaryCard("My availability", [["Volunteer", "Sam Rivera"], ["Service", "Help at Home"], ["Pattern", "Weekly"]])}<p class="tiny mt-2">Saving updates a local demo only. No coordinator is notified.</p></aside>
      </form>
    `, "/help-at-home");
  }

  function hahVolunteerSubmitted() {
    const s = S.session.hahAvailability || {};
    return U.shell(`
      ${U.pageHead({ back: "/volunteer", backLabel: "Volunteer opportunities" })}
      ${U.confirmHero({ pending: true, title: "Availability saved", text: "Your volunteer sign-up and availability are with a coordinator for review. No real review is happening in this prototype." })}
      ${U.summaryCard("Sign-up summary", [["Reference", "HV-4402"], ["Volunteer", "Sam Rivera"], ["Days", esc(s.days || "12, 14, 19")], ["Time window", esc((s.from || "10:00 AM") + " – " + (s.to || "2:00 PM"))], ["Status", "Pending review"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/help-at-home/volunteer-review">View application status</a><a class="btn btn-quiet" href="#/help-at-home/volunteer-availability">Edit availability</a></div>
    `, "/help-at-home");
  }

  function hahVolunteerReview() {
    return U.shell(`
      ${U.pageHead({ back: "/help-at-home", backLabel: "Help at Home" })}
      ${U.confirmHero({ pending: true, title: "Application under review", text: "A coordinator would review your application and availability, then arrange orientation." })}
      ${U.summaryCard("Application summary", [["Reference", "HV-4402"], ["Applicant", "Sam Rivera"], ["Service", "Help at Home"], ["Status", "Under review"], ["Next step", "Orientation"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/help-at-home">Return to Help at Home</a><a class="btn btn-quiet" href="#/volunteer">Volunteer opportunities</a></div>
    `, "/help-at-home");
  }

  /* ------------------------------------------------------------ Donations */

  function donations() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "Support your community", title: "A thoughtful gift. A local connection.", intro: "Support the work of Best Community Service. Choose to give anonymously or as a registered donor, with a receipt for your records." })}
      <div class="grid grid-2 mt-3">
        ${badgeCard({ icon: "heart", warm: true, badge: "No identity required", title: "Give anonymously", text: "Make a donation without supplying your name or email. You\u2019ll see a payment confirmation, not a named donor receipt.", link: "Continue anonymously", href: "/donations/anonymous" })}
        ${badgeCard({ icon: "receipt", badge: "Receipt included", title: "Give as a registered donor", text: "Sign in or share your donor details. Keep a record of your donation and receive a named receipt.", link: "Continue as a donor", href: "/donations/registered" })}
      </div>
      <div class="callout callout-action mt-4"><div><h3>Know what you\u2019re giving to.</h3><p>Best Community Service supports local spaces, learning, transport and everyday help. Some services have small cost-covering fees; others are free. No donation is required to receive free Help at Home support.</p></div><a class="btn btn-secondary" href="#/ask">Ask the team</a></div>
      <div class="banner banner-info mt-3">${icon("lock")}<div><strong>Demo payments only.</strong> No card is processed. Do not enter real card details.</div></div>
    `, "/donations");
  }

  function donorToggle(anonymous) {
    return `<div class="choice-grid mb-2">
      ${anonymous
        ? `<label class="choice"><input type="radio" name="donorType" value="anonymous" checked><strong>Anonymous</strong></label><a class="choice" href="#/donations/registered"><strong>Registered donor</strong></a>`
        : `<a class="choice" href="#/donations/anonymous"><strong>Anonymous</strong></a><label class="choice"><input type="radio" name="donorType" value="registered" checked><strong>Registered donor</strong></label>`}
    </div>`;
  }

  function amountFields() {
    return `<div class="field"><span class="label">Gift amount <span class="req" aria-hidden="true">*</span></span>
      <div class="choice-grid choice-grid-4">
        <label class="choice"><input type="radio" name="amount" value="10"><strong>$10</strong></label>
        <label class="choice"><input type="radio" name="amount" value="25" checked><strong>$25</strong></label>
        <label class="choice"><input type="radio" name="amount" value="50"><strong>$50</strong></label>
        <label class="choice"><input type="radio" name="amount" value="other"><strong>Other amount</strong></label>
      </div>
      ${U.field({ name: "otherAmount", label: "Other amount", type: "number", placeholder: "Enter amount", hint: "Only used if you choose Other amount. One-time gift · US dollars shown for illustration." })}
    </div>`;
  }

  function cardFields(withName) {
    return `<h2 class="form-section">Pay by card</h2>
      <p class="tiny">Prototype only \u2014 do not enter real card information.</p>
      ${withName ? U.field({ name: "cardName", label: "Name on card", required: true, placeholder: "Jamie Taylor" }) : ""}
      ${U.field({ name: "cardNumber", label: "Card number", required: true, placeholder: "4242 4242 4242 4242" })}
      <div class="field-row">
        ${U.field({ name: "expiry", label: "Expiry date", required: true, placeholder: "MM / YY" })}
        ${U.field({ name: "cvc", label: "Security code", required: true, placeholder: "123" })}
      </div>`;
  }

  function donationAside(title, badge, text, note) {
    return `<div class="aside-card"><h3>${title}</h3><span class="chip chip-pending">${badge}</span>
      <div class="summary-row mt-2"><span class="k">One-time donation</span><span class="v" data-donate-amount>$25.00</span></div>
      <div class="summary-row summary-total"><span class="k">Total</span><span class="v" data-donate-amount>$25.00</span></div>
      <p class="small mt-2">${text}</p><p class="tiny">${note}</p></div>`;
  }

  function donateAnonymous() {
    return formShell({
      title: "Give anonymously",
      intro: "Choose your amount and payment method. No name, email or donor account is required.",
      back: "/donations",
      backLabel: "Back to Donations",
      formId: "donate-anonymous",
      body: `<h2 class="form-section">Your gift</h2>${donorToggle(true)}${amountFields()}${cardFields(false)}
        <div class="banner banner-info mt-2">${icon("info")}<div><strong>Prefer a named receipt?</strong><br>Choose Registered donor to provide your donor details before giving.</div></div>`,
      submitLabel: '<span data-donate-label>Donate $25</span>',
      note: false,
      aside: donationAside("Your donation", "Anonymous donor", "You\u2019ll see a payment confirmation after giving. No named donor receipt or email receipt is created for this anonymous path.", "Anonymous means no donor identity is requested here. Only the amount and last four card digits are kept, in this browser.")
    });
  }

  function donateRegistered() {
    return formShell({
      title: "Give as a registered donor",
      intro: "Your details connect this donation to your donor record and receipt. Already registered? Sign in above.",
      back: "/donations",
      backLabel: "Back to Donations",
      formId: "donate-registered",
      body: `<h2 class="form-section">Donor details</h2>${donorToggle(false)}
        <div class="field-row">
          ${U.field({ name: "name", label: "Full name", required: true, placeholder: "Jamie Taylor" })}
          ${U.field({ name: "email", label: "Receipt email", type: "email", required: true, placeholder: "jamie.taylor@example.org" })}
        </div>
        ${U.field({ name: "address", label: "Postal address (optional)", placeholder: "14 Willow Lane" })}
        ${U.checkField({ name: "useDetails", label: "Use these details for my donor record and donation receipt.", checked: true, required: true })}
        ${amountFields()}${cardFields(true)}`,
      submitLabel: '<span data-donate-label>Donate $25</span>',
      note: false,
      aside: donationAside("Your donation &amp; receipt", "Registered donor", "Your confirmation includes a named receipt for your records.", "Receipt wording is illustrative. No tax treatment is stated in this prototype.")
    });
  }

  function donationAmountFromSession(s) {
    return Number(s.amount) || 25;
  }

  function donateAnonymousConfirmation() {
    const s = S.session.anonymousDonation || {};
    const amount = donationAmountFromSession(s);
    return U.shell(`
      ${U.pageHead({ back: "/donations", backLabel: "Donations" })}
      ${U.confirmHero({ title: "Thank you for your gift", text: "Your anonymous donation is confirmed in this demo. No card was charged." })}
      ${U.summaryCard("Donation summary", [["Reference", esc(s.reference || "D-9007 (sample)")], ["Amount", money(amount)], ["Card", "•••• " + esc(s.last4 || "4242")], ["Date", U.formatDate(s.date || "2026-12-03")], ["Receipt", "None (anonymous)"]])}
      <div class="banner banner-info mt-2">${icon("lock")}<div>Anonymous gifts do not collect a name or email, so no receipt is issued. This is a demo confirmation only.</div></div>
      <div class="form-actions"><a class="btn btn-primary" href="#/donations">Back to Donations</a><a class="btn btn-quiet" href="#/">Home</a></div>
    `, "/donations");
  }

  function donateReceipt() {
    const s = S.session.registeredDonation || {};
    const amount = donationAmountFromSession(s);
    return U.shell(`
      ${U.pageHead({ back: "/donations", backLabel: "Donations" })}
      ${U.confirmHero({ title: "Thank you for your gift", text: "Your sample receipt is ready. No card was charged and no email was sent." })}
      <div class="form-layout page-mid" style="margin:0 auto">
        <div>
          <div class="card" id="receipt">
            <div class="eyebrow">Best Community Service</div>
            <h2>Donation receipt</h2>
            <p class="small">Sample receipt · not a tax document</p>
            <hr class="divider">
            ${U.summaryCard("Receipt details", [["Receipt number", esc(s.receiptNumber || "RC-2026-0042")], ["Donor", esc(s.name || "Jamie Taylor")], ["Email", esc(s.email || "you@example.com")], ["Date", U.formatDate(s.date || "2026-12-03")], ["Payment", "Card •••• " + esc(s.last4 || "4242")]], { label: "Amount", value: money(amount) })}
            <p class="tiny mt-2">Thank you for supporting free Help at Home visits and affordable classes. This receipt is generated by a prototype and has no legal or tax value.</p>
          </div>
        </div>
        <aside>
          <div class="aside-card"><h3>Keep a copy</h3><p class="small">Download a plain-text copy of this sample receipt.</p><button class="btn btn-primary btn-block" type="button" data-action="download-receipt">${icon("download")} Download receipt</button><p class="tiny mt-2">No email is sent in this prototype.</p><a class="btn btn-quiet btn-block" href="#/donations">Back to Donations</a></div>
        </aside>
      </div>
    `, "/donations");
  }

  /* ------------------------------------------------- Package confirmation */

  function requestReceived(params) {
    const type = (params && params.get("type")) || "Request";
    return U.shell(`
      ${U.pageHead({ back: "/", backLabel: "Home" })}
      ${U.confirmHero({ title: "Request received", text: "A coordinator would review your " + esc(type.toLowerCase()) + " request and follow up with next steps. No request was sent in this prototype." })}
      ${U.summaryCard("Request summary", [["Type", esc(type)], ["Reference", "RQ-2481"], ["Status", "Received"], ["Next step", "Coordinator follow-up"]])}
      <div class="form-actions"><a class="btn btn-primary" href="#/">Back to Home</a><a class="btn btn-quiet" href="#/volunteer">Get involved</a></div>
    `, "/");
  }

  /* ---------------------------------------------------------------- Admin */

  function adminHeader(title, intro) {
    return `<div class="admin-top"><div><div class="eyebrow">Admin / staff demo</div><h1>${esc(title)}</h1><p>${esc(intro)}</p></div><span class="admin-badge">${icon("shield")} ${esc(S.role)}</span></div>`;
  }

  function adminStats() {
    const a = S.admin;
    return {
      pendingBookings: a.bookings.filter(function (b) { return b.status === "Pending"; }).length,
      newRequests: a.requests.filter(function (r) { return r.status === "New"; }).length,
      activeVolunteers: a.volunteers.filter(function (v) { return v.status === "Active"; }).length,
      pendingVolunteers: a.volunteers.filter(function (v) { return v.status === "Pending"; }).length,
      donationTotal: a.donations.reduce(function (sum, d) { return sum + Number(d.amount || 0); }, 0),
      volunteerHours: a.volunteers.reduce(function (sum, v) { return sum + Number(v.hours || 0); }, 0),
      bookingTotal: a.bookings.filter(function (b) { return b.status !== "Declined"; }).reduce(function (sum, b) { return sum + Number(b.total || 0); }, 0)
    };
  }

  function actionButtons(collection, id, status) {
    return `<div class="table-actions">
      <button class="btn btn-primary btn-sm" type="button" data-action="set-status" data-collection="${collection}" data-id="${esc(id)}" data-status="${status}">${status}</button>
      <button class="btn btn-quiet btn-sm" type="button" data-action="set-status" data-collection="${collection}" data-id="${esc(id)}" data-status="Declined">Decline</button>
    </div>`;
  }

  function adminOverview() {
    const st = adminStats();
    const pending = S.admin.bookings.filter(function (b) { return b.status === "Pending"; }).slice(0, 3);
    return U.adminShell(`
      ${adminHeader("Overview", "A mock operations dashboard. All numbers come from fake data in this browser.")}
      <div class="stat-grid">
        <div class="stat"><div class="label">Pending bookings</div><div class="num">${st.pendingBookings}</div><div class="sub">Room and packages</div></div>
        <div class="stat"><div class="label">New requests</div><div class="num">${st.newRequests}</div><div class="sub">Shuttle and Help at Home</div></div>
        <div class="stat"><div class="label">Active volunteers</div><div class="num">${st.activeVolunteers}</div><div class="sub">${st.pendingVolunteers} pending</div></div>
        <div class="stat"><div class="label">Donations</div><div class="num">${money(st.donationTotal).replace(".00", "")}</div><div class="sub">Sample ledger</div></div>
      </div>
      <div class="admin-split">
        <div class="admin-panel"><h2>Recent activity</h2><ul class="activity">
          ${S.admin.activity.map(function (a) { return `<li><span>${icon("info")}</span><span>${esc(a.text)}<span class="when">${esc(a.when)}</span></span></li>`; }).join("")}
        </ul></div>
        <div class="admin-panel"><h2>Pending approvals</h2>
          ${pending.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Booking</th><th>Status</th><th></th></tr></thead><tbody>${pending.map(function (b) { return `<tr><td><strong>${esc(b.name)}</strong><br><span class="tiny">${esc(b.id)} · ${esc(b.date)}</span></td><td>${U.statusChip(b.status)}</td><td>${actionButtons("bookings", b.id, "Approved")}</td></tr>`; }).join("")}</tbody></table></div>` : U.emptyState("No pending bookings.")}
          <a class="card-link" href="#/admin/bookings">Open bookings ${icon("arrowRight")}</a>
        </div>
      </div>
      <div class="admin-panel"><h2>Quick links</h2><div class="pill-row">
        <a class="pill" href="#/admin/bookings">Bookings</a><a class="pill" href="#/admin/requests">Service requests</a><a class="pill" href="#/admin/volunteers">Volunteers</a><a class="pill" href="#/admin/staff">Staff</a><a class="pill" href="#/admin/donations">Donations</a><a class="pill" href="#/admin/reports">Reports</a>
      </div></div>
    `, "/admin");
  }

  function adminBookings() {
    return U.adminShell(`
      ${adminHeader("Bookings", "Event Services bookings and combined packages. Approve or decline a demo request.")}
      <div class="admin-panel"><div class="table-wrap"><table class="data"><thead><tr><th>Reference</th><th>Event</th><th>Service</th><th>Date</th><th>Guests</th><th>Sample fee</th><th>Status</th><th>Action</th></tr></thead><tbody>
        ${S.admin.bookings.map(function (b) {
          return `<tr><td>${esc(b.id)}</td><td><strong>${esc(b.name)}</strong></td><td>${esc(b.service)}</td><td>${esc(b.date)}</td><td>${esc(b.guests)}</td><td>${money(b.total)}</td><td>${U.statusChip(b.status)}</td><td>${b.status === "Pending" ? actionButtons("bookings", b.id, "Approved") : '<span class="tiny">No action</span>'}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="banner banner-info">${icon("info")}<div>Status changes are stored in this browser only. No email is sent and no real booking system is updated.</div></div>
    `, "/admin/bookings");
  }

  function adminRequests() {
    return U.adminShell(`
      ${adminHeader("Service requests", "Shuttle rides and Help at Home requests. Move a demo request through its status.")}
      <div class="admin-panel"><div class="table-wrap"><table class="data"><thead><tr><th>Reference</th><th>Type</th><th>Person</th><th>Detail</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
        ${S.admin.requests.map(function (r) {
          return `<tr><td>${esc(r.id)}</td><td>${esc(r.type)}</td><td>${esc(r.name)}</td><td>${esc(r.detail)}</td><td>${esc(r.date)}</td><td>${U.statusChip(r.status)}</td><td>${actionButtons("requests", r.id, r.status === "New" ? "In progress" : "Complete")}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="banner banner-info">${icon("info")}<div>This queue is a UI mock. No driver, volunteer, or coordinator is dispatched.</div></div>
    `, "/admin/requests");
  }

  function adminVolunteers() {
    return U.adminShell(`
      ${adminHeader("Volunteers", "Volunteer roster across classes, shuttle, and Help at Home. Approve pending applications in the demo.")}
      <div class="admin-panel"><div class="table-wrap"><table class="data"><thead><tr><th>ID</th><th>Name</th><th>Track</th><th>Role</th><th>Hours</th><th>Status</th><th>Action</th></tr></thead><tbody>
        ${S.admin.volunteers.map(function (v) {
          return `<tr><td>${esc(v.id)}</td><td><strong>${esc(v.name)}</strong></td><td>${esc(v.track)}</td><td>${esc(v.role)}</td><td>${esc(v.hours)}</td><td>${U.statusChip(v.status)}</td><td>${v.status === "Pending" ? actionButtons("volunteers", v.id, "Active") : '<span class="tiny">Active</span>'}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="banner banner-info">${icon("info")}<div>Approvals update local demo data only. No background check or notification occurs.</div></div>
    `, "/admin/volunteers");
  }

  function adminStaff() {
    return U.adminShell(`
      ${adminHeader("Staff", "Paid employees and the weekly schedule. Full-time and part-time roles are shown together in this demo.")}
      <div class="admin-panel"><h2>Employee roster</h2><div class="table-wrap"><table class="data"><thead><tr><th>ID</th><th>Name</th><th>Type</th><th>Team</th><th>Shift</th><th>Status</th></tr></thead><tbody>
        ${S.admin.staff.map(function (e) {
          return `<tr><td>${esc(e.id)}</td><td><strong>${esc(e.name)}</strong></td><td>${esc(e.role)}</td><td>${esc(e.team)}</td><td>${esc(e.shift)}</td><td>${U.statusChip(e.status)}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="admin-panel"><h2>Weekly schedule</h2><div class="table-wrap"><table class="data"><thead><tr><th>Day</th><th>Staff on site</th><th>Note</th></tr></thead><tbody>
        ${S.admin.schedule.map(function (d) {
          return `<tr><td><strong>${esc(d.day)}</strong></td><td>${esc(d.staff)}</td><td>${esc(d.note)}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="banner banner-info">${icon("info")}<div>Scheduling is a static demo. No shift is saved, published, or notified.</div></div>
    `, "/admin/staff");
  }

  function adminDonations() {
    const total = S.admin.donations.reduce(function (sum, d) { return sum + Number(d.amount || 0); }, 0);
    const anonymous = S.admin.donations.filter(function (d) { return d.type === "Anonymous"; }).reduce(function (sum, d) { return sum + Number(d.amount || 0); }, 0);
    return U.adminShell(`
      ${adminHeader("Donations", "Sample donation ledger. Anonymous and known-donor gifts are combined for the demo.")}
      <div class="stat-grid">
        <div class="stat"><div class="label">Total gifts</div><div class="num">${money(total).replace(".00", "")}</div><div class="sub">${S.admin.donations.length} records</div></div>
        <div class="stat"><div class="label">Anonymous</div><div class="num">${money(anonymous).replace(".00", "")}</div><div class="sub">No receipts</div></div>
        <div class="stat"><div class="label">Known donors</div><div class="num">${money(total - anonymous).replace(".00", "")}</div><div class="sub">Sample receipts</div></div>
        <div class="stat"><div class="label">Average gift</div><div class="num">${money(total / S.admin.donations.length).replace(".00", "")}</div><div class="sub">Demo only</div></div>
      </div>
      <div class="admin-panel"><div class="table-wrap"><table class="data"><thead><tr><th>Reference</th><th>Donor</th><th>Type</th><th>Amount</th><th>Date</th><th>Method</th></tr></thead><tbody>
        ${S.admin.donations.map(function (d) {
          return `<tr><td>${esc(d.id)}</td><td>${esc(d.donor)}</td><td>${U.statusChip(d.type)}</td><td>${money(d.amount)}</td><td>${esc(d.date)}</td><td>${esc(d.method)}</td></tr>`;
        }).join("")}
      </tbody></table></div></div>
      <div class="banner banner-info">${icon("lock")}<div>No card data is stored. The method column is illustrative only.</div></div>
    `, "/admin/donations");
  }

  function adminReports() {
    const st = adminStats();
    const serviceCounts = {};
    S.admin.bookings.forEach(function (b) {
      const key = b.service.indexOf("catering") !== -1 ? "Space + catering" : b.service.indexOf("equipment") !== -1 ? "Space + equipment" : "Space only";
      serviceCounts[key] = (serviceCounts[key] || 0) + 1;
    });
    const max = Math.max.apply(null, Object.values(serviceCounts).concat([1]));
    const bars = Object.keys(serviceCounts).map(function (k) {
      return `<div class="bar-row"><span>${esc(k)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((serviceCounts[k] / max) * 100)}%"></div></div><span class="num">${serviceCounts[k]}</span></div>`;
    }).join("");
    return U.adminShell(`
      ${adminHeader("Reports", "Cross-service totals computed from the demo data. Export a CSV for the mock report.")}
      <div class="stat-grid">
        <div class="stat"><div class="label">Sample booking fees</div><div class="num">${money(st.bookingTotal).replace(".00", "")}</div><div class="sub">Excludes declined</div></div>
        <div class="stat"><div class="label">Donations</div><div class="num">${money(st.donationTotal).replace(".00", "")}</div><div class="sub">All gifts</div></div>
        <div class="stat"><div class="label">Volunteer hours</div><div class="num">${st.volunteerHours}</div><div class="sub">Logged demo hours</div></div>
        <div class="stat"><div class="label">Open requests</div><div class="num">${st.newRequests}</div><div class="sub">Awaiting action</div></div>
      </div>
      <div class="admin-split">
        <div class="admin-panel"><h2>Bookings by service</h2>${bars}</div>
        <div class="admin-panel"><h2>Export</h2><p class="small">Download the demo report as a CSV file. It is generated in your browser.</p><button class="btn btn-primary" type="button" data-action="export-report">${icon("download")} Download CSV</button><p class="tiny mt-2">No server, email, or outside service is used.</p></div>
      </div>
      <div class="admin-panel"><h2>Report notes</h2><ul><li>Fees are fixed demo amounts, not a real pricing engine.</li><li>Donations are sample records, not a ledger.</li><li>Volunteer hours are illustrative.</li><li>No personal or financial data is stored outside this browser.</li></ul></div>
    `, "/admin/reports");
  }

  /* --------------------------------------------------------------- Not found */

  function notFound() {
    return U.shell(`
      ${U.pageHead({ eyebrow: "404", title: "Page not found", intro: "That link does not exist in this prototype." })}
      <div class="form-actions"><a class="btn btn-primary" href="#/">Back to Home</a><a class="btn btn-quiet" href="#/ask">Ask the team</a></div>
    `, "");
  }

  window.BCS_VIEWS = {
    home: home,
    signin: signin,
    signup: signup,
    volunteer: volunteer,
    ask: ask,
    packageForm: packageForm,
    classes: classes,
    classesCalendar: classesCalendar,
    classDetail: classDetail,
    classesSignup: classesSignup,
    classesConfirmation: classesConfirmation,
    classesVolunteerRegistration: classesVolunteerRegistration,
    classesVolunteerReview: classesVolunteerReview,
    classesScheduling: classesScheduling,
    sessionConfirmation: sessionConfirmation,
    eventServices: eventServices,
    roomRequest: roomRequest,
    roomReview: roomReview,
    roomConfirmation: roomConfirmation,
    shuttle: shuttle,
    shuttleRide: shuttleRide,
    shuttleTrips: shuttleTrips,
    shuttleRideConfirmation: shuttleRideConfirmation,
    shuttleDriverRegistration: shuttleDriverRegistration,
    shuttleDriverReview: shuttleDriverReview,
    shuttleDriverApproved: shuttleDriverApproved,
    shuttleDriverAvailability: shuttleDriverAvailability,
    shuttleAvailabilityReview: shuttleAvailabilityReview,
    helpAtHome: helpAtHome,
    hahRequest: hahRequest,
    hahReview: hahReview,
    hahConfirmation: hahConfirmation,
    hahVolunteerRegistration: hahVolunteerRegistration,
    hahVolunteerAvailability: hahVolunteerAvailability,
    hahVolunteerSubmitted: hahVolunteerSubmitted,
    hahVolunteerReview: hahVolunteerReview,
    donations: donations,
    donateAnonymous: donateAnonymous,
    donateRegistered: donateRegistered,
    donateAnonymousConfirmation: donateAnonymousConfirmation,
    donateReceipt: donateReceipt,
    requestReceived: requestReceived,
    adminOverview: adminOverview,
    adminBookings: adminBookings,
    adminRequests: adminRequests,
    adminVolunteers: adminVolunteers,
    adminStaff: adminStaff,
    adminDonations: adminDonations,
    adminReports: adminReports,
    notFound: notFound
  };
})();
