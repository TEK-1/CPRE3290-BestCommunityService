# Project Handoff — Team 14 Best Community Service

**Course:** CPRE 3290 · **Team:** 14 · **Handoff date:** Fri, Dec 4, 2026
**Repository:** <https://github.com/TEK-1/CPRE3290-BestCommunityService>
**Live website:** <https://tek-1.github.io/CPRE3290-BestCommunityService/>
**Deployed site commit:** `e55d2b4dad90ea800bbc20f4acc145a0eeaa0235` (short `e55d2b4`)
**Hosting:** GitHub Pages, source **GitHub Actions**, HTTPS enforced

This handoff is written for the next maintainer. It describes what exists, how to run and deploy it, what is intentionally fake, and what still needs work.

## 1. Project purpose and scope

Best Community Service is a **static front-end prototype** of a fictional non-profit's public website and internal Admin/staff portal. It was built from the approved Figma ePT design for CPRE 3290.

The prototype demonstrates the service journeys and admin workflows. It is not a production system: there is no build step, server, database, authentication provider, payment processor, email/SMS service, or outbound API.

**In scope and demonstrated**

- One responsive public website covering Event Services, Classes, Shuttle, Help at Home, and Donations, plus combined service packages.
- Demo sign-in/sign-up, volunteer interest, Ask the Team, and the mock Admin/staff portal.
- Browser-only persistence of demo submissions and status changes.
- GitHub Pages deployment that publishes only the website files.

**Out of scope / intentionally not implemented**

- Real accounts, passwords, sessions, role authorization, or password reset.
- Real card payments, refunds, receipts by email, tax documents, or PCI handling.
- Real bookings, ride dispatch, volunteer assignment, staff scheduling, or notifications.
- A production database, server-side validation, audit logging, or cross-device state.
- Native mobile apps, hardware, and post-launch maintenance.
- A production accessibility/WCAG certification or cross-browser certification.

Source documents: [Scope Statement](../Scope%20Statement.md), [Requirements](../Requirements.md), [WBS](../WBS.md), [Milestones](../Milestones.md).

## 2. Delivered functionality

### Public site

- Home and service overview.
- Sign in / create account (demo only; any values open the demo).
- Volunteer opportunities and Ask the Team.
- Combined packages: Coordinated Events, Class Visit, Hosted Gathering.
- Classes: browse, calendar, class details, sign-up, volunteer teaching and scheduling.
- Event Services: event space, equipment rental, catering, review, sample payment, confirmation.
- Shuttle: hub, ride request, scheduled trips, driver application → review → approval demo, availability.
- Help at Home: request → review → confirmation, volunteer registration and availability.
- Donations: anonymous gift, known-donor gift, confirmation, sample receipt download.

### Mock Admin/staff portal

Reached from **Sign in** (Continue as administrator / Continue as staff) or directly at `#/admin`.

- **Overview** — sample operational dashboard and recent activity.
- **Bookings** — approve or decline demo event bookings.
- **Service requests** — move shuttle and Help at Home requests through statuses.
- **Volunteers** — approve or decline demo volunteer applications.
- **Staff** — employee roster and weekly schedule.
- **Donations** — sample donation ledger and totals.
- **Reports** — totals, simple bar chart, client-side CSV download.
- **Reset demo data** — clears browser-stored demo records.

### Deployment

- `.github/workflows/deploy-pages.yml` publishes only `index.html` and `assets/`.
- Internal planning, QA, screenshots, and repository metadata are excluded from the published artifact.
- The live site was smoke-tested end to end on 4 Dec 2026; see [Step 8 report](../deploy/Step8-Deploy-Report.md).

## 3. Architecture and file structure

Plain HTML, CSS, and JavaScript. No framework, package manager, bundler, transpiler, or runtime dependency. The browser loads the site as-is.

