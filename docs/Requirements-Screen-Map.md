# Requirements → Screen Map

Source of truth for **what is in scope** is `docs/Scope Statement.md`; source of truth for **how it looks** is the Figma file. `docs/Requirements.md` has no requirement IDs, so every `P-` ID below is **proposed**.

**Prototype mode:** static, browser-only. There is **no login system, database, payment processor, email/SMS sender, map, or other outside service**. All data is fake demo data; all persistence is browser `localStorage`; all "sends", "payments", "approvals", and "notifications" are simulated.

**Mode legend**

| Mode | Meaning |
|---|---|
| `REAL` | Browser-only behavior: render, navigate, validate, filter, select, compute totals, local UI state. |
| `MOCKED` | Simulated service: fake auth, fake data, fake payment, fake notification, fake approval. |
| `MISSING` | Required by scope/WBS but no screen exists. |
| `OUT` | Excluded by scope or by the prototype constraint unless the sponsor approves. |
| `BLOCKED` | Needs a sponsor decision before build. |

**Taxonomy used:** Event Services = Events (room/space reservation), Equipment Rental, Catering; Classes; Help at Home (Home Care); Shuttle; Donations. Seven service areas.

**Admin decision applied:** the mock **Admin/staff portal is in scope** and is reachable from the Sign in page. It is UI-only and uses mock local data.

## Requirement → screen table

