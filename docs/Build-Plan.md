# Build and Test Plan (Step 4)

**Owner:** Rafat · **Date:** Thu, Dec 3, 2026 · **Status:** Approved for Step 5

**Inputs:** `docs/Scope Statement.md`, `docs/WBS.md`, `docs/Milestones.md`, `docs/Requirements-Screen-Map.md` (Step 3), `docs/ui-plan/UI-Plan-Tables.md` (Step 2), and the Figma file `Team14-BestCommunityService-ePT`.

**Starting point:** the repo already holds a static prototype (`index.html` + `assets/`). This plan reuses that code and stack instead of starting over. Each package below says what still has to be done.

## Prompt used (Plan agent)

```text
Role: Tech lead planning work for a student team.
Context: The approved scope, the WBS, and the milestones (docs/). Reuse the existing code and stack in this repo.
Task: Propose the simplest build and test plan.
Requirements:
- One lightweight stack, with a one-line reason and the setup commands.
- A hosting platform that fits, with account and cost, and whether it needs GitHub.
- Small work packages tied to WBS IDs and milestones.
- Keyboard access, mobile layout, and empty/error states.
- A definition of done.
Constraints: Keep it course-sized. Don't install anything or write code. Wait for my approval.
Output format: A table (package | WBS ID | milestone | deliverable | acceptance check), then the stack, hosting, and definition of done.
```

## Work packages

Milestones come from `docs/Milestones.md`. They are a projected timeline; for the Dec 3 deadline every package targets the prototype.

| # | Package | WBS ID | Milestone | Deliverable | Acceptance check | Status on Dec 3 |
|---|---|---|---|---|---|---|
| WP0 | Project skeleton and design tokens | 1.0, 1.8.2 | M0 | `index.html`, `styles.css` with Figma colors/fonts, hash router | App opens from file or `python -m http.server`; no console errors | Done (existing) |
| WP1 | Global shell: header, nav, footer, responsive grid | 1.1.1 | M1 | Shared layout in `ui.js` | Every nav link resolves; no horizontal scroll at 375 px | Done (existing) |
| WP2 | Shared components: cards, fields, calendar, summary, banners, modal, toast | 1.1.1 | M1 | `ui.js` helpers | Calendar works in read-only and selectable modes; fields have labels | Done (existing) |
| WP3 | Home, Sign in/up (mock), Volunteer, Ask the team | 1.1.1, 1.1.2, 1.9.1 | M1 | Public screens | Every service reachable in two clicks or fewer | Done (existing) |
| WP4 | Event Services: space, equipment, catering, review/payment, confirmation | 1.2.2, 1.2.3 (Platform 1.1.1–1.1.3) | M2 | Room flow | Valid request reaches confirmation; **booking appears in Admin → Bookings** | Screens done; admin link added in Step 5 |
| WP5 | Classes: calendar, details, sign-up, volunteer registration/scheduling | 1.3.1–1.3.3, 1.9.1 | M3 | Classes flow | Sign-up reaches confirmation; filters and month navigation work | Done (existing) |
| WP6 | **Shuttle**: hub, ride request, trips calendar, driver registration → review → approved, availability | 1.5.1, 1.5.2, 1.9.1 (Platform 1.3) | M3 | Shuttle flow | "As soon as possible" works without a date; **ride appears in Admin → Service requests**; **driver application appears in Admin → Volunteers** and approval updates it; screens show the entered name | Fixed in Step 5 |
| WP7 | Help at Home: request → review → confirmation; volunteer registration → availability | 1.4.1, 1.4.2 | M3 | HAH flow | **Sent request appears in Admin → Service requests** | Screens done; admin link added in Step 5 |
| WP8 | **Donations**: info, anonymous form, known-donor form, confirmation, receipt + download | 1.6.1, 1.6.2 | M4 | Donation flow | Card, expiry, CVC and "Other" amount are validated; **no card number, CVC or anonymous identity is stored**; **gift appears in Admin → Donations** with the right donor type | Fixed in Step 5 |
| WP9 | Mock Admin/staff portal: overview, bookings, requests, volunteers, staff, donations, reports | 1.7.1–1.7.3 | M1–M4 | Admin screens | Status changes persist in the browser; Reset demo data clears them; CSV downloads | Done (existing) |
| WP10 | Test and deployment preparation | 1.8.1, 1.8.2 | M5 | Test report (Step 6), deploy checklist (Step 7) | See definition of done | Steps 6–7 |

## Accessibility, mobile, and states (all packages)

- **Keyboard:** every action is a real `<a>` or `<button>`; forms submit with Enter; Escape closes the modal; focus outline is visible.
- **Mobile:** the Figma frames are 1360 px desktop only. Responsive CSS reflows grids to one column below 900 px; check at 375 px and 768 px.
- **Error states:** browser validation on required fields, plus custom messages for calendar date, card number, expiry, CVC and "Other" amount.
- **Empty states:** admin tables use `U.emptyState`; the calendar shows "Choose a date" until a day is picked.
- **Loading:** none needed; there is no network call.

## Stack

**Plain HTML, CSS, and JavaScript, with no framework or build step.** The prototype is already written this way, it opens straight from a file, and anyone on the team can edit it.

Setup and run:

```bash
git clone https://github.com/TEK-1/CPRE3290-BestCommunityService.git
cd CPRE3290-BestCommunityService
python -m http.server 8080     # then open http://localhost:8080
```

Checks: `node --check assets/js/*.js` (syntax) and the browser checks in Step 6.

## Hosting

| Option | Account | Cost | Needs GitHub? | Notes |
|---|---|---|---|---|
| **GitHub Pages (recommended)** | Repo owner's GitHub account | Free | Yes; the repo already exists | Settings → Pages → deploy from branch `main`, folder `/`. Hash routes mean refreshing an inner page still works. Public repo required on a free plan. |
| Netlify Drop (backup) | Free Netlify account | Free | No | Drag the project folder onto app.netlify.com/drop. |

Do not deploy until Step 7 is approved.

## Definition of done

1. Every package's acceptance check passes in Chrome at 1360 px and 375 px.
2. No console errors on any route; JavaScript passes `node --check`.
3. Shuttle, Help at Home, Event Services, and Donations submissions show up in the matching Admin screen, and Reset demo data removes them.
4. No real card number, CVC, licence number, or anonymous donor identity is written to `localStorage` or `sessionStorage`.
5. Every mocked feature is labeled on screen and in the README "Mock vs. real" table.
6. `docs/Build-Log.md` records the files changed, requirement/WBS IDs, check results, and open issues for each package.