```
index.html                     Single entry point; loads CSS and five deferred JS files
assets/
  css/styles.css               Design tokens, layout, components, responsive rules
  js/mock-data.js              Seed classes, trips, bookings, donations, staff
  js/state.js                  localStorage/sessionStorage, demo session, reset
  js/ui.js                     Shared shell, icons, fields, calendars, helpers
  js/views.js                  All public and Admin screens
  js/app.js                    Hash router, form handling, demo actions
.github/
  workflows/deploy-pages.yml   Builds _site from index.html + assets/ and deploys Pages
docs/                          Internal project documents (not published on the website)
  handoff/Handoff.md           This document
  deploy/Step8-Deploy-Report.md
  deploy/Step7-Deploy-Checklist.md
  qa/Step6-Test-Report.md
  qa/step8-*.json              Deployment smoke evidence
  screenshots/step8/           Local, artifact, and live screenshots
  tests/                       Browser check scripts
  ...                          Requirements, scope, plan, WBS, UI audit, Figma links
```

### Request flow

1. `index.html` loads `app.js` after the view/state modules.
2. `app.js` reads `location.hash` and renders the matching view through `views.js`.
3. Shared layout, icons, form fields, and calendars come from `ui.js`.
4. Form submissions are validated in the browser; `app.js` writes demo records into the state layer.
5. `state.js` persists the demo Admin data in `localStorage` and draft/confirmation data in `sessionStorage`.
6. Admin screens read the same in-browser state. A refresh keeps the data; clearing browser storage or **Reset demo data** removes it.

### Routing and hosting

Hash routing (`#/classes`, `#/shuttle/ride`, and so on) means every inner page is served by the same `index.html`. A hard refresh keeps the hash and re-renders the same screen, so GitHub Pages needs no SPA rewrite rule. Unknown non-hash paths correctly return 404.

### Browser storage keys

The demo uses `bcs-demo-admin-v1`, `bcs-demo-session-v1`, and `bcs-demo-role-v1`. Only the last four card digits are kept for a donation; full card numbers, CVCs, expiry dates, phone numbers, driver licence numbers, and anonymous donor identity are not persisted. This is verified by the Step 6 and Step 8 checks.

## 4. Local setup and run instructions

Requirements: a modern browser. Python is recommended for serving; Node 24 and Chrome are only needed for the optional browser checks.

```bash
git clone https://github.com/TEK-1/CPRE3290-BestCommunityService.git
cd CPRE3290-BestCommunityService
python -m http.server 8080
```

Open <http://localhost:8080>. On Windows, `py -m http.server 8080` works too.

Opening `index.html` directly also works, but serving it over HTTP is recommended so browser storage behaves consistently.

No packages need to be installed. If Node is available, the JavaScript syntax check is:

```powershell
Get-ChildItem assets/js/*.js | ForEach-Object { node --check $_.FullName }
```

### Optional checks

With the local server running on port 8080 and Chrome installed at the path used by the scripts:

```bash
node docs/tests/step7-refresh.js
node docs/tests/step8-smoke.js http://127.0.0.1:8080/ local
```

The Step 8 script also accepts the live URL:

```bash
node docs/tests/step8-smoke.js https://tek-1.github.io/CPRE3290-BestCommunityService/ live
```

`docs/tests/step6-checks.js` is the fuller 40-check QA suite. It overwrites `docs/screenshots/step6/` when run, so copy it elsewhere if the original evidence must be preserved. The scripts start their own headless Chrome over the DevTools protocol; no Playwright or npm install is required.

## 5. Deployment and rollback instructions

### How deployment works

- Workflow: `.github/workflows/deploy-pages.yml` — **Deploy public site to GitHub Pages**.
- Trigger: push to `main` that changes `index.html`, `assets/**`, or the workflow; also manual `workflow_dispatch`.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.
- Build: copies `index.html` and `assets/` into `_site`, then asserts that `docs/`, `README.md`, and `.github/` are absent.
- Publish: `actions/configure-pages` → `actions/upload-pages-artifact` → `actions/deploy-pages`.
- Pages source: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- Live URL: <https://tek-1.github.io/CPRE3290-BestCommunityService/>.

A normal deploy is:

