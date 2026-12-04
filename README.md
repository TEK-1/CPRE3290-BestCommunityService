# Best Community Service — prototype

A dependency-free, static web prototype of the Best Community Service website and mock Admin/staff portal. It is built from the approved Figma ePT design for CPRE-3290.

Everything runs in the browser with plain HTML, CSS, and JavaScript. There is **no build step, server, database, login system, payment processor, email service, or outside API**.

> This is a prototype. It uses fictional data and does not send, store, or charge anything outside your browser.

## Live site

**<https://tek-1.github.io/CPRE3290-BestCommunityService/>**

Deployed with GitHub Pages on 4 Dec 2026. The deployment publishes only `index.html` and `assets/`; internal material in `docs/`, `.github/`, and `.opencode/` is **not** part of the public website. See the [project handoff](docs/handoff/Handoff.md) and [Step 8 deployment report](docs/deploy/Step8-Deploy-Report.md).

## Run it

Open `index.html` directly in a modern browser:

```bash
xdg-open index.html
```

Or serve the folder locally (recommended, so browser storage behaves consistently):

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

No packages need to be installed.

## Deployment

The live site is built and published by `.github/workflows/deploy-pages.yml` on every push to `main` that changes `index.html`, `assets/**`, or the workflow itself. The workflow copies only the website files into a `_site` folder, uploads that folder as the Pages artifact, and deploys it. It never uploads `docs/`, `README.md`, or other repository files.

To deploy manually, run **Deploy public site to GitHub Pages** from the repository's Actions tab. To roll back, revert the bad site commit and push; GitHub Pages redeploys the reverted files. To take the site offline, a repository admin can set **Settings → Pages → Source** to **None**.

## What is included

### Public site

- Home and service overview
- Sign in / create account (demo only)
- Volunteer opportunities
- Contact / Ask the team
- Combined service packages: Coordinated Events, Class Visit, Hosted Gathering
- Classes: browse, calendar, class details, sign-up, volunteer teaching and scheduling
- Event Services: event space, equipment rental, catering, sample review and payment
- Shuttle: ride request, scheduled trips, driver application, approval demo, availability
- Help at Home: request help, review, confirmation, volunteer registration and availability
- Donations: anonymous gift, known-donor gift, sample receipt download

### Mock Admin/staff portal

Access it from **Sign in** using either demo role button:

- Continue as administrator
- Continue as staff

Or open `#/admin` directly.

Sections:

- **Overview** — sample operational dashboard
- **Bookings** — approve or decline demo event bookings
- **Service requests** — move shuttle and Help at Home requests through statuses
- **Volunteers** — approve or decline demo volunteer applications
- **Staff** — employee roster and weekly schedule
- **Donations** — sample donation ledger
- **Reports** — totals, simple bar chart, CSV download

Status changes and form progress are saved in this browser only. Use **Reset demo data** in the Admin sidebar to clear them.

## Routes

Hash routing is used so the site works from the filesystem without server rewrites.

| Area | Routes |
| --- | --- |
| Public | `#/`, `#/signin`, `#/signup`, `#/volunteer`, `#/ask` |
| Packages | `#/packages/coordinated`, `#/packages/class-visit`, `#/packages/hosted` |
| Classes | `#/classes`, `#/classes/calendar`, `#/classes/signup`, `#/classes/volunteer-registration`, `#/classes/volunteer-scheduling` |
| Event Services | `#/event-services`, `#/event-services/space`, `#/event-services/equipment`, `#/event-services/catering`, `#/event-services/review` |
| Shuttle | `#/shuttle`, `#/shuttle/ride`, `#/shuttle/trips`, `#/shuttle/driver-registration`, `#/shuttle/driver-availability` |
| Help at Home | `#/help-at-home`, `#/help-at-home/request`, `#/help-at-home/volunteer-registration`, `#/help-at-home/volunteer-availability` |
| Donations | `#/donations`, `#/donations/anonymous`, `#/donations/registered` |
| Admin | `#/admin`, `#/admin/bookings`, `#/admin/requests`, `#/admin/volunteers`, `#/admin/staff`, `#/admin/donations`, `#/admin/reports` |

