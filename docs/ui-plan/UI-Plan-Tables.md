# Best Community Service ePT — UI Plan Tables

Source: Figma file `s0zAQTnB6R4LArVAYGIVAH` (Team14-BestCommunityService-ePT), mapped from the 19 frames linked in `docs/Figma Frame Links.md`.
The file contains 46 screen frames + 3 login overlays; only 19 are indexed.

Method: `get_design_context`, `get_metadata`, `get_screenshot`, and a read-only Figma Plugin API pass for prototype reactions. Screenshots could not be visually inspected by the agent (image input unsupported), so visual/pixel details are not verified. No Figma edits were made.

## Screens

All screens share the global header, service nav, and footer, so those are omitted from "Key UI." "Wired" = an actual Figma reaction exists; "Guessed/missing" = not shown in Figma.

| # | Screen (node) | Size | Purpose | Key UI | States shown | Interactions |
|---|---|---|---|---|---|---|
| 1 | Home (12:1564) | 1360×2428 | Public landing; all services, packages, how it works | Hero, 5 service cards, volunteer CTA, 3 package cards, 3-step process, ask-team | Default; 2 scroll anchors | **Wired:** nav + 5 service hubs, 3 package pages, Volunteer, Sign in, Ask team, 2 scroll-to-section actions. **Missing:** hover/focus, mobile menu |
| 2 | Sign in (34:842) | 1360×1061 | Returning-user auth | Email/password, show-password, forgot link, browse-services panel | Static "Both fields are required." No loading/success | **Wired:** logo→Home, nav, Browse→Home, Contact→Ask team, Sign up→Sign up, submit→Sign in (self). **Missing:** real submit destination, auth errors, reset, post-login redirect |
| 3 | Sign up (34:939) | 1360×1162 | Create account | Name/email/password, show-password, privacy note, sign-in link | Static "All three fields are required." No success/verification | **Wired:** logo→Home, nav, submit→Sign in, sign-in link→Sign in, Browse→Home, Contact→Ask team. **Missing:** verification/confirmation, validation, terms |
| 4 | Volunteer Opportunities (88:4983) | 1360×1210 | Volunteer landing: teach, drive, help at home | 3 volunteer tracks with apply + manage links | Default only | **Wired:** nav; apply→Classes registration, Shuttle driver registration, Help at Home registration; manage→Classes scheduling, Shuttle availability, Help at Home registration. **Suspected miswire:** "Set home-help availability" goes to registration |
| 5 | Ask the Team (101:76) | 1360×1221 | Contact/enquiry form | Name, email, topic select, optional request ref, message, send; side guidance | "All fields required unless optional"; no success/error | **Wired:** nav, back→Home, Contact link. **Missing:** Send message is not wired; no confirmation |
| 6 | Coordinated Events Package (88:5099) | 1360×1453 | Combined event space + shuttle request | Event details, guest counts, date/times, pickup/drop-off, organiser contact, access notes | Required markers only | **Wired:** nav, back→Home. **Missing:** submit, back-to-combined-options; no review/confirmation |
| 7 | Class Visit Package (88:5390) | 1360×1478 | Combine class + shuttle travel | Class select, session select, pickup, travel type, passengers, contact, access notes | Dependent helper "Choose a class first" | **Wired:** nav, back→Home. **Missing:** submit, class→session cascade, review/confirmation |
| 8 | Hosted Gathering Bundle (88:5239) | 1360×1555 | Combine room + equipment + catering | Occasion, guests, date/times, equipment, catering/dietary, contact, notes | Required markers only | **Wired:** nav, back→Home. **Missing:** submit, quote/fee review, confirmation |
| 9 | Classes Service Hub (5:45132) | 1360×1060 | Classes landing | Hero, 3 paths: find, teach, schedule; ask team | Default | **Wired:** nav; find→calendar, teach→volunteer registration, schedule→volunteer scheduling, Ask team. **Missing:** auth gating for schedule |
| 10 | Classes Read-only Calendar (5:45211) | 1360×1253 | Browse classes by month | Filters (All/Spanish/Painting), month nav, calendar, legend, "Coming up," selected-class card | Selected date + selected class; read-only note. No empty/loading | **Wired:** nav, back→Classes hub, 3 class cards→3 details, selected card→Details and sign-up. **Missing:** month prev/next, filters, date selection, empty month |
| 11 | Classes Details and Sign-up (5:45435) | 1360×1092 | Sign up for Painting | Participant fields, accessibility, updates checkbox, summary card, confirm | Pre-filled sample data; selected checkbox; no errors | **Wired:** nav, back→calendar, confirm→Sign-up confirmation. **Missing:** validation, capacity, edit, real input states |
| 12 | Classes Volunteer Registration (5:45537) | 1360×1229 | Apply to teach | Name/phone/email, what to teach, qualifications, consent, submit | Pre-filled sample; selected checkbox; no errors | **Wired:** nav, back→Classes hub, submit→Under review. **Missing:** validation, uploads, review SLA |
| 13 | Classes Volunteer Scheduling (5:45636) | 1360×1249 | Volunteer-managed class calendar + editor | Editable month calendar, upcoming sessions, session editor (title/date/time/location/notes), save | "New session · Draft"; editable legend; **login overlay after 5 s** | **Wired:** nav, back→Classes hub, Ask team, save→Session confirmation, timeout→login notice overlay. **Missing:** auth gate on load, conflict detection, delete/publish |
| 14 | Classes Sign-up Confirmation (5:45860) | 1360×1060 | Success for class sign-up | Success banner, class/participant/date/time/location/cost, browse more, before-class notes | Confirmed/success | **Wired:** nav, back→Classes hub, browse more→calendar. **Missing:** add-to-calendar, cancel/reschedule, email confirmation |
| 15 | Everyday Spanish Details (88:4531) | 1360×1060 | Class detail + sign-up entry | About, what to expect, before-you-come, session details, cost, sign up | Sample session; no full/empty | **Wired:** nav, back→calendar (2), Ask team, sign up→**Sign-up confirmation**. **Bug:** skips the sign-up form |
| 16 | Painting Together Details (88:4645) | 1360×1060 | Class detail + sign-up entry | Same pattern as Spanish | Sample session | **Wired:** same as Spanish, including sign up→confirmation. **Bug:** skips form |
| 17 | Arts & Crafts Circle Details (88:4759) | 1360×1060 | Class detail + sign-up entry | Same pattern | Sample session | **Wired:** same as Spanish, including sign up→confirmation. **Bug:** skips form; **no visible H1/title** |
| 18 | Volunteer Session Confirmation (88:4873) | 1360×1060 | Submitted class pending approval | Pending banner, class summary, view/edit, 3-step next | Pending approval | **Wired:** nav, back→volunteer scheduling, Ask team. **Missing:** view/edit destination, approval notification |
| 19 | Volunteer Application Under-Review (88:6117) | 1360×1060 | Teaching volunteer application status | Pending banner, application summary, return to Classes, 3-step review | Pending review; classes pending | **Wired:** nav, return→Classes hub. **Missing:** status change/notification |

