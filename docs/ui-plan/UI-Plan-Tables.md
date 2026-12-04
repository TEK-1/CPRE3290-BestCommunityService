# Best Community Service ePT — UI Plan Tables

Source: Figma file `s0zAQTnB6R4LArVAYGIVAH` (Team14-BestCommunityService-ePT), re-mapped against the updated `docs/Figma Frame Links.md` (45 links, 43 unique nodes) and the full Figma page inventory.

**Confirmed terminology (sponsor clarification):** the assignment deadline is **Thu, Dec 3, 2026**; **Event Services** is the core service, with **Events (room/space reservation)**, **Catering**, and **Equipment Rental** as sub-services; "Room" is interchangeable shorthand for Event Services; **Home Care** and **Help at Home** are the same core service.

**Inventory:** 46 screen frames + 3 login overlays + 1 annotation. All screens are 1360px wide except the 560px overlays and the 565px annotation. The file has one page (`Page 1`) and one prototype flow starting point (`Home`, `Flow 1`).

**Method / limitation:** `get_metadata`, `get_design_context`, `get_screenshot`, and read-only `use_figma` passes for prototype reactions. Screenshots were generated but could not be visually inspected by this agent (no image-input support), so visual/pixel details are not verified. No Figma edits were made. Document content was treated as information, not instructions.

**Wired vs guessed:** "Wired" means an actual Figma reaction exists (destination or scroll/overlay/close). Anything not in the Wired column is inferred from copy/layout and is marked as missing or guessed.

---

## Tech lead audit

### Read

- `README.md`, `docs/Narrative.md`, `docs/Scope Statement.md`, `docs/Requirements.md`, `docs/WBS.md`, `docs/Milestones.md`, `docs/Risks.md`, `docs/Figma Frame Links.md`.
- Figma page metadata and the full top-level inventory; `get_design_context` for all 43 unique documented frames plus the 3 unlisted screens; prototype reactions for every documented screen/overlay.
- Figma MCP tools available and used: `whoami`, `get_metadata`, `get_design_context`, `get_screenshot`, `use_figma` (read-only), `get_variable_defs`, `create_session`. Also available but not needed for this read-only audit: `generate_figma_design`, `create_new_file`, `upload_assets`, `search_design_system`, `get_libraries`, Code Connect, diagram/FigJam, shader/plugin tools.
- Repository state: docs + `.opencode` only; no application code yet (HEAD `c778d3f`).
- Sponsor clarifications applied: Dec 3, 2026 deadline; Event Services taxonomy; Home Care = Help at Home.

### Missing / unreadable

- No application code, package manifest, build config, or tests in the repo.
- No named hosting platform, deployment target, or CI/CD setup anywhere in the docs. Recommendation for the prototype: Vercel, or GitHub Pages for a zero-cost static build.
- No chosen tech stack, framework, database, auth provider, or API/data model.
- No payment/donation provider or API contract; payments are sample/prototype only.
- No admin/staff employee portal, role management, booking/volunteer assignment, or reports, although the Scope and Requirements call for six roles and administrative reporting.
- No mobile/tablet frames, even though the Scope requires desktop and mobile browsers.
- No empty, loading, or real error states; no payment-failure/retry states.
- No accessibility annotations (alt text, heading order, focus order, keyboard, error announcements).
- Three screens are absent from the index, and the index has a wrong Equipment link and a duplicate Booking Review link (see index defects below).
- Figma variables are empty (`get_variable_defs` returned `{}`); colors are hardcoded. No shared library is attached.
- Screenshots are unreadable by this agent; visual fidelity is unverified.

### Unclear