```bash
git switch main
git pull
# make and test site changes
git add index.html assets
git commit -m "Describe the site change"
git push origin main
```

Then watch **Actions → Deploy public site to GitHub Pages**. The deploy job must be green and the live URL must be smoke-tested. Documentation-only commits do not trigger a redeploy because of the workflow path filter; use **Run workflow** if a manual deploy is needed.

### Rollback

1. **Roll back site content (preferred).** Revert the bad commit on `main` and push. The workflow redeploys the reverted site files. Do not force-push `main`.
   ```bash
   git revert <bad-commit-sha>
   git push origin main
   ```
2. **Re-run a known-good deployment.** In Actions, open the last successful run of **Deploy public site to GitHub Pages** and use **Re-run all jobs**. This is only a temporary recovery; commit the revert so the next push does not reintroduce the problem.
3. **Take the site offline.** A repository admin can set **Settings → Pages → Source: None**. The URL returns 404 after the change propagates. Re-enable by selecting **GitHub Actions** again.
4. **Restore a single file from history.** `git checkout <good-sha> -- index.html assets/...`, then commit and push. This is useful when only one asset changed.

Rollback does not affect the repository history or the local working copy. Only a repository admin can change Pages settings.

## 6. Live website URL

**<https://tek-1.github.io/CPRE3290-BestCommunityService/>**

Verified on 4 Dec 2026 after workflow run `47290140164` succeeded for commit `e55d2b4`:

This is the deployed **site-content** commit recorded in the deployment report. Later commits (`ab2b3cd` and `4f02ac6`) only updated reports, handoff notes, and smoke-test evidence; they did not change published site files or trigger a new deployment.

- Homepage: HTTP 200, correct title, H1, main landmark, CSS, JavaScript.
- Five service-area navigation links: pass.
- Five inner routes: cold load and hard refresh pass.
- Shuttle journey: request → `SR-2087` confirmation → Admin service request.
- Anonymous donation: $50 confirmation; no full card number or CVC in storage.
- 375 px: no horizontal overflow.
- Internal docs: `docs/qa/Step6-Test-Report.md`, `docs/deploy/Step8-Deploy-Report.md`, `README.md`, `.github/workflows/deploy-pages.yml`, and `docs/screenshots/step6/app-home.png` all return **404** on the live site.
- Original Figma photos, SVGs, and bundled Lora/Lato font files load on the live site; all **42/42** published files match local content after normalizing text line endings.

Live smoke result: **22 pass, 0 fail, 0 known gaps, 0 not run**. The homepage CTA and hub prompt scrolling behavior was tested in-browser and stays on the current route. Updated local comparison screenshots include [home](../screenshots/step8/local-home.png), [Event Services](../screenshots/step8/local-event-hub.png), [Classes](../screenshots/step8/local-classes-hub.png), [Shuttle](../screenshots/step8/local-shuttle-hub.png), [Help at Home](../screenshots/step8/local-help-hub.png), and [Donations](../screenshots/step8/local-donations-hub.png). See [Step 8 report](../deploy/Step8-Deploy-Report.md) and [live smoke JSON](../qa/step8-live-smoke.json).

## 7. Testing evidence

| Step | Date | Result | Evidence |
|---|---|---|---|
| Step 5 — build checks | Dec 3, 2026 | **28/28 pass** | [Build Log](../Build-Log.md) |
| Step 6 — QA suite | Dec 3, 2026 | **31 pass, 2 fail, 2 not run, 5 capability checks not run** (40 checks) | [Step 6 report](../qa/Step6-Test-Report.md) |
| Step 6 — re-run on final tree | Dec 4, 2026 | Same counts: 31 pass, 2 known fails (fonts, images), 7 not run | [recheck JSON](../qa/step8-step6-recheck.json) |
| Step 7 — refresh/deploy prep | Dec 3, 2026 | **9/9 rows pass** (8 routes + expected 404) | [checklist](../deploy/Step7-Deploy-Checklist.md) |
| Step 8 — local source smoke | Dec 4, 2026 | **19 pass, 0 fail, 1 known gap, 1 not run** (public-only check skipped locally) | [local JSON](../qa/step8-local-smoke.json) |
| Step 8 — public artifact smoke | Dec 4, 2026 | **20 pass, 0 fail, 1 known gap** | [artifact JSON](../qa/step8-artifact-smoke.json) |
| Step 8 — live smoke | Dec 4, 2026 | **22 pass, 0 fail, 0 known gaps** | [live JSON](../qa/step8-live-smoke.json) |
| Step 8 — live file hashes | Dec 4, 2026 | All **42/42** published files match | [hash JSON](../qa/step8-live-file-hashes.json) |