## Shared components

| Component | Description |
|---|---|
| Global shell | Site header with logo + 2-line wordmark, 6 nav items (Event Services, Classes, Shuttle, Help at Home, Donations, Sign in), header CTA, footer (`Contact the team`, `Accessibility`, `Privacy`) |
| Prototype chrome | macOS-like browser controls, fake address/status text, "PROTOTYPE · SPONSOR APPROVAL REQUIRED BEFORE DEVELOPMENT" strip. Presentation-only; do not build |
| Navigation | Breadcrumb/back link; eyebrow (`Best Community Service / <area>`); page title + intro |
| Buttons/links | Primary rust fill, secondary/outline, text + arrow link, pill/status chip |
| Cards | Service option, package option, numbered step, class card, selected-class/summary card |
| Forms | Label + required marker + helper text; input, select with chevron, textarea, checkbox; inline required-field hints. Controls are drawn as layers, not real `<input>`/`<select>` elements |
| Calendar | Read-only and editable variants; month heading, prev/next controls, weekday labels, date grid, legend, selected-date panel |
| Status patterns | Success/confirmation (check), pending/review (clock), info callout |
| Overlay | 560px "Login required · 5-second notice," auto-closes after a timeout |

## Colors

| Token | Value | Use |
|---|---|---|
| Page background | `#EDF5E8` | Global page/canvas |
| Header gradient | `#FFC987` → `#FFE07A` → `#FFF5BD` at 165.41° | Site header band |
| Ink / dark green | `#193F32` | Headings, strong text |
| Body text | `#352F29` | Default copy |
| Secondary text | `#69645D` | Helper/meta copy |
| Tertiary text | `#827E74` | Quiet labels |
| Primary action / link | `#A44619` | Buttons, links, accents |
| Soft accent | `#F5BF8A` | Highlights, fills |
| Warm surfaces | `#FFF0DF`, `#FFEACF`, `#FFF7ED` | Cards, callouts, panels |
| Borders / dividers | `#DDDCD3`, `#B6C1AF`, `#DBE0D6` | Rules, outlines, muted chips |