- Whether the admin/staff portal and six-role model are in scope for this prototype or deferred.
- Whether payments/donations must be real or may be mocked; the Milestones allow stubs, but the Scope says online payment.
- Whether the prototype must be responsive at this deadline, given the Scope says desktop and mobile but the design is desktop-only.
- Whether package "Submit request" should lead to a review/confirmation step; the buttons exist but are unwired.
- Intended auth flow: the login overlays appear after a 5-second timeout and auto-close rather than guarding the scheduling/availability screens.
- Whether the Shuttle driver registration should go straight to "approved" and whether HAH registration should skip the under-review state; both review sequences look incomplete.
- Whether the class-detail "Sign up" shortcut (straight to confirmation) is intentional; it bypasses the Details and Sign-up form.
- Whether the hardcoded November 2026 calendars are placeholders or the intended prototype month.
- Whether "Inter" is an intentional font; it does not appear in the 43 documented frames, which use Lora + Lato.

### Confirmed clarifications

- **Deadline:** Thu, **Dec 3, 2026** is the working assignment deadline. The Dec 7 start / Feb 12 launch in `Milestones.md` is a hypothetical project-timeline placeholder and is ignored for this build.
- **Event Services taxonomy:** Event Services is a core service. Under it: **Events** (room/space reservation), **Catering**, and **Equipment Rental**. "Room" is interchangeable shorthand for Event Services; frame names keep the "Room" label.
- **Home Care = Help at Home:** same core service. The UI uses "Help at Home."

---

## 1. Screens

All screens share the global header, service nav, and footer, so those are omitted from "Key UI."