## Mock vs. real

| Behaviour | Prototype status |
| --- | --- |
| Accounts and sign-in | Mock only; any values open the demo. No password is checked. |
| Admin/staff access | Demo role buttons; no authorization is enforced. |
| Form submissions | Validated in the browser, then shown as confirmation screens. Ride requests, driver applications, Help at Home requests, room bookings, and donations are also added to the mock Admin portal (this browser only). Nothing is sent. |
| Card payments | Sample fields with format checks (number length, expiry, CVC). No card is charged; only the last four digits are kept, in this browser. |
| Donation receipts | Plain-text file generated in the browser. Not a tax document. |
| Database records | Seed data plus `localStorage` / `sessionStorage`. Clear browser storage to reset. |
| Emails, SMS, notifications | Not sent. |
| Reports | Computed from fake in-browser data; CSV download is client-side. |
| Availability calendars | Demo selection only; no coordinator is notified. |

## Project structure

```
index.html
assets/
  css/styles.css        Visual system, layout, responsive rules
  js/mock-data.js       Fake classes, trips, admin records
  js/state.js           Browser storage, demo session, reset
  js/ui.js              Shared layout, icons, fields, calendars
  js/views.js           All public and admin screens
  js/app.js             Hash router, form handlers, demo actions
.github/
  workflows/deploy-pages.yml   Publishes only index.html + assets/ to GitHub Pages
docs/
  Requirements-Screen-Map.md   Requirement → screen → WBS → acceptance check
  handoff/Handoff.md           Project handoff and ownership notes
  deploy/Step8-Deploy-Report.md   Live URL, commit, smoke results, rollback
  qa/Step6-Test-Report.md      Test report and known gaps
  ui-plan/                     Figma audit tables and generated CSV/ZIP
  ...                          Scope, requirements, WBS, milestones, links
```

## Design notes and known gaps

- The public screens use the approved 1360 px desktop design as their reference. Responsive rules are added for narrower windows; no separate mobile Figma frames were invented.
- The prototype deliberately fixes a few flow gaps in the Figma file:
  - Class-detail **Sign up** reaches the sign-up form.
  - Help at Home **Manage availability** reaches the availability screen.
  - Shuttle driver registration includes an under-review step before approval.
  - The Help at Home sign-up review confirmation is reachable.
- Volunteer scheduling and availability screens reproduce the timed sign-in notice without requiring a real login.
- The homepage and five public service hubs were compared with the original Figma frames and updated. Complete human visual sign-off for every form, confirmation, and admin screen remains outstanding.
- The deployed build bundles Lora/Lato font files and original Figma photography and SVG assets. The Step 6 report records the earlier baseline; those asset gaps were resolved in the later Figma-fidelity deployment. See the [Step 8 deployment report](docs/deploy/Step8-Deploy-Report.md) for live verification.

## Requirements and planning

- `docs/Requirements-Screen-Map.md` — requirement ID, screen, expected behaviour, WBS ID, and acceptance check
- `docs/Build-Plan.md` — Step 4 work packages, stack, hosting, definition of done
- `docs/Build-Log.md` — Step 5 changes per package and test results (screenshots in `docs/screenshots/step5/`)
- `docs/Scope Statement.md` — deliverables, exclusions, constraints
- `docs/Requirements.md` — requirement bullets
- `docs/WBS.md` — work breakdown structure
- `docs/Milestones.md` — timeline and deadline
- `docs/ui-plan/UI-Plan-Tables.md` — full Figma audit tables
- `docs/Figma Frame Links.md` — frame inventory and links
- `docs/qa/Step6-Test-Report.md` — Step 6 test results, Figma comparison, and known gaps
- `docs/deploy/Step7-Deploy-Checklist.md` — pre-deployment checklist and hosting decision
- `docs/deploy/Step8-Deploy-Report.md` — live URL, deployed commit, smoke tests, and rollback
- `docs/handoff/Handoff.md` — project purpose, architecture, ownership, and outstanding work
