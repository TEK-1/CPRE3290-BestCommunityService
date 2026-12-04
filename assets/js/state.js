/* Demo state: fake admin data plus the current browser session.
   No server, database, or real authentication. */
(function () {
  "use strict";

  const ADMIN_KEY = "bcs-demo-admin-v1";
  const SESSION_KEY = "bcs-demo-session-v1";
  const ROLE_KEY = "bcs-demo-role-v1";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const seed = clone(window.BCS_DATA.admin);
  let admin = clone(seed);
  let session = {};
  let role = "Administrator";

  try {
    const saved = localStorage.getItem(ADMIN_KEY);
    if (saved) admin = JSON.parse(saved);
  } catch (err) { admin = clone(seed); }

  try {
    const savedSession = sessionStorage.getItem(SESSION_KEY);
    if (savedSession) session = JSON.parse(savedSession);
  } catch (err) { session = {}; }

  try {
    const savedRole = sessionStorage.getItem(ROLE_KEY);
    if (savedRole) role = savedRole;
  } catch (err) { role = "Administrator"; }

  function save() {
    try { localStorage.setItem(ADMIN_KEY, JSON.stringify(admin)); } catch (err) {}
  }

  function saveSession() {
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (err) {}
  }

  function setRole(next) {
    role = next || "Administrator";
    try { sessionStorage.setItem(ROLE_KEY, role); } catch (err) {}
  }

  function reset() {
    admin = clone(seed);
    session = {};
    role = "Administrator";
    try {
      localStorage.removeItem(ADMIN_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(ROLE_KEY);
    } catch (err) {}
    save();
    saveSession();
  }

  window.BCS_STATE = {
    get admin() { return admin; },
    get session() { return session; },
    cal: {
      classes: { year: 2026, month: 10 },
      trips: { year: 2026, month: 10 },
      request: { year: 2026, month: 10 },
      driverAvail: { year: 2026, month: 10 },
      hahAvail: { year: 2026, month: 10 }
    },
    get role() { return role; },
    setRole: setRole,
    save: save,
    saveSession: saveSession,
    reset: reset,
    clone: clone
  };
})();