| # | Screen (node) | Area | Purpose | Key UI | States shown | Wired interactions | Missing / guessed |
|---|---|---|---|---|---|---|---|
| 1 | Home (12:1564) | Home / Auth | Public landing; all services, packages, how it works | Hero; 6 service/volunteer cards (Room, Classes, Shuttle, Help at Home, Donations, Volunteer); 3 package/bundle cards; 3-step process; ask-team | Default; 2 scroll anchors | Header/nav; service cards -> Room hub, Classes hub, Shuttle hub, Help at Home hub, Donations info, Volunteer Opportunities; service actions -> Room Event space request; 3 package pages; Sign in; Ask the team; 2 scroll-to-section actions | Hover/focus; mobile nav; no admin/staff entry |
| 2 | Sign in (34:842) | Home / Auth | Returning-user auth | Email/password; show-password eye; forgot-password link; browse-services panel; sign-up link | Static 'Both fields are required.' No loading/success/error | Logo/nav; Browse services -> Home; Contact -> Ask the team; Sign up -> Sign up; submit -> Sign in (self) | Real submit destination; auth errors; password reset; post-login redirect/dashboard; sign-out |
| 3 | Sign up (34:939) | Home / Auth | Create account | Name/email/password; show-password; privacy note; sign-in link | Static 'All three fields are required.' No verification/success | Logo/nav; submit -> Sign in; sign-in link -> Sign in; Browse -> Home; Contact -> Ask the team | Email verification/confirmation; validation; terms; role choice |
| 4 | Volunteer Opportunities (88:4983) | Volunteer / Packages | Volunteer landing: teach, drive, help at home | 3 volunteer tracks (Classes, Shuttle, Help at Home) with apply + manage links; review guidance | Default only | Nav; Classes apply -> Classes volunteer registration; Classes manage -> Classes volunteer scheduling; Shuttle apply -> Shuttle driver registration; Shuttle manage -> Shuttle driver availability; HAH apply -> HAH volunteer registration; HAH 'update calendar' -> HAH volunteer registration (miswire) | Correct HAH manage link to availability; review/approval steps; admin/staff assignment |
| 5 | Ask the Team (101:76) | Volunteer / Packages | Contact/enquiry form | Name; email; topic select; optional request ref; message; send; guidance side panel | 'All fields required unless optional'; no success/error | Nav; back -> Home; Contact links | Send message unwired; confirmation; ticket/reference; validation |
| 6 | Coordinated Events Package (88:5099) | Volunteer / Packages | Combined event space + shuttle request | Occasion; guests; event date/times; pickup/drop-off guest counts; organiser contact; access notes; submit | Required markers only | Nav; back -> Home ('Back to combined options' labels Home) | Submit request unwired; review/quote/confirmation; dependent guest-address logic |
| 7 | Class Visit Package (88:5390) | Volunteer / Packages | Combine class + shuttle travel | Class select; session select; pickup; travel type; passengers; contact; access notes; submit | Dependent helper 'Choose a class first'; required markers | Nav; back -> Home | Submit unwired; class->session cascade; review/confirmation |
| 8 | Hosted Gathering Bundle (88:5239) | Volunteer / Packages | Combine room + equipment + catering | Occasion; guests; date/times; equipment needs; meal preferences; dietary needs; contact; notes; submit | Required markers only | Nav; back -> Home | Submit unwired; quote/fee summary; review/confirmation |
| 9 | Classes Service Hub (5:45132) | Classes | Classes landing | Hero; 3 paths (find, teach, schedule); ask team | Default | Nav; find -> read-only calendar; teach -> volunteer registration; schedule -> volunteer scheduling; Ask team | Auth gate for schedule (only 5s overlay later); no admin |
| 10 | Classes Read-only Calendar (5:45211) | Classes | Browse classes by month | Filters (All/Spanish/Painting); month nav; calendar grid; legend; 'Coming up'; selected-class card | Selected date + selected class; read-only note; no empty/loading | Nav; back -> Classes hub; 3 class cards -> 3 class details; selected card -> Details and sign-up | Month prev/next; filters; date selection; empty month; dynamic dates |
| 11 | Classes Details and Sign-up (5:45435) | Classes | Sign up for Painting | Participant fields; accessibility needs; updates checkbox; summary card; confirm | Pre-filled sample data; selected checkbox; no errors | Nav; back -> calendar; confirm -> Sign-up confirmation | Validation; capacity; edit; real input states; email confirmation |
| 12 | Classes Volunteer Registration (5:45537) | Classes | Apply to teach | Name/phone/email; what to teach; qualifications; consent checkbox; submit | Pre-filled sample; selected checkbox; no errors | Nav; back -> Classes hub; submit -> Volunteer application under review | Validation; uploads; review SLA; approval transition |
| 13 | Classes Volunteer Scheduling (5:45636) | Classes | Volunteer-managed class calendar + editor | Editable month calendar; upcoming sessions; session editor (title/date/time/location/notes); save | 'New session - Draft'; editable legend; login overlay after 5s | Nav; back -> Classes hub; Ask team; save -> Volunteer Session Confirmation; timeout -> login overlay | Auth gate on load; conflict detection; delete/publish; timezone |
| 14 | Classes Sign-up Confirmation (5:45860) | Classes | Success for class sign-up | Success banner; class/participant/date/time/location/cost; browse more; before-class notes | Confirmed/success | Nav; back -> Classes hub; browse more -> calendar | Add-to-calendar; cancel/reschedule; email confirmation |
| 15 | Everyday Spanish Details (88:4531) | Classes | Class detail + sign-up entry | About; what to expect; before-you-come; session details; cost; sign up | Sample session; no full/empty | Nav; back -> calendar; Ask team; Sign up -> Sign-up confirmation | Bug: skips sign-up form; capacity/full state; waitlist |
| 16 | Painting Together Details (88:4645) | Classes | Class detail + sign-up entry | About; what to expect; before-you-come; session details; cost; sign up | Sample session; no full/empty | Nav; back -> calendar; Ask team; Sign up -> Sign-up confirmation | Bug: skips sign-up form; capacity/full state; waitlist |
| 17 | Arts & Crafts Circle Details (88:4759) | Classes | Class detail + sign-up entry | About; what to expect; before-you-come; session details; cost; sign up | Sample session; no full/empty | Nav; back -> calendar; Ask team; Sign up -> Sign-up confirmation | Bug: skips sign-up form; no visible H1/title; capacity/full state |
| 18 | Volunteer Session Confirmation (88:4873) | Classes | Submitted class pending approval | Pending banner; class summary; view/edit; 3-step next | Pending approval | Nav; back -> volunteer scheduling; Ask team | View/edit destination; approval notification; publish state |
| 19 | Volunteer Application Under-Review (88:6117) | Classes | Teaching volunteer application status | Pending banner; application summary; return to Classes; 3-step review | Pending review | Nav; return -> Classes hub | Status change/notification; approval -> scheduling |
| 20 | Room Service Hub (5:44413) | Event Services | Event Services hub (Room) landing | Hero/community photo; 3 cards (Event space, Equipment rental, Catering); fee guidance; ask team | Default | Nav; Event space -> Event space request; Equipment -> Equipment rental request; Catering -> Catering request; Ask team | Availability calendar; pricing; auth; admin approval |
| 21 | Room Event Space Request (5:44492) | Event Services | Request an event space | Event type; guests; date calendar; time; room/space needs; contact; access notes; submit | Sample data; selected date; no errors | Nav; back -> Room hub; review/submit -> Booking review and payment | Availability check; validation; quote; capacity rules |
| 22 | Room Equipment Rental Request (5:44707) | Event Services | Request tables/chairs/equipment | Tables/chairs quantities; other equipment; rental window; related booking ref; contact; review | Sample quantities; no errors | Nav; back -> Room hub; review -> Booking review and payment | Inventory/availability; pricing; quantity limits |
| 23 | Room Catering Request (5:44819) | Event Services | Request catering | Event type; guests; date; serving time; meal/refreshments; dietary needs; contact; review | Sample data; no menu/prices | Nav; back -> Room hub; review -> Booking review and payment | Menu/package selection; pricing; dietary guarantees; availability |
| 24 | Room Booking Review and Payment (5:44926) | Event Services | Review combined room/equipment/catering + sample payment | Request summary; sample fee summary; card fields; consent checkbox; pay/confirm | Sample fees; selected checkbox; no payment errors | Nav; back -> Room hub; edit -> Equipment rental request; pay/confirm -> Booking confirmation | Real payment; fee rules; edit all; validation; failure/retry |
| 25 | Room Booking Confirmation (5:45047) | Event Services | Booking + payment success (sample) | Confirmation banner; booking ref; date/time; guests/equipment/catering; paid total; next steps | Confirmed/sample paid | Nav; back -> Room hub | Receipt download/email; cancel/reschedule; real payment status |
| 26 | Shuttle Service Hub (5:45945) | Shuttle | Shuttle landing | Hero/photo; 4 cards (On demand, Scheduled trips, Volunteer to drive, Schedule my time); ask team | Default | Nav; ride -> on-demand; trips -> calendar; driver reg; driver availability; Ask team | Auth gating; fares/eligibility; service area |
| 27 | Shuttle Ride-on-demand Request (5:46024) | Shuttle | Request a local ride now or later | Pickup; destination; ride now/date calendar; time; passengers; access notes; contact; submit | Sample addresses; selected date; 'Ride now' note; no errors | Nav; back -> Shuttle hub; submit -> Ride request confirmation | Availability/eligibility; fare; map/address validation; real-time status |
| 28 | Shuttle Scheduled Trips Calendar (5:46244) | Shuttle | Browse scheduled shuttle trips | Read-only month calendar; trip markers; selected trip details; request CTA | Selected trip; read-only; no empty month | Nav; back -> Shuttle hub; select/request trip -> Ride request confirmation | Month nav; filters; empty month; trip details screen |
| 29 | Shuttle Driver Registration (5:46460) | Shuttle | Apply to volunteer as driver | Name/phone/email; experience; licence details; consent; submit | Sample data; selected checkbox; no errors | Nav; back -> Shuttle hub; submit -> Driver application approved | Review/under-review state; validation; document upload; checks; wrong 'approved' jump |
| 30 | Shuttle Driver Availability Calendar (5:46559) | Shuttle | Set driving availability | Editable month calendar; selected days; time window; notes; save | Editable; selected days; login overlay after 5s | Nav; back -> Shuttle hub; save -> Driver availability review confirmation; timeout -> login overlay | Auth gate; conflict detection; recurring availability; timezone |
| 31 | Shuttle Ride Request Confirmation (5:46774) | Shuttle | Ride request received, awaiting review | Pending banner; reference; pickup/destination/time; contact; access note; next steps | Request received/awaiting review | Nav; back -> Shuttle hub | Real confirmation/cancel; driver assignment; email/SMS |
| 32 | Shuttle Driver Availability Review Confirmation (88:5922) | Shuttle | Availability submitted, pending review | Pending banner; driver; selected days; time window; notes; edit availability; next steps | Pending review | Nav; back -> Shuttle hub; edit -> Driver availability calendar; return -> Driver availability calendar | Approval/assignment notification; delete availability |
| 33 | Shuttle Driver Application Approved (88:6488) | Shuttle | Driver application approved | Approved banner; application summary; set availability; next steps | Approved | Nav; return -> Shuttle hub; set availability -> Driver availability calendar | Under-review state before approval; email notification; checks |
| 34 | Help at Home Service Hub (5:46859) | Help at Home | Help at Home landing | Hero/photo; 3 cards (Get help, Volunteer, Set availability); free guidance; ask team | Default | Nav; request -> Request cleaning; volunteer -> Volunteer registration; availability -> Volunteer availability calendar; Ask team | Eligibility; service area; safeguarding |
| 35 | Help at Home Volunteer Registration (5:46938) | Help at Home | Apply to help at home | Name/phone/email; experience; qualifications; consent; submit | Sample data; selected checkbox; no errors | Nav; back -> HAH hub; submit -> Volunteer availability calendar (skips review) | Under-review step; validation; uploads; checks; correct sequencing |
| 36 | Help at Home Volunteer Availability Calendar (5:47037) | Help at Home | Set home-help availability | Editable month calendar; selected days; time window; notes; save | Editable; selected days; login overlay after 5s | Nav; back -> HAH hub; save -> Volunteer application under review; timeout -> login overlay | Auth gate; conflict detection; recurring availability; index for review confirmation |
| 37 | Help at Home Request Cleaning (5:47254) | Help at Home | Request free cleaning/practical help | Help type; description; date calendar; time; address; contact; access notes; submit | Sample data; selected date/checkbox; no errors | Nav; back -> HAH hub; submit -> Free request review | Eligibility; safeguarding; availability; validation |
| 38 | Help at Home Free Request Review (5:47481) | Help at Home | Review free help request | Summary (person, support, visit, address, contact, notes); consent; send | Sample summary; selected checkbox | Nav; back -> Request cleaning; send -> Free request confirmation | Edit all fields; validation; safeguarding checks |
| 39 | Help at Home Free Request Confirmation (5:47578) | Help at Home | Free request received | Confirmation banner; reference; help/date/person/contact; cost free; next steps | Request received/sample | Nav; back -> HAH hub | Visit scheduling; volunteer assignment; email/SMS |
| 40 | Help at Home Volunteer Sign-up Review Confirmation (88:5624) | Help at Home | Volunteer application submitted for review | Pending banner; applicant summary; return to volunteering; next steps | Pending review | Nav; back -> HAH hub; return -> Volunteer Opportunities | No incoming link found from registration/availability; likely orphaned |
| 41 | Help at Home Volunteer Application Under Review (88:6373) | Help at Home | Volunteer application under review status | Pending banner; application summary; return to HAH; 3-step review | Pending review | Nav; back -> HAH hub | Status change/notification; acceptance -> assignment |
| 42 | Donations Information and Donor Choice (5:47668) | Donations | Donation landing; choose anonymous or registered | Hero; 2 cards (anonymous, registered); guidance; ask team | Default | Nav; anonymous -> Anonymous form; registered -> Registered form; Ask team | Impact content; amount presets; sign-in for registered |
| 43 | Donations Anonymous Donation Form (5:47739) | Donations | Anonymous one-time card donation | Amount presets/other; card fields; summary; donate | Sample $25; selected option; no payment errors | Nav; back -> Donations info; donate -> Anonymous payment confirmation | Real payment; validation; failure/retry; no receipt (by design) |
| 44 | Donations Registered Donor Form (5:47853) | Donations | Registered donor one-time donation | Donor details; amount; card fields; consent; summary; donate | Sample data; selected checkbox; no errors | Nav; back -> Donations info; donate -> Registered donor receipt | Sign-in step; validation; real payment; tax receipt rules |
| 45 | Donations Anonymous Payment Confirmation (5:47982) | Donations | Anonymous payment confirmation | Confirmation banner; amount; card ending; date; payment ref; privacy note | Sample confirmation | Nav; back -> Donations info | Real payment; retry; no email (by design) |
| 46 | Donations Registered Donor Receipt (5:48067) | Donations | Registered donor receipt | Receipt banner; receipt no.; donor/email; date; amount; payment; download sample receipt | Sample confirmation | Nav; back -> Donations info; no download reaction detected | Download/email receipt wired; tax wording; real payment |