## Typography

| Family | Weight/style | Use |
|---|---|---|
| Lora | SemiBold | H1/H2, card titles |
| Lora | Regular | Occasional display/body serif |
| Lato | Regular | Body, helper text, nav |
| Lato | Bold | Buttons, labels, emphasis |
| Inter | Regular | Appears in some package/detail form nodes; confirm whether intentional or fallback |

Observed sizes: 12, 14, 15, 16, 17, 18, 19, 22, 24, 28, 32, 36, 38, 40, 44, 48 px.
Line heights: normal, 1.15, 1.2, 1.25, 1.5.

## Assets

| Type | Assets |
|---|---|
| Photos | Neighbors learning together, included-service photograph, community photograph (placeholder stock) |
| Brand/illustration | Sun + house + clasped hands logo, sunlight rays, house |
| Icons | book-open, bus-front, house-heart, heart-handshake, hand-heart, check, info, circle-help, eye, chevron down/left/right, arrow-right, messages-square, clock, clock-3, calendar-plus |

Export SVGs from Figma; photos are placeholders. Alt text and licensing are unspecified.

## User journeys

| # | Journey | Status / gap |
|---|---|---|
| 1 | Home → Room/Classes/Shuttle/Help at Home/Donations hub | Wired |
| 2 | Sign in or Home → Sign up → Sign in | Wired, but no post-auth destination |
| 3 | Sign in → Sign in (self) | Dead end |
| 4 | Classes hub → Read-only calendar → class details → Details and Sign-up → confirmation | Mostly wired; class-detail "Sign up" jumps straight to confirmation |
| 5 | Volunteer Opportunities/Classes hub → Volunteer registration → Under review → (approval) → Volunteer scheduling | Wired except approval transition |
| 6 | Classes hub → Volunteer scheduling → edit session → Volunteer Session Confirmation | Wired; login overlay appears after 5 seconds rather than on entry |
| 7 | Home → Class Visit / Hosted Gathering / Coordinated Events → submit | Forms exist; submit/review/confirmation not wired |
| 8 | Footer/Contact → Ask team → send | Send not wired |
| 9 | Volunteer Opportunities → Shuttle driver registration → availability | Wired; screens unlisted |
| 10 | Volunteer Opportunities → Help at Home registration → availability | Wired; "availability" link suspected miswired to registration |
| 11 | Home/Donations → donor choice → anonymous or registered form → confirmation/receipt | Wired; screens unlisted |
| 12 | Home/Event Services → Room hub → request(s) → review/payment → confirmation | Wired; screens unlisted |
| 13 | Shuttle/Help at Home hub → request → review → confirmation | Wired; screens unlisted |

## Unlisted screens present in the file

These are not linked in `docs/Figma Frame Links.md`.