| Requirement ID | Screen | Expected behavior | WBS ID | Acceptance check |
|---|---|---|---|---|
| P-R1.1 | Home | **REAL** Render hero, all service cards, packages, and steps; nav and scroll anchors work. | 1.1.1 | All 7 service areas reachable in ≤2 clicks; every nav link resolves. |
| P-R1.2 | Event Services hub; Classes hub; Shuttle hub; Help at Home hub; Donations hub | **REAL** Each hub renders and links to its sub-services. | 1.2, 1.3, 1.4, 1.5, 1.6 | Each hub loads; each card reaches its screen. |
| P-R1.3 | Ask the Team | **MOCKED** Validate the form; Send shows a local confirmation only. | 1.1.2 | Required fields validated; confirmation displays; no email sent. |
| P-R1.4 | Home; Ask the Team | **REAL** Mission, services, contact, and hours content; no dedicated organization page. | 1.1.2 | Content visible; sponsor-approved copy. |
| P-R1.5 | Coordinated Events; Class Visit; Hosted Gathering | **MOCKED** Validate forms; Submit shows a sample confirmation; no admin record is created. | 1.2.2, 1.2.3 | Valid submit reaches confirmation; invalid submit shows field errors. |
| P-R1.6 | Volunteer Opportunities | **REAL** Three tracks with apply/manage links. | 1.9.1 | Each track reachable; Help at Home manage link goes to availability. |
| P-R1.7 | All screens | **REAL** Responsive desktop/mobile layout built from the 1360px design. | 1.1.1 | Desktop and mobile render; no horizontal overflow. |
| P-R1.8 | Sign in; Sign up | **MOCKED** Static auth screens; submit navigates locally; no real session or credential check. | 1.7 | Screens render; no real auth; demo role access works. |
| P-R2.1 | Hubs and forms | **REAL** Fee-based vs free labels match Figma. | 1.2 | Event Services shows fee-based; Help at Home shows free. |
| P-R2.2 | Room Booking Review; Help at Home Free Request Review | **MOCKED** Sample fee summary and total; free path shows $0. | 1.2.2 | Totals render from sample data; no real pricing engine. |
| P-R2.3 | Room Booking Review; Donation forms | **MOCKED** Card fields validate; no charge; confirmation displays. | 1.2.2, 1.6.2 | Submit reaches confirmation; no processor call. |
| P-R2.4 | Admin → Reports; Admin → Donations | **MOCKED** Revenue/fee/donation totals computed from demo data. | 1.7.2 | Totals render; no real ledger. |
| P-R2.5 | Admin → Overview | **MOCKED** New requests appear in a demo activity queue. | 1.2.2, 1.4.2, 1.5.2 | Queue renders from demo data; no email is sent. |
| P-R3.1 | Classes Service Hub | **REAL** Find, teach, and schedule links. | 1.3 | All three links resolve. |
| P-R3.2 | Classes Read-only Calendar | **REAL** Month grid, filters, class cards, selected state. | 1.3 | Cards open details; filter and month navigation work. |
| P-R3.3 | Everyday Spanish Details | **REAL** Class info and Sign up CTA. | 1.3.1 | Details render; CTA goes to the sign-up form. |
| P-R3.4 | Arts & Crafts Circle Details | **REAL** Class info and Sign up CTA; visible page title. | 1.3.2 | Details render; H1 present; CTA goes to form. |
| P-R3.5 | Painting Together Details | **REAL** Class info and Sign up CTA. | 1.3.3 | Details render; CTA goes to the form. |
| P-R3.6 | Classes Details and Sign-up | **REAL form / MOCKED submit** Validate; submit → confirmation. | 1.3.1–1.3.3 | Required fields enforced; confirmation matches entered sample. |
| P-R3.7 | Classes Sign-up Confirmation | **REAL** Success summary from the submitted sample. | 1.3 | Summary matches submitted sample. |
| P-R3.8 | Classes Volunteer Registration | **REAL form / MOCKED submit** Validate; submit → under review. | 1.9.1 | Required fields; under-review screen reached. |
| P-R3.9 | Classes Volunteer Application Under-Review | **REAL** Pending status and summary. | 1.9.1 | Pending label and summary render. |
| P-R3.10 | Classes Volunteer Scheduling | **REAL UI / MOCKED persistence** Edit and save a session; show confirmation. | 1.2 | Save reaches confirmation; data survives reload via localStorage. |
| P-R3.11 | Volunteer Session Confirmation | **REAL** Pending session summary. | 1.2 | Summary renders. |
| P-R3.12 | Login overlay (167:2) | **MOCKED** Five-second overlay; no real gate. | 1.2 | Overlay appears and auto-closes; no auth. |
| P-R4.1 | Event Services hub (Room) | **REAL** Three sub-service cards. | 1.2 | Cards reach space, equipment, and catering. |
| P-R4.2 | Room Event Space Request | **REAL form / MOCKED submit** Validate; review → confirmation. | 1.2.2 | Required fields; review and confirmation reachable. |
| P-R4.3 | Room Equipment Rental Request | **REAL form / MOCKED submit** Validate; review. | 1.2.3 | Required fields; review reachable. |
| P-R4.4 | Room Catering Request | **REAL form / MOCKED submit** Validate; review. | 1.2.3 | Required fields; review reachable. |
| P-R4.5 | Room Booking Review and Payment | **MOCKED payment** Fee summary; sample card fields; confirm. | 1.2.2 | Summary and confirm render; no charge. |
| P-R4.6 | Room Booking Confirmation | **REAL** Reference and booking summary. | 1.2.2 | Reference and summary render. |
| P-R4.7 | Room request date calendar | **PARTIAL** Date picker exists; no live availability service. | 1.1.1–1.1.3 | Calendar renders; availability is simulated. |
| P-R4.8 | Admin → Bookings | **MOCKED** Demo booking list with approve/decline state. | 1.1.1–1.1.3 | Admin can change status locally; no server. |
| P-R4.9 | Home; Event Services hub | **PARTIAL** Event types named in copy; no separate event-type info pages. | 1.2.1 | Wedding/funeral/meeting copy visible; dedicated pages deferred. |
| P-R5.1 | Volunteer Opportunities | **REAL** Tracks with apply/manage. | 1.9.1 | Links resolve. |
| P-R5.2 | Shuttle Driver Registration | **REAL form / MOCKED submit** Validate; submit → under review. | 1.3 | Required fields; under-review screen reached. |
| P-R5.3 | Shuttle Driver Availability | **REAL UI / MOCKED persistence** Select days; save → review. | 1.3 | Save reaches review confirmation. |
| P-R5.4 | Help at Home Volunteer Registration | **REAL form / MOCKED submit** Validate; submit → availability. | 1.4 | Required fields; next step reached. |
| P-R5.5 | Help at Home Volunteer Availability | **REAL UI / MOCKED persistence** Select days; save → under review. | 1.4 | Save reaches under-review. |
| P-R5.6 | Under-review/approved screens | **MOCKED** Status is static/sample; no real approval. | 1.9.1, 1.3, 1.4 | Status labels render; no real workflow. |
| P-R5.7 | Admin → Volunteers | **MOCKED** Local volunteer list with approve/decline state. | 1.7.1 | Admin can view/update demo volunteers. |
| P-R5.8 | Admin → Service Requests | **MOCKED** Local request queue for shuttle and Help at Home. | 1.7.2 | Admin can view/update demo request status. |
| P-R5.9 | Admin → Staff | **MOCKED** Local full-time/part-time employee list. | 1.7.3 | Admin can view demo employees. |
| P-R5.10 | Admin → Staff | **MOCKED** Demo staff schedule. | 1.7 | Schedule renders; edits are local only. |
| P-R5.11 | Admin → Reports | **MOCKED** Reports for bookings, fees, donations, and volunteer hours from demo data. | 1.7 | Totals and tables render; CSV export is client-side. |
| P-R6.1 | Donations Information and Donor Choice | **REAL** Anonymous and registered paths. | 1.6.1 | Both cards reach their forms. |
| P-R6.2 | Anonymous Donation Form | **REAL form / MOCKED payment** Validate; donate → confirmation. | 1.6.2 | No identity fields; confirmation reached. |
| P-R6.3 | Registered Donor Form | **REAL form / MOCKED payment** Validate; donate → receipt. | 1.6.2 | Donor fields; receipt reached. |
| P-R6.4 | Anonymous Payment Confirmation | **REAL** Sample confirmation summary. | 1.6.2 | Amount and reference render. |
| P-R6.5 | Registered Donor Receipt | **REAL / MOCKED download** Static receipt; client-side text download. | 1.6.2 | Receipt renders; download produces a file. |
| P-R6.6 | Admin → Donations | **MOCKED** Donation list and totals from demo data. | 1.7 | Dashboard renders; no real ledger. |
| P-R6.7 | Donation forms | **MOCKED** "Secure" presentation only; no real security without a backend. | Requirements R6 | No secrets or card data stored; card fields are demo-only. |
| P-R7.1 | Shuttle Service Hub | **REAL** Ride, trips, and driver cards. | 1.5.1 | All cards resolve. |
| P-R7.2 | Shuttle Ride-on-demand Request | **REAL form / MOCKED submit** Validate; submit → confirmation. | 1.5.2 | Required fields; confirmation reached. |
| P-R7.3 | Shuttle Scheduled Trips Calendar | **REAL** Read-only calendar and trip details. | 1.5.1 | Calendar renders; trip selectable. |
| P-R7.4 | Shuttle Ride Request Confirmation | **REAL** Awaiting-review summary. | 1.5.2 | Summary renders. |
| P-R7.5 | Shuttle Driver Availability Review Confirmation | **REAL** Pending summary. | 1.3 | Summary renders. |
| P-R7.6 | Shuttle Driver Application Approved | **REAL** Approved summary. | 1.3 | Summary renders. |
| P-R7.7 | Shuttle Driver Application Under Review (proposed) | **REAL** Review state added before approval. | 1.3 | Review state reachable from registration. |
| P-R8.1 | Help at Home Service Hub | **REAL** Request, volunteer, and availability cards. | 1.4.1 | All cards resolve. |
| P-R8.2 | Help at Home Request Cleaning | **REAL form / MOCKED submit** Validate; submit → review. | 1.4.2 | Required fields; review reached. |
| P-R8.3 | Help at Home Free Request Review | **REAL form / MOCKED submit** Validate; send → confirmation. | 1.4.2 | Summary and send work; confirmation reached. |
| P-R8.4 | Help at Home Free Request Confirmation | **REAL** Received summary. | 1.4.2 | Summary renders. |
| P-R8.5 | Help at Home Volunteer Sign-up Review Confirmation | **REAL** Pending summary; wired from availability. | 1.4 | Summary renders and is reachable. |
| P-R8.6 | Help at Home Volunteer Application Under Review | **REAL** Pending status. | 1.4 | Summary renders. |
| P-A1 | Admin → Overview | **MOCKED** Role-labelled dashboard; stat cards and recent activity from demo data. | 1.7 | Dashboard loads from Sign in demo access. |
| P-A2 | Admin → Bookings | **MOCKED** Booking queue with status and approve/decline. | 1.7.2 | Status changes persist locally. |
| P-A3 | Admin → Service Requests | **MOCKED** Shuttle and Help at Home request queue with status updates. | 1.7.2 | Status changes persist locally. |
| P-A4 | Admin → Volunteers | **MOCKED** Volunteer roster with track, status, and hours. | 1.7.1 | Roster renders; status changes persist locally. |
| P-A5 | Admin → Staff | **MOCKED** Paid-employee roster and weekly schedule. | 1.7.3 | Roster and schedule render. |
| P-A6 | Admin → Donations | **MOCKED** Donation ledger with donor type and totals. | 1.7 | Ledger and totals render. |
| P-A7 | Admin → Reports | **MOCKED** Cross-service totals and client-side CSV export. | 1.7 | Report totals match demo data; CSV downloads. |

