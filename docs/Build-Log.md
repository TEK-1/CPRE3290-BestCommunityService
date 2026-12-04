# Build Log (Step 5)

**Owner:** Rafat · **Date:** Thu, Dec 3, 2026 · **Agent:** Claude Code (Claude Opus 5.5), working in this repo
**Plan followed:** `docs/Build-Plan.md` (Step 4)

## Prompt used (Build agent)

```text
Role: Front-end developer.
Context: The approved plan (docs/Build-Plan.md) and the Figma frames (docs/Figma Frame Links.md,
docs/ui-plan/UI-Plan-Tables.md). Reuse the existing code in this repo.
Task: Build one work package at a time, starting with the shared layout and the main user journey.
Requirements:
- First save the scope, plan, and requirement-to-test table in docs/.
- Make sure the empty app runs before adding screens.
- Build real components from the Figma styles and assets, not screenshots.
- Use fake data and label mocked features.
- Run the checks after each package.
Constraints: Don't change the original documents, Figma, or unrelated files. No secrets in the code.
Ask before adding packages outside the plan, deleting files, creating online resources, or deploying.
Output format: After each package: files changed, requirement/WBS IDs done, check results, open issues.
```

## Setup and baseline

- Scope: `docs/Scope Statement.md` (unchanged). Plan: `docs/Build-Plan.md` (new). Requirement-to-test table: `docs/Requirements-Screen-Map.md` (from Step 3, unchanged).
- The app was already built through Steps 2–3. Baseline check before any change: all five JS files pass `node --check`, and `python -m http.server 8080` serves the site with HTTP 200.
- Figma was read live through the Figma MCP server (`get_screenshot`, read-only; no Figma edits) for the five Shuttle and Donations frames: Shuttle Service Hub (5:45945), Ride-on-demand Request (5:46024), Donations Information and Donor Choice (5:47668), Anonymous Donation Form (5:47739), Registered Donor Form (5:47853). Other screens rely on the Step 2 audit (`docs/ui-plan/`).

## What the audit of the existing build found

| # | Problem | Area | Why it matters |
|---|---|---|---|
| 1 | Ride requests, driver applications, Help at Home requests, room bookings, and donations were **not added to the Admin portal**. The ride confirmation even linked to "See it in the admin demo", where the ride did not appear. | Shuttle, Donations, HAH, Event Services, Admin | WBS 1.4.2, 1.5.2, 1.6.2, 1.7.1, 1.7.2 acceptance criteria say requests must appear in the admin tools. |
| 2 | Donation forms wrote the **full card number, expiry, CVC, and the anonymous donor's name on card** to `sessionStorage`. | Donations | Contradicts P-R6.7 and WBS 1.6.2 ("anonymous donations store no donor identity"). |
| 3 | Choosing **"As soon as possible"** on the ride form still demanded a calendar date. | Shuttle | The main ride journey was blocked unless the user picked a date they had said they did not need. |
| 4 | The Shuttle hub's **"Request seat"** buttons opened the confirmation for the *previous* ride, not the trip clicked. | Shuttle | Wrong summary shown to the user. |
| 5 | Confirmations always showed fixed sample values (`SR-2085`, `DN-7712`, `•••• 4242`, `Alex Morgan`, `Dec 3, 2026`) instead of what the user entered. | Shuttle, Donations | Screens did not match the submission. |
| 6 | **"Other" amount** with no value silently donated $25; card number, expiry, and CVC accepted any text. | Donations | No error state for the payment form. |
| 7 | **Reset demo data never worked**: opening the confirm dialog cleared its own callback. | Admin | README and plan promise a reset. |
| 8 | Driver and Help at Home availability pages **scrolled sideways at 375 px** (inline fixed-width column). | Shuttle, HAH | P-R1.7 mobile layout. |

## Packages

### WP6: Shuttle (WBS 1.5.1, 1.5.2, 1.9.1; P-R7.1–P-R7.7, P-R5.2, P-R5.3)

