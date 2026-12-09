// Local browser storage is used only to remember the authenticated session token.
// Stops, saved stop sets and route history are stored in MongoDB through the CE2 API.

const SESSION_KEY = 'routeopt_session';

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession(user) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage restrictions; the in-memory session remains active.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage restrictions.
  }
}
