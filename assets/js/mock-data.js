/* Fake demo data for the Best Community Service prototype.
   Everything here is illustrative. No real people, payments, or records. */
(function () {
  "use strict";

  const classes = [
    {
      id: "spanish",
      title: "Everyday Spanish",
      category: "Spanish",
      blurb: "A friendly, low-pressure class for greetings, everyday phrases, and confidence speaking out loud.",
      about: "Build practical Spanish for daily life. We practise greetings, numbers, shopping, directions, and short conversations in pairs. No prior experience needed.",
      expect: ["Guided conversation practice", "Printed phrase cards", "Small group activities", "Tea and coffee"],
      bring: "A notebook and a willingness to try. Materials are provided.",
      date: "2026-11-10",
      dateLabel: "Tue, Nov 10, 2026",
      time: "6:00 – 7:30 PM",
      location: "Community Room A",
      cost: 10,
      spots: 14,
      filled: 9,
      color: "green"
    },
    {
      id: "painting",
      title: "Painting Together",
      category: "Painting",
      blurb: "A relaxed guided painting session for all skill levels. Leave with a finished canvas.",
      about: "Paint a seasonal landscape step by step with a volunteer artist. All supplies are included and no experience is required.",
      expect: ["Step-by-step guidance", "Canvas and paints provided", "A finished piece to take home", "Light refreshments"],
      bring: "Clothes you do not mind getting a little paint on.",
      date: "2026-11-14",
      dateLabel: "Sat, Nov 14, 2026",
      time: "10:00 – 11:30 AM",
      location: "Art Studio",
      cost: 15,
      spots: 12,
      filled: 11,
      color: "alt"
    },
    {
      id: "crafts",
      title: "Arts & Crafts Circle",
      category: "Arts",
      blurb: "Make something by hand, meet neighbours, and take home a small craft each week.",
      about: "A social craft circle with a new project each session: paper flowers, simple weaving, and seasonal decorations.",
      expect: ["All craft materials provided", "A new project each week", "Conversation and company", "Beginner friendly"],
      bring: "Just yourself. Materials are supplied.",
      date: "2026-11-24",
      dateLabel: "Tue, Nov 24, 2026",
      time: "5:30 – 7:00 PM",
      location: "Craft Room",
      cost: 8,
      spots: 16,
      filled: 7,
      color: "green"
    },
    {
      id: "spanish-conversation",
      title: "Spanish Conversation",
      category: "Spanish",
      blurb: "For learners who already know the basics and want more speaking time.",
      about: "A conversation-first session with themed prompts, role-play, and gentle correction.",
      expect: ["Themed conversation prompts", "Role-play practice", "Small groups", "Volunteer facilitator"],
      bring: "A notebook if you like to take notes.",
      date: "2026-11-19",
      dateLabel: "Thu, Nov 19, 2026",
      time: "6:00 – 7:30 PM",
      location: "Community Room B",
      cost: 10,
      spots: 12,
      filled: 6,
      color: "green"
    },
    {
      id: "watercolor",
      title: "Watercolor Basics",
      category: "Painting",
      blurb: "Learn washes, colour mixing, and simple composition in a calm afternoon session.",
      about: "A beginner watercolour workshop covering brush control, washes, and a small finished study.",
      expect: ["Watercolour paper and paints", "Demonstration and practice", "A small finished study", "Refreshments"],
      bring: "An apron or old shirt is helpful.",
      date: "2026-11-21",
      dateLabel: "Sat, Nov 21, 2026",
      time: "1:00 – 2:30 PM",
      location: "Art Studio",
      cost: 15,
      spots: 10,
      filled: 4,
      color: "alt"
    }
  ];

  const trips = [
    { id: "T-101", date: "2026-11-07", dateLabel: "Sat, Nov 7", time: "9:00 AM", route: "Downtown loop", detail: "Library → Market Street → Riverside", seats: 12, booked: 5 },
    { id: "T-102", date: "2026-11-12", dateLabel: "Thu, Nov 12", time: "10:00 AM", route: "Grocery run", detail: "Community centre → Fresh Market → return", seats: 10, booked: 8 },
    { id: "T-103", date: "2026-11-18", dateLabel: "Wed, Nov 18", time: "8:30 AM", route: "Medical appointments", detail: "Community centre → Health Centre → return", seats: 8, booked: 6 },
    { id: "T-104", date: "2026-11-21", dateLabel: "Sat, Nov 21", time: "1:00 PM", route: "Community centre", detail: "Neighbourhood pickup loop", seats: 14, booked: 3 },
    { id: "T-105", date: "2026-11-26", dateLabel: "Thu, Nov 26", time: "9:30 AM", route: "Shopping trip", detail: "Community centre → Mall → return", seats: 12, booked: 9 },
    { id: "T-106", date: "2026-11-28", dateLabel: "Sat, Nov 28", time: "11:00 AM", route: "Weekend social", detail: "Community centre → Park → return", seats: 10, booked: 2 }
  ];

  const admin = {
    bookings: [
      { id: "BK-1042", name: "Nguyen wedding", service: "Event space + catering", date: "2026-11-14", guests: 120, total: 1450, status: "Pending" },
      { id: "BK-1043", name: "Riverside community meeting", service: "Event space", date: "2026-11-18", guests: 60, total: 320, status: "Approved" },
      { id: "BK-1044", name: "Memorial reception", service: "Event space + equipment", date: "2026-11-21", guests: 80, total: 640, status: "Pending" },
      { id: "BK-1045", name: "Neighbourhood association AGM", service: "Event space", date: "2026-11-24", guests: 45, total: 240, status: "Approved" },
      { id: "BK-1046", name: "Holiday craft fair", service: "Event space + equipment + catering", date: "2026-12-05", guests: 150, total: 1980, status: "Pending" },
      { id: "BK-1047", name: "Family birthday", service: "Event space", date: "2026-12-12", guests: 35, total: 180, status: "Declined" }
    ],
    requests: [
      { id: "SR-2081", type: "Shuttle ride", name: "M. Alvarez", detail: "Pickup: 14 Cedar St → Health Centre", date: "2026-11-12", status: "New" },
      { id: "SR-2082", type: "Help at Home", name: "R. Chen", detail: "Light cleaning and kitchen help", date: "2026-11-13", status: "New" },
      { id: "SR-2083", type: "Shuttle ride", name: "J. Okafor", detail: "Pickup: Community centre → Fresh Market", date: "2026-11-12", status: "In progress" },
      { id: "SR-2084", type: "Help at Home", name: "P. Singh", detail: "Grocery pickup and light tidying", date: "2026-11-15", status: "Assigned" },
      { id: "SR-2085", type: "Shuttle ride", name: "L. Martin", detail: "Pickup: 8 Pine Ave → Riverside Clinic", date: "2026-11-18", status: "New" },
      { id: "SR-2086", type: "Help at Home", name: "D. Wilson", detail: "Vacuuming and laundry support", date: "2026-11-20", status: "Complete" }
    ],
    volunteers: [
      { id: "V-01", name: "Jamie Taylor", track: "Classes", role: "Spanish teacher", status: "Active", hours: 36 },
      { id: "V-02", name: "Alex Morgan", track: "Shuttle", role: "Driver", status: "Active", hours: 28 },
      { id: "V-03", name: "Sam Rivera", track: "Help at Home", role: "Home helper", status: "Pending", hours: 0 },
      { id: "V-04", name: "Priya Nair", track: "Classes", role: "Painting facilitator", status: "Active", hours: 22 },
      { id: "V-05", name: "Noah Brooks", track: "Shuttle", role: "Driver", status: "Pending", hours: 0 },
      { id: "V-06", name: "Elena Rossi", track: "Help at Home", role: "Home helper", status: "Active", hours: 41 }
    ],
    staff: [
      { id: "E-01", name: "Alex Morgan", role: "Full-time", team: "Programs", shift: "Mon–Fri · 9:00–5:00", status: "Active" },
      { id: "E-02", name: "Jordan Lee", role: "Full-time", team: "Facilities", shift: "Mon–Fri · 8:00–4:00", status: "Active" },
      { id: "E-03", name: "Casey Brown", role: "Part-time", team: "Front desk", shift: "Mon/Wed/Fri · 10:00–3:00", status: "Active" },
      { id: "E-04", name: "Riley Kim", role: "Part-time", team: "Kitchen", shift: "Tue/Thu · 11:00–4:00", status: "Active" },
      { id: "E-05", name: "Morgan Patel", role: "Full-time", team: "Outreach", shift: "Mon–Fri · 9:30–5:30", status: "Active" },
      { id: "E-06", name: "Taylor Brooks", role: "Part-time", team: "Events", shift: "Wed–Sat · 12:00–6:00", status: "On leave" }
    ],
    schedule: [
      { day: "Monday", staff: "Alex Morgan · Jordan Lee · Casey Brown · Morgan Patel", note: "Front desk covered 9–5" },
      { day: "Tuesday", staff: "Alex Morgan · Jordan Lee · Riley Kim · Morgan Patel", note: "Kitchen prep 11–4" },
      { day: "Wednesday", staff: "Alex Morgan · Jordan Lee · Casey Brown · Morgan Patel · Taylor Brooks", note: "Event setup 2–6" },
      { day: "Thursday", staff: "Alex Morgan · Jordan Lee · Riley Kim · Morgan Patel · Taylor Brooks", note: "Shuttle dispatch 10–2" },
      { day: "Friday", staff: "Alex Morgan · Jordan Lee · Casey Brown · Morgan Patel · Taylor Brooks", note: "Community lunch 12–2" },
      { day: "Saturday", staff: "Taylor Brooks", note: "Weekend events only" },
      { day: "Sunday", staff: "—", note: "Closed" }
    ],
    donations: [
      { id: "D-9001", donor: "Anonymous", type: "Anonymous", amount: 25, date: "2026-11-02", method: "Card •••• 4242" },
      { id: "D-9002", donor: "Jamie Taylor", type: "Registered", amount: 100, date: "2026-11-03", method: "Card •••• 1881" },
      { id: "D-9003", donor: "Anonymous", type: "Anonymous", amount: 50, date: "2026-11-05", method: "Card •••• 5510" },
      { id: "D-9004", donor: "Alex Morgan", type: "Registered", amount: 25, date: "2026-11-07", method: "Card •••• 9021" },
      { id: "D-9005", donor: "Anonymous", type: "Anonymous", amount: 10, date: "2026-11-09", method: "Card •••• 7744" },
      { id: "D-9006", donor: "Priya Nair", type: "Registered", amount: 250, date: "2026-11-10", method: "Card •••• 3308" },
      { id: "D-9007", donor: "Anonymous", type: "Anonymous", amount: 75, date: "2026-11-11", method: "Card •••• 6612" },
      { id: "D-9008", donor: "Riley Kim", type: "Registered", amount: 40, date: "2026-11-12", method: "Card •••• 4471" }
    ],
    activity: [
      { text: "New event-space request · BK-1046 Holiday craft fair", when: "2 min ago" },
      { text: "Shuttle ride request · SR-2085 L. Martin", when: "18 min ago" },
      { text: "Registered donation · $40 · Riley Kim", when: "1 hr ago" },
      { text: "Volunteer application · Noah Brooks · Shuttle", when: "3 hrs ago" },
      { text: "Help at Home request · SR-2086 marked complete", when: "Yesterday" },
      { text: "Booking approved · BK-1045 Neighbourhood AGM", when: "Yesterday" }
    ]
  };

  window.BCS_DATA = { classes, trips, admin };
})();