### Overlays, annotation, and index defects

| Type | Screen | Node | Status | Notes |
|---|---|---|---|---|
| Screen | Room Equipment Rental Request | 5:44707 | UNLISTED | Doc labels 5:44819 as Equipment Request, but 5:44819 is Catering. Actual equipment screen is 5:44707. |
| Screen | Shuttle Driver Availability Review Confirmation | 88:5922 | UNLISTED | Present in file, absent from docs/Figma Frame Links.md. |
| Screen | Shuttle Driver Application Approved | 88:6488 | UNLISTED | Present in file, absent from docs/Figma Frame Links.md. |
| Overlay | Volunteer scheduling - Login required - 5-second notice | 167:2 | UNLISTED | Auto-closes after 5s via AFTER_TIMEOUT -> CLOSE; opened by Classes Volunteer Scheduling. |
| Overlay | Driver availability - Login required - 5-second notice | 189:2 | UNLISTED | Auto-closes after 5s; opened by Shuttle Driver Availability. |
| Overlay | Help at Home availability - Login required - 5-second notice | 189:9 | UNLISTED | Auto-closes after 5s; opened by HAH Volunteer Availability. |
| Annotation | Transition (10 sec) - Classes to combined services | 210:2 | UNLISTED | Presentation annotation, not a screen. |
| Index defect | Duplicate link: Booking review and payment | 5:44926 | DUPLICATE | Listed twice in Figma Frame Links.md (lines 97-103). |
| Index defect | Duplicate label: Equipment Request and Catering Request both point to 5:44819 | 5:44819 | WRONG NODE | Equipment link must point to 5:44707. |