## Conflicts

1. **Admin portal vs. no login/database.** Scope and WBS 1.7.1–1.7.3 require management, scheduling, and reports. The prototype includes a **mock admin/staff portal** reachable from Sign in, but it has no real auth, roles, or persistence beyond `localStorage`.
2. **Payments vs. no payments.** Scope/Requirements require online payment and a "secure module" for donations. The prototype presents payment UI and fake confirmations only; no processor is called and no card data is stored.
3. **Auth screens vs. no login system.** Figma includes Sign in and Sign up. They are static demo screens; submit does not authenticate. The Sign in page exposes demo role access, including administrator.
4. **Mobile vs. desktop-only Figma.** Scope requires desktop and mobile. The Figma is 1360px; the prototype adds responsive CSS rather than new mobile frames.
5. **Persistence/notifications vs. mock services.** WBS expects requests to "appear in service request management" and "notify administrators." The prototype writes demo requests into `localStorage` and shows them in the mock admin queue; no notification is sent.
6. **Requirements.md omits Shuttle and Home Care.** Scope/WBS include them, so they are included as P-R7 and P-R8.
7. **Organization and event-type pages.** WBS 1.1.2 and 1.2.1 mention organization info and event-type info pages. No dedicated Figma screens exist; event types appear in copy only.
8. **"Seven service areas."** The Scope groups Event space, Equipment, and Catering. This map treats them as Events, Equipment, Catering, Classes, Help at Home, Shuttle, and Donations.