The two Step 6 failures are the pre-remediation baseline, not current deployment gaps:

- The Figma remediation now ships Lora/Lato weights locally and original Figma photographs and vector assets.
- Remaining screen-by-screen visual sign-off still needs to cover all form, confirmation, and admin screens.

The Step 6 re-run also confirmed 51/51 routes render, 0 console/network errors, 0 broken image requests, and no horizontal overflow at 375 px. Screenshots: [local](../screenshots/step8/local-home.png), [public artifact](../screenshots/step8/artifact-home.png), [live](../screenshots/step8/live-home.png).

### Not tested / not signed off

- Human visual comparison against every Figma frame. Automated pixel diffs are informational only; the donations hub has the largest divergence (32.5%).
- Screen-reader, colour-contrast, and WCAG audit.
- Firefox, Safari, Edge, and real mobile devices. All browser checks used Chrome.
- Real payment processing, emailed receipts, SMS, production load, and throttled networks.
- Class-detail sign-up bypass, package forms, volunteer availability flows, and Admin CSV totals against a manual count (see Step 6 report for the exact list).

## 8. Mocked functionality

### Figma fidelity update (4 Dec 2026) — deployed

The public site shell, home page, and five service hubs were revised against the supplied Figma frames. The site bundles the specified Lora/Lato weights and original Figma photo/icon assets; the Figma browser chrome, navigation, footer, palette, typography, spacing, and card treatments are implemented. Router and demo flows were retained. Homepage and service-hub CTAs were corrected to scroll to their intended sections instead of changing to invalid routes. Commit `e55d2b4` is deployed to GitHub Pages; workflow run `47290140164` succeeded. Step 7 **9/9 pass**, local Step 8 **21 pass / 0 fail / 0 known gaps / 1 public-only check not run**, and live Step 8 **22/22 pass**. Updated local captures are in `docs/screenshots/step8/local-*.png`; live captures are in the same directory with `live-` names.

| Behaviour | What actually happens |
|---|---|
| Accounts and sign-in | Any values open the demo. No password is checked and no real session is created. |
| Admin/staff access | Demo role buttons; no authorization or role enforcement. |
| Form submissions | Validated in the browser and shown as confirmation screens. Some records are added to the mock Admin portal in this browser only. Nothing is sent to a server. |
| Card payments | Sample fields with format checks. No card is charged; only the last four digits are kept, in this browser. |
| Donation receipts | Plain-text file generated in the browser. Not a tax document. |
| Database records | Seed data plus `localStorage` / `sessionStorage`. Clearing browser storage resets the demo. |
| Emails, SMS, notifications | Not sent. |
| Reports | Computed from fake in-browser data; CSV download is client-side. |
| Availability calendars | Demo selection only; no coordinator is notified. |
| Class and volunteer class registrations | Confirmation screens only; they do not create an Admin record. |

## 9. Known bugs and limitations