- **Files changed:** `assets/js/app.js`, `assets/js/views.js`
- **Done:**
  - Ride request adds a `New` row to Admin → Service requests with the next reference (for example `SR-2087`); the confirmation shows the same reference, route, date, and time.
  - "As soon as possible" uses today's date; no calendar pick needed.
  - Hub and calendar "Request seat" both use the same action, show the chosen trip, and add a seat request to the admin queue.
  - Driver application adds a `Pending` volunteer (track Shuttle) to Admin → Volunteers; "Simulate approval" sets it to `Active`. Approved and availability screens show the applicant's name.
  - Phone, email, and licence number are not kept after submit.
- **Checks:** 11 of 11 passed (see test results below).
- **Open issues:** no real driver assignment, SMS, or map/address validation (mocked by design).

### WP8: Donations (WBS 1.6.1, 1.6.2; P-R6.1–P-R6.7, P-R2.3)

- **Files changed:** `assets/js/app.js`, `assets/js/views.js`
- **Done:**
  - Validation: "Other" amount must be $1–$10,000; card number 13–19 digits; expiry `MM/YY` and not in the past; CVC 3–4 digits. Errors show on the field and clear as soon as the user edits.
  - Only amount, date, and the last four card digits are stored. Anonymous gifts keep no name or email; the known-donor receipt keeps name and email for the receipt only.
  - Each gift is added to Admin → Donations with the right donor type, and the totals update.
  - Confirmation, on-screen receipt, and the downloaded `.txt` receipt show the real reference, amount, date, and card ending.
- **Checks:** 9 of 9 passed.
- **Open issues:** no real payment processor, emailed receipt, or tax wording (mocked by design; Milestone M4 lists email receipts as planned).

### WP4 / WP7: Event Services and Help at Home admin link (WBS 1.2.2, 1.2.3, 1.4.2, 1.7.2)

- **Files changed:** `assets/js/app.js`
- **Done:** a paid room booking adds a `Pending` row to Admin → Bookings; a sent Help at Home request adds a `New` row to Admin → Service requests. Screens were not changed.
- **Checks:** 4 of 4 passed.

### WP9: Admin portal and shared fixes (WBS 1.7, P-R1.7)

- **Files changed:** `assets/js/app.js`, `assets/js/views.js`
- **Done:** Reset demo data works; new submissions appear in Overview → Recent activity (newest 8); removed fixed-width inline columns so the availability pages fit at 375 px.
- **Checks:** reset, mobile, console, and keyboard checks passed.

### WP11: Match Shuttle and Donations screens to Figma (WBS 1.5.1, 1.5.2, 1.6.1, 1.6.2; P-R1.2, P-R6.1–P-R6.3, P-R7.1, P-R7.2)

- **Files changed:** `assets/js/views.js`, `assets/js/app.js`, `assets/css/styles.css`
- **Compared:** each Figma frame against the coded page at 1360 px. Side-by-side images: `docs/screenshots/figma/figma-*.png` and `app-*.png`.
- **Done (copy, labels, and structure now follow Figma):**
  - Shuttle hub: "Around the neighborhood / A little help getting there." heading, four cards with Figma badges, titles, text and links (Plan a ride, View shuttle calendar, Become a driver, Schedule my time), and the "Tell us what makes travel easier for you." panel with Ask the team.
  - Ride request: "Where would you like to go?", Pickup & destination section, Ride now / Choose date & time (default), Figma field labels, "Send ride request", "Your ride request" side panel with "Before a ride is confirmed".
  - Donations hub: "Support your community / A thoughtful gift. A local connection.", two cards with "No identity required" and "Receipt included" badges, "Know what you're giving to." panel.
  - Anonymous and registered forms: Anonymous / Registered donor switch, $10 / $25 (default) / $50 / Other amount, "Pay by card" section, Figma labels (Receipt email, Postal address, Expiry date, Security code), "Your donation" summary with live total, and a "Donate $X" button that follows the chosen amount. The anonymous form no longer asks for a name on card, as in Figma.