## Missing screens

- Dedicated Organization Information page (mission, location, hours).
- Dedicated Event-Type pages (wedding, funeral, community meeting) with spaces and fees.
- Real availability calendars backed by inventory/pricing data.
- Password reset, email verification, account/profile, and sign-out (not needed while auth is mocked).
- Real payment failure/retry and emailed receipt states (download is mocked client-side).
- Empty, loading, and server-error states beyond the demo empty tables.
- Mobile-specific Figma frames (responsive CSS exists; no mobile design source).

## Out of scope

**Excluded by the Scope already**
- Native mobile apps, hardware purchases, post-launch maintenance.

**Excluded by the prototype constraint unless the sponsor approves**
- Real login/auth, roles, and permissions.
- Database or server-side persistence.
- Real payments, card processing, refunds, and tax handling.
- Secure financial module, real revenue tracking, real donation tracking.
- Email/SMS/notifications and receipt delivery.
- Outside services (maps, calendar sync, payment, auth).
- Real volunteer assignment/approval workflow beyond local demo status.
- Real admin/staff operations; the portal is a UI mock.

## Remaining questions

1. Should the mock admin portal keep all seven sections (Overview, Bookings, Service Requests, Volunteers, Staff, Donations, Reports), or should any be hidden for the Dec 3 demo?
2. Should the staff view be role-restricted in the demo (administrator vs. full-time/part-time employee), or is one shared portal acceptable while auth is mocked?
3. Should the client-side receipt download be enough for P-R6.5, or is an emailed receipt expected at this deadline?