## 2. Shared components

| Component | Description |
|---|---|
| Global shell | Site header with logo + 2-line wordmark; 6 nav items (Event Services, Classes, Shuttle, Help at Home, Donations, Sign in); header CTA; footer (Contact the team, Accessibility, Privacy) |
| Prototype chrome | macOS-like browser controls, fake address/status text, 'PROTOTYPE - SPONSOR APPROVAL REQUIRED BEFORE DEVELOPMENT' strip. Presentation-only; do not build |
| Service hub pattern | Hero/photo + intro + 3-4 service option cards + 'Ask the team' guidance panel; used by Room, Classes, Shuttle, Help at Home, Donations, Volunteer |
| Package/bundle layout | Request form + right-hand 'In your request' summary panel + 'Before confirmation' note; used by Coordinated Events, Class Visit, Hosted Gathering |
| Review + payment layout | Request summary + sample fee summary + card fields + consent + pay/confirm; Room Booking Review and Payment |
| Confirmation layout | Status banner + reference + summary rows + next-step sequence; used by all confirmations/receipts |
| Donation amount selector | Preset $10/$25/$50 + 'Other amount' radio/choice group + card form; anonymous and registered variants |
| Receipt | Illustrative receipt block with receipt number, donor, email, date, amount, payment; registered donor only |
| Calendar | Read-only and editable variants; month heading, prev/next controls, weekday labels, date grid, legend, selected-date/time-window panel |
| Status patterns | Success/approved (check/circle-check), pending/review (clock), info callout; green success surface and warm pending surface |
| Overlay | 560px 'Login required - 5-second notice' modal; auto-closes after timeout |
| Forms | Label + required marker + helper text; input, select with chevron, textarea, checkbox, radio/choice group; inline required-field hints. Controls are drawn as layers, not real input/select elements |

