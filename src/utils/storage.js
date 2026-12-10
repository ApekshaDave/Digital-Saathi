const USERS_KEY = 'digital_saathi_users_v1';
const SESSION_KEY = 'digital_saathi_session_v1';
const FEEDBACK_KEY = 'digital_saathi_feedback_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function getRegisteredUsers() {
  return readJson(USERS_KEY, []);
}

export function getCurrentSession() {
  return readJson(SESSION_KEY, null);
}

export function clearCurrentSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export function findUserByEmail(email) {
  const users = getRegisteredUsers();
  const key = email.trim().toLowerCase();
  return users.find((u) => u.contactKey === key) || null;
}

export function registerAndLoginGoogleUser(profile) {
  const users = getRegisteredUsers();
  const normalizedEmail = profile.email.trim().toLowerCase();

  const userRecord = {
    id: `user_${Date.now()}`,
    provider: 'google',
    name: profile.name.trim(),
    contact: profile.email.trim(),
    contactKey: normalizedEmail,
    gender: profile.gender,
    ageGroup: profile.ageGroup,
    phoneType: profile.phoneType,
    createdAt: new Date().toISOString(),
  };

  const existingIndex = users.findIndex((u) => u.contactKey === normalizedEmail);
  if (existingIndex >= 0) {
    users[existingIndex] = { ...users[existingIndex], ...userRecord };
  } else {
    users.push(userRecord);
  }

  writeJson(USERS_KEY, users);
  writeJson(SESSION_KEY, userRecord);
  return userRecord;
}

export function loginSavedGoogleUser(email) {
  const match = findUserByEmail(email);
  if (!match) return null;
  writeJson(SESSION_KEY, match);
  return match;
}

export function getFeedbackList() {
  return readJson(FEEDBACK_KEY, []);
}

export function addFeedbackEntry({ message, area, topic, experience, user }) {
  const list = getFeedbackList();
  const entry = {
    id: `fb_${Date.now()}`,
    message: message.trim(),
    area: area || 'General',
    topic: topic || '',
    experience: experience || '',
    userName: user?.name || 'Visitor',
    ageGroup: user?.ageGroup || 'Not specified',
    phoneType: user?.phoneType || 'Not specified',
    gender: user?.gender || 'Not specified',
    createdAt: new Date().toISOString(),
  };
  const updated = [entry, ...list];
  writeJson(FEEDBACK_KEY, updated);
  return entry;
}