| Area | Screen | Node |
|---|---|---|
| Room | Room · Service hub | 5:44413 |
| Room | Room · Event space request | 5:44492 |
| Room | Room · Equipment rental request | 5:44707 |
| Room | Room · Catering request | 5:44819 |
| Room | Room · Booking review and payment | 5:44926 |
| Room | Room · Booking confirmation | 5:45047 |
| Shuttle | Shuttle · Service hub | 5:45945 |
| Shuttle | Shuttle · Ride-on-demand request | 5:46024 |
| Shuttle | Shuttle · Scheduled trips calendar | 5:46244 |
| Shuttle | Shuttle · Driver registration and qualifications | 5:46460 |
| Shuttle | Shuttle · Driver availability calendar | 5:46559 |
| Shuttle | Shuttle · Ride request confirmation | 5:46774 |
| Shuttle | Shuttle · Driver availability review confirmation | 88:5922 |
| Shuttle | Shuttle · Driver application approved | 88:6488 |
| Help at Home | Help at Home · Service hub | 5:46859 |
| Help at Home | Help at Home · Volunteer registration and qualifications | 5:46938 |
| Help at Home | Help at Home · Volunteer availability calendar | 5:47037 |
| Help at Home | Help at Home · Request cleaning and practical help | 5:47254 |
| Help at Home | Help at Home · Free request review | 5:47481 |
| Help at Home | Help at Home · Free request confirmation | 5:47578 |
| Help at Home | Help at Home · Volunteer application under review | 88:6373 |
| Help at Home | Help at Home · Volunteer sign-up review confirmation | 88:5624 |
| Donations | Donations · Information and donor choice | 5:47668 |
| Donations | Donations · Anonymous donation form | 5:47739 |
| Donations | Donations · Registered donor form | 5:47853 |
| Donations | Donations · Anonymous payment confirmation | 5:47982 |
| Donations | Donations · Registered donor receipt | 5:48067 |
| Overlay | Volunteer scheduling · Login required · 5-second notice | 167:2 |
| Overlay | Driver availability · Login required · 5-second notice | 189:2 |
| Overlay | Help at Home availability · Login required · 5-second notice | 189:9 |

## Gaps

1. No mobile/tablet layouts. Every screen is fixed at 1360px wide; no responsive breakpoints, mobile nav, stacked forms, or mobile calendar.
2. Frame index is stale. Only 19 of 46 screens are linked.
3. Room, Shuttle, Help at Home, Donations, most confirmations, and all login overlays are missing from the index (see table above).
4. No loading states anywhere.
5. No empty states: empty calendar month, no sessions, no volunteer availability, no search results.
6. No real error states: only static "required" hints; no field-level errors, server errors, payment failures, 404/500, or retry states.
7. Auth flow dead ends: Sign-in submit self-links; no post-login/dashboard, password reset, email verification, sign-out, or account/profile screen.
8. Package submits unwired: no package review, fee/quote summary, or confirmation.
9. Ask-Team submit unwired: no enquiry confirmation or error handling.
10. Class-detail "Sign up" bypasses the form and goes directly to confirmation (Spanish, Painting, Arts & Crafts).
11. Arts & Crafts details has no visible page title; the first text is the description.
12. Suspected miswire: "Set home-help availability" goes to volunteer registration instead of the availability calendar.
13. Naming inconsistency: header says "Event Services," frames say "Room," docs say "Events (Room)."
14. Prototype artifacts baked into UI: browser chrome, fake address/status, and sponsor-approval strip.
15. Demo data is baked into forms (Jamie Taylor, Alex Morgan, phone/email, notes) instead of placeholders or empty states.
16. Prototype coverage is shallow: one flow starting point (Home, "Flow 1"); 424 reactions are mostly repeated global nav. Login overlays use AFTER_TIMEOUT 5 s and auto-close, not click-triggered auth.
17. No documented hover, focus, pressed, disabled, or selected states beyond the calendar legend and checkbox.
18. No accessibility annotations: alt text, heading order, focus order, keyboard behavior, error announcements, reduced-motion behavior.
19. Calendar is hard-coded to November 2026; month prev/next controls have no reactions.
20. No payment/donation screens in the indexed scope, although Home links to donations and the Room flow includes review/payment screens.