## 3. Colors

| Token | Value | Use |
|---|---|---|
| Page background | #EDF5E8 | Global page/canvas |
| Header gradient | #FFC987 -> #FFE07A -> #FFF5BD at 165.41deg | Site header band |
| Ink / dark green | #193F32 | Headings, strong text |
| Body text | #352F29 | Default copy |
| Secondary text | #69645D | Helper/meta copy |
| Tertiary text | #827E74 | Quiet labels |
| Primary action / link | #A44619 | Buttons, links, accents |
| Soft accent | #F5BF8A | Highlights, fills |
| Warm surfaces | #FFF0DF, #FFEACF, #FFF7ED | Cards, callouts, panels |
| Borders / dividers | #DDDCD3, #B6C1AF, #DBE0D6 | Rules, outlines, muted chips |
| Success surface | #E6F1E4 | Approved/selected availability |
| Success ink | #245A3C | Approved status text |
| Warning ink | #826125 | Pending/review labels |
| Muted green surface | #E3EDDD | Calendar selected/legend fills |
| Transparent | rgba(0,0,0,0) | Icon/background fills |

## 4. Typography

| Family | Weight/style | Use |
|---|---|---|
| Lora | SemiBold | H1/H2, card titles |
| Lora | Regular | Occasional display/body serif |
| Lato | Regular | Body, helper text, nav, calendar |
| Lato | Bold | Buttons, labels, emphasis |

