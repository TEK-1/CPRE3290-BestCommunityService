# Step 6 — Test Report

**Role:** QA tester · **Date:** Thu, Dec 3, 2026
**Commit tested:** `aa7138c` plus the uncommitted fix described below
**App:** static HTML/CSS/JS served by `python -m http.server 8080`
**Browser:** headless Chrome (current stable) driven over the DevTools protocol
**Script:** `docs/tests/step6-checks.js` · **Raw results:** `docs/screenshots/step6/results.json`

## Result

| Status | Count |
|---|---|
| Pass | 31 |
| Fail | 2 |
| Not run | 2 |
| Not run — capability missing | 5 |
| **Total checks** | **40** |

All five service areas complete their main journey end to end, every one of the 51 routes renders without a console or network error, and the prototype has no horizontal overflow at 375 px.

Two real defects remain: the design fonts are never loaded, and the build contains no image assets. One responsive defect was found and fixed during this pass.

## Fix made in this pass

**Horizontal overflow at 375 px on `/classes/volunteer-scheduling`** (page was 420 px wide in a 375 px viewport).

- Cause: `views.js` carried an inline `style="grid-template-columns:minmax(0,1fr) 380px"` on the form layout. Inline styles beat the `@media (max-width: 1080px)` rule, so the two-column grid never collapsed on mobile — the same class of bug step 5 already fixed elsewhere.
- Fix: replaced the inline style with a `.form-layout-wide-aside` class in `styles.css` (3 lines) and updated the markup (`assets/js/views.js`, 1 line).
- Re-verified: **51/51 routes have no horizontal scroll at 375 px**. Evidence: `docs/screenshots/step6/scheduling-375.png`, `scheduling-1360.png`.

Nothing else was changed. No deployment, no push, no Figma edits.

## Checks

| # | Check | Requirement | Result | Evidence |
|---|---|---|---|---|
| 1 | All 51 routes render a heading or content | S6-05 | Pass | 51 routes |
| 2 | No console or network errors across all routes | S6-05 | Pass | 51 routes, 0 errors |
| 3 | No broken images across all routes | S6-06 | Pass | 0 broken |
| 4 | Home exposes the five service areas | P-R1.1 | Pass | 32 in-page links |
| 5 | Shuttle ride submits and reaches confirmation | P-R7.2 | Pass | `#/shuttle/ride-confirmation` |
| 6 | Ride confirmation shows a reference | P-R7.2 | Pass | `SR-2087` |
| 7 | Shuttle ride stores no phone number | P-R7.2 | Pass | storage searched |
| 8 | Ride appears in Admin service requests | P-R7.2 | Pass | `SR-2087` row |
| 9 | Ride submission produced no console errors | S6-05 | Pass | |
| 10 | Driver application reaches the review step | P-R5.2 | Pass | `#/shuttle/driver-review` |
| 11 | Driver application stores no phone, email, or licence | P-R5.2 | Pass | storage searched |
| 12 | Anonymous donation confirms the chosen amount | P-R6.2 | Pass | `#/donations/anonymous-confirmation` |
| 13 | Anonymous donation stores no full card number or CVC | P-R6.7 | Pass | only amount/date/last4 kept |
| 14 | Short card number is blocked with a message | P-R2.3 | Pass | "Enter a 13 to 19 digit demo card number…" |
| 15 | Expired card is blocked with a message | P-R2.3 | Pass | "This expiry date has passed." |
| 16 | Registered donation reaches a named receipt | P-R6.3 | Pass | `#/donations/receipt` |
| 17 | Registered receipt shows amount and card ending | P-R6.3 | Pass | `$25`, `•••• 4242` |
| 18 | Class sign-up reaches confirmation | P-R3.6 | Pass | `#/classes/confirmation` |
| 19 | Room request reaches the review step | P-R4.2 | Pass | `#/event-services/review` |
| 20 | Room payment reaches confirmation | P-R4.5 | Pass | `#/event-services/confirmation` |
| 21 | Room booking appears in Admin bookings | P-R4.8 | Pass | `BK-1048` |
| 22 | Help at Home request reaches confirmation | P-R8.3 | Pass | review → confirmation |
| 23 | Help at Home request appears in Admin service requests | P-R8.3 | Pass | row present |
| 24 | Sign-in submits and returns home | P-R1.8 | Pass | `#/` |
| 25 | Ask the Team form submits to a sent state | P-R1.3 | Pass | `#/ask?sent=1` |
| 26 | Keyboard Tab reaches interactive elements in order | S6-07 | Pass | skip link → brand → menu → nav |
| 27 | No horizontal scroll at 375 px on all routes | P-R1.7 | Pass | 51 routes |
| 28 | Desktop screenshots captured at 1360 px | S6-04 | Pass | 8 screens |
| 29 | Figma palette tokens are applied | P-R1.2 | Pass | `#EDF5E8`, `#352F29`, `#193F32` |
| 30 | Figma fonts (Lora / Lato) are actually loaded | P-R1.2 | **Fail** | 0 `@font-face` rules, no import |
| 31 | Design image assets are present in the build | P-R1.2 | **Fail** | 0 `<img>`; `assets/` is CSS + JS only |
| 32 | Visual comparison with Figma frames | S6-04 | Not run | automated pixel diff only (below) |
| 33 | Every screen compared against a Figma capture | S6-04 | Not run | only 5 of 13 areas have a Figma capture |
| 34 | Browser storage holds no card number, CVC, or expiry | P-R6.7 | Pass | 3 demo keys, no card data |
| 35 | All internal links point at a real route | S6-06 | Pass | 43 unique links |
| 36 | Build step exists | S6-01 | Not run | no `package.json` / bundler |
| 37 | Linter exists | S6-02 | Not run | none configured |
| 38 | Automated test suite exists | S6-03 | Not run | no test script |
| 39 | Screen-reader testing | S6-08 | Not run | needs a screen reader |
| 40 | Browsers other than Chrome | S6-09 | Not run | Chrome only |