- **Live deployment verified for the Figma-fidelity update.** Fonts and Figma assets load; all live smoke checks pass.
- **The original-screen comparison is not yet pixel-diff sign-off for every form/confirmation and admin screen.** Shared chrome and the public hubs have been aligned; review remaining individual screens against their frame captures before claiming complete pixel parity.
- **Class and volunteer-class registrations do not appear in the Admin portal.** Shuttle, Help at Home, Event Services, and Donations do.
- **Admin Reports CSV totals have not been verified against a manual count.**
- **Authentication is a stub.** Sign-in returns home; there is no dashboard, sign-out, password reset, or protected route.
- **No loading, empty, or server-error states.** Only field-level validation is implemented; there are no 404/500 or payment-failure screens.
- **Responsive mobile design has no matching Figma reference frame.** Responsive behavior is preserved but needs human review at device widths.
- **Chrome-only verification.** No screen-reader, contrast, or cross-browser certification.
- **No build step, linter, or automated test suite.** Checks are scripts run manually against Chrome.
- **State is browser-local.** There is no cross-device or server persistence; clearing storage loses demo records.
- **The repository is public.** Internal documents are excluded from the website but remain visible in the GitHub repository. Do not commit secrets or personal data.
- **Pages settings require a repository admin.** Write collaborators can push site files and trigger the workflow, but cannot change Pages source or take the site offline.
- **No favicon.** Browsers may request `/favicon.ico` and receive 404; it does not affect the app.

## 10. Outstanding work

1. Finish human visual review of all remaining form, confirmation, and admin screens against their Figma frames.
2. Wire class and volunteer-class registrations into the mock Admin portal.
3. Verify Admin → Reports CSV totals against a manual count.
4. Add automated CI checks (syntax, smoke, accessibility) if the prototype continues.
5. Test in Firefox, Safari, Edge, and with a screen reader; run a contrast audit.
6. Replace the mock auth, payments, notifications, and storage with real services before any production use.
7. Decide whether the internal `docs/` should remain in a public repository or move to a private location.
8. Add a small favicon and a production 404 page if the site is kept beyond the course.

## 11. Repository and hosting ownership

- **Repository:** `TEK-1/CPRE3290-BestCommunityService` — public, default branch `main`.
- **Repository owner:** the **TEK-1** GitHub account. Only the owner/admins can change repository settings, collaborators, and GitHub Pages configuration.
- **Hosting:** GitHub Pages under the TEK-1 account, project path `/CPRE3290-BestCommunityService/`, source **GitHub Actions**, HTTPS enforced.
- **Deployment identity:** the workflow uses the repository-scoped `GITHUB_TOKEN`; no personal token or secret is stored in the repository.
- **Access observed during Step 8:** `lindsaynnw` has **write** access (can push site files and trigger the workflow, but not administer Pages). The TEK-1 owner enabled Pages on 4 Dec 2026.
- **Future maintainers:** add them as repository collaborators with write access for site changes. Keep at least one owner/admin available for Pages settings, environment protection, and repository administration.
- **Course team:** Team 14, CPRE 3290. The repository history and this handoff are the authoritative record of ownership.

## 12. Relevant documentation links

- [README](../../README.md) — run instructions, routes, mock-vs-real table, project structure.
- [Step 8 deployment report](../deploy/Step8-Deploy-Report.md) — live URL, deployed commit, smoke results, rollback.
- [Step 7 deploy checklist](../deploy/Step7-Deploy-Checklist.md) — pre-deployment checks and hosting decision.
- [Step 6 test report](../qa/Step6-Test-Report.md) — 40 checks, Figma comparison, known gaps.
- [Step 6 recheck](../qa/step8-step6-recheck.json) — final-tree re-run of the QA suite.
- [Step 8 live smoke](../qa/step8-live-smoke.json) · [artifact smoke](../qa/step8-artifact-smoke.json) · [local smoke](../qa/step8-local-smoke.json).
- [Step 8 live file hashes](../qa/step8-live-file-hashes.json).
- [Build log](../Build-Log.md) · [Build plan](../Build-Plan.md) · [Requirements screen map](../Requirements-Screen-Map.md).
- [Scope statement](../Scope%20Statement.md) · [Requirements](../Requirements.md) · [WBS](../WBS.md) · [Milestones](../Milestones.md).
- [UI plan tables](../ui-plan/UI-Plan-Tables.md) · [Figma frame links](../Figma%20Frame%20Links.md).
- [Deployment workflow](../../.github/workflows/deploy-pages.yml).