Observed sizes range from 12 to 48 px; the most common are 12, 14, 15, 16, 17, 18, 24, 38 and 48 px. Line heights: normal, 1.15, 1.2, 1.25, 1.5.

## 5. Assets

| Type | Assets |
|---|---|
| Photos | Community photograph; neighbors learning together; included-service photograph (placeholder stock) |
| Brand/illustration | Sun + house + clasped hands logo; extended yellow pixel-gradient rays; house; armchair; utensils |
| Icons | book-open, bus-front, car-front, house-heart, hand-heart, heart-handshake, calendar-check, receipt-text, circle-check, check, info, circle-help, eye, chevron down/left/right, arrow-right, messages-square, clock, clock-3, calendar-plus |
| Notes | Export SVGs from Figma; photos are placeholders. Alt text and licensing are unspecified. |

## 6. User journeys

1. **Home -> Event Services / Classes / Shuttle / Help at Home / Donations hubs** — Wired
2. **Home or Sign in -> Sign up -> Sign in** — Wired; no post-auth destination
3. **Sign in -> Sign in (self)** — Dead end
4. **Classes hub -> Read-only calendar -> class details -> Details and Sign-up -> Sign-up confirmation** — Wired, except class-detail 'Sign up' skips the form and jumps to confirmation
5. **Classes hub / Volunteer Opportunities -> Volunteer registration -> Volunteer application under review -> (approval) -> Volunteer scheduling** — Wired except approval transition
6. **Classes hub -> Volunteer scheduling -> save session -> Volunteer Session Confirmation** — Wired; login overlay appears only after 5s
7. **Event Services hub (Room) -> Event space / Equipment / Catering request -> Booking review and payment -> Booking confirmation** — Fully wired (sample payment only)
8. **Shuttle hub -> Ride-on-demand request OR Scheduled trips calendar -> Ride request confirmation** — Wired
9. **Shuttle hub / Volunteer Opportunities -> Driver registration -> Driver application approved -> Driver availability -> Driver availability review confirmation** — Wired, but registration jumps straight to approved; two screens unlisted
10. **Help at Home hub -> Request cleaning -> Free request review -> Free request confirmation** — Wired (free, no payment)
11. **Help at Home hub / Volunteer Opportunities -> Volunteer registration -> Volunteer availability -> Volunteer application under review** — Wired, but registration skips review; sign-up review confirmation is orphaned
12. **Donations -> Anonymous donation form -> Anonymous payment confirmation** — Wired (sample payment)
13. **Donations -> Registered donor form -> Registered donor receipt** — Wired (sample payment); no sign-in step
14. **Footer/Contact -> Ask the team -> Send message** — Send not wired
15. **Home -> Coordinated Events / Class Visit / Hosted Gathering -> Submit request** — Forms exist; submit/review/confirmation not wired