### Figma comparison details

Screenshots were captured at the same 1360 px width as the design (`--hide-scrollbars`, viewport 1360). Automated pixel difference against the five existing Figma captures:

| Screen | Pixels differing (threshold > 32/255) |
|---|---|
| Shuttle hub | 20.3% |
| Shuttle ride request | 9.1% |
| Donations hub | **32.5%** |
| Anonymous donation | 10.1% |
| Registered donation | 9.6% |

These numbers are **informational, not pass/fail**. Missing photos, unloaded fonts and the site-wide header/footer difference guarantee a non-zero diff, and a machine cannot judge whether the result looks right. Donations hub is the largest divergence and is the first place to look during human review. App captures are in `docs/screenshots/step6/app-*.png`; Figma captures are in `docs/screenshots/figma/figma-*.png`.

## Known gaps to accept

**New, found in this pass**

- [ ] **Fonts are not shipped.** The CSS declares `Lora` and `Lato` but has no `@font-face` and no import. They render here only because both are installed on this machine; on any other machine the page falls back to Georgia / Segoe UI. Either add the font files or accept the fallback.
- [ ] **No image assets.** Zero `<img>` elements and no image files. Figma hero and card photography renders as gradient panels.
- [ ] **Header/footer may not match Figma.** Build-Log says Figma is a flat orange header, but `docs/ui-plan/colors.csv` lists a header *gradient*. That contradiction should be resolved before judging the header.

**Known and still open (from `gaps.csv`, Build-Log, and this run)**

- [ ] No loading states anywhere.
- [ ] No empty states (empty calendar month, no sessions, no results).
- [ ] No server-level error states, 404/500, or payment failure; only field validation.
- [ ] Auth is a stub: sign-in returns home, no session, dashboard, sign-out, or password reset.
- [ ] No mobile design exists — every Figma frame is 1360 px wide. The app is responsive, but there is nothing to compare it against at 375 px.
- [ ] Class and volunteer-class registrations still do not create an Admin record (Build-Log open issue).
- [ ] Admin → Reports CSV totals were not verified against a manual count (Build-Log open issue).
- [ ] Payments, receipts by email, and tax wording are mocked by design.

## Not tested in this run

- Package forms (Coordinated Events, Class Visit, Hosted Gathering).
- Class-detail "Sign up" bypass (gap #10) was not re-checked.
- Volunteer availability flows and Admin status changes / demo reset.
- Receipt download (step 5 covered it; not repeated here).
- Firefox, Safari, Edge, real mobile devices, performance, throttled networks.
- Screen reader, colour contrast, and WCAG audit.
- Visual sign-off of any screenshot — **this needs your eyes**.

## How to reproduce

```bash
python -m http.server 8080 --bind 127.0.0.1
node docs/tests/step6-checks.js
```

The script starts its own headless Chrome, drives 51 routes and 10 journeys, writes `docs/screenshots/step6/`, and exits non-zero-free; inspect `results.json` for the machine-readable rows.