- **Checks:** all 28 checks rerun after the change: 28 of 28 passed.
- **Not matched (left for Step 6, because it changes every team member's screens):** the site-wide header and footer (Figma: flat orange header, Sign in button, light serif headings; code: gradient header, Menu and Get involved buttons, bold serif), and the hero photos (the prototype has no image assets yet).

## Test results

Run with headless Chrome 122 driven by Playwright against `python -m http.server 8080`. Script: `docs/tests/step5-browser-checks.js`. Screenshots and the downloaded receipt: `docs/screenshots/step5/`.

| Check | Package | Result | Evidence |
|---|---|---|---|
| ASAP ride submits without a calendar date | WP6 | Pass | lands on `#/shuttle/ride-confirmation` |
| Ride confirmation shows a new reference | WP6 | Pass | `SR-2087` (`01-shuttle-ride-confirmation.png`) |
| Ride appears in Admin → Service requests | WP6 | Pass | `02-admin-requests-new-ride.png` |
| Phone number not stored | WP6 | Pass | storage searched |
| Hub "Request seat" shows the chosen trip | WP6 | Pass | Grocery run, T-102 |
| Seat request appears in Admin | WP6 | Pass | T-102 row |
| Driver application reaches under review | WP6 | Pass | `03-driver-under-review.png` |
| Driver appears Pending in Admin → Volunteers | WP6 | Pass | V-07 |
| Approved screen shows applicant name | WP6 | Pass | |
| Approval marks volunteer Active | WP6 | Pass | `04-admin-volunteers-driver-active.png` |
| Licence number and email not stored | WP6 | Pass | storage searched |
| "Other" with no amount is blocked | WP8 | Pass | |
| Short card number is blocked | WP8 | Pass | field message |
| Expired card is blocked | WP8 | Pass | `05-donation-validation-error.png` |
| Bad CVC is blocked | WP8 | Pass | |
| Anonymous gift confirms $35 with last four digits | WP8 | Pass | `06-anonymous-confirmation.png` |
| Known-donor receipt shows name, $50, card 4444 | WP8 | Pass | `07-registered-receipt.png` |
| Receipt download matches the gift | WP8 | Pass | `sample-receipt.txt` |
| Both gifts appear in Admin → Donations | WP8 | Pass | `08-admin-donations.png` |
| No full card number, CVC, or anonymous name stored | WP8 | Pass | storage searched |
| Help at Home request reaches confirmation | WP7 | Pass | |
| Help at Home request appears in Admin | WP7 | Pass | |
| Room booking reaches confirmation | WP4 | Pass | |
| Booking appears Pending in Admin → Bookings | WP4 | Pass | BK-1048 |
| Reset demo data removes test records | WP9 | Pass | |
| No horizontal scroll at 375 px (12 Shuttle/Donations/Admin routes) | All | Pass | `10-mobile-shuttle-ride.png`, `11-mobile-donation.png` |
| No console errors on 18 routes | All | Pass | |
| Keyboard focus reaches interactive elements | All | Pass | |

**Total: 28 of 28 passed.**

**Not run in this step:** pixel comparison with the Figma frames, screen-reader testing, browsers other than Chrome, and the Classes flows (unchanged). These belong to Step 6 (Test).

## Open issues for Step 6

- Shuttle and Donations were compared with Figma (WP11). The other areas and the site-wide header, footer, fonts and hero photos still need a Figma comparison.
- Admin "Reports" totals now include new demo submissions; Step 6 should confirm the CSV matches.
- Class sign-ups and volunteer class registrations are still not added to Admin → Volunteers (WBS 1.3.x, 1.9.1); out of this step's focus.

## Step 8 deployment

- **Live URL:** <https://tek-1.github.io/CPRE3290-BestCommunityService/> · **Date:** Fri, Dec 4, 2026
- **Deployed commit:** `7809fbb2d3c13e236e15e845efce8d595f90f54e`
- **Hosting:** GitHub Pages, source GitHub Actions; publishes only `index.html` + `assets/`.
- **Result:** 20 pass, 0 fail, 1 known gap (no image assets) on the live smoke test. Details: `docs/deploy/Step8-Deploy-Report.md`.