## 7. Gaps

1. No mobile/tablet layouts. All 46 screens are fixed at 1360px wide; Scope requires desktop and mobile browsers, but there is no mobile nav, stacked form, or mobile calendar.
2. Figma Frame Links.md has index defects: 5:44926 is listed twice; 5:44819 is labelled both Equipment Request and Catering Request; the actual Equipment screen is 5:44707.
3. Three screens are unlisted: Room Equipment Rental Request (5:44707), Shuttle Driver Availability Review Confirmation (88:5922), Shuttle Driver Application Approved (88:6488).
4. No admin/staff/full-time/part-time employee portal, no role management, no booking/volunteer assignment tools, and no reports, although Scope/Requirements call for six roles and administrative reporting.
5. No loading states anywhere.
6. No empty states: empty calendar month, no sessions, no trips, no volunteer availability, no search/filter results.
7. No real error states: only static 'required' hints; no field-level errors, server errors, payment failures, 404/500, or retry states.
8. Auth flow dead ends: Sign-in submit self-links; no post-login/dashboard, password reset, email verification, sign-out, or account/profile screen.
9. Package submits unwired: Coordinated Events, Class Visit and Hosted Gathering have 'Submit request' buttons but no review, quote or confirmation destination.
10. Ask-Team 'Send message' is unwired; no enquiry confirmation or error handling.
11. Class-detail 'Sign up' bypasses the form and goes directly to confirmation (Everyday Spanish, Painting Together, Arts & Crafts Circle).
12. Arts & Crafts Circle details has no visible page H1/title; the first text is the description.
13. Volunteer Opportunities 'Set home-help availability' goes to HAH registration, not the availability calendar.
14. HAH volunteer registration submit goes to availability and skips the under-review state; no incoming link was found for the HAH volunteer sign-up review confirmation (88:5624).
15. Shuttle driver registration submit goes straight to 'Driver application approved'; there is no under-review state for shuttle drivers.
16. Prototype artifacts baked into UI: browser chrome, fake address/status text, and sponsor-approval strip.
17. Demo data is baked into forms (Jamie Taylor, Alex Morgan, phone/email, addresses, notes) instead of placeholders or empty states.
18. Auth gating is simulated by 5-second AFTER_TIMEOUT overlays that auto-close; there is no click-triggered login or route guard.
19. Calendars are hard-coded to November 2026; month prev/next, class filters, and date selection are unwired.
20. No documented hover, focus, pressed, disabled, or selected states beyond calendar legend and checkboxes.
21. No accessibility annotations: alt text, heading order, focus order, keyboard behavior, error announcements, reduced-motion behavior.
22. No payment/donation provider, API contract, or real receipt/email delivery is specified; all payments are marked sample/prototype only.
23. No Figma variables or shared library: get_variable_defs returned {} and colors are hardcoded hex values.
24. Screenshots were generated but could not be visually inspected by this agent (no image input support), so pixel-level fidelity is unverified.
25. Scope Statement says hosting and payment provider specifications are 'elaborated in this document', but no provider, stack, repository, or hosting target is actually named.

## 8. Figma index status

- `docs/Figma Frame Links.md` currently has **45 links / 43 unique nodes**.
- **46 screens** exist, so the index covers 43 of 46. The three missed screens are listed above.
- The "Equipment Request" link points to `5:44819`, which is the **Catering Request**; the real Equipment screen is `5:44707`.
- "Booking review and payment" (`5:44926`) is linked twice.
- The doc labels some frames differently from the Figma layer names (e.g., "Classes - Read Only Calendar...", "Events (Room)", "Combo · Class Visit Plan"). This is labeling only; "Room" is confirmed shorthand for Event Services.

---

Generated from a read-only Figma audit on 2026-12-03. No Figma edits or deployments were made.
