// Token is cached in-memory. Valid for 24 hours per Shiprocket docs.
let cachedToken = null;
let tokenExpiry = null;

const SR_BASE = 'https://apiv2.shiprocket.in/v1/external';

async function getToken() {
  const now = Date.now();

  // Return cached token if still valid (refresh 5 mins before expiry)
  if (cachedToken && tokenExpiry && now < tokenExpiry - 5 * 60 * 1000) {
    return cachedToken;
  }

  const { SR_EMAIL, SR_PASSWORD } = require('../config/env');

  const res = await fetch(`${SR_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: SR_EMAIL, password: SR_PASSWORD }),
  });

  if (!res.ok) {
    throw new Error(`Shiprocket auth failed: ${res.status}`);
  }

  const data = await res.json();

  if (!data.token) {
    throw new Error('No token in Shiprocket auth response');
  }

  cachedToken = data.token;
  tokenExpiry = now + 24 * 60 * 60 * 1000; // 24 hours

  console.log('🔑 Shiprocket token refreshed');
  return cachedToken;
}

module.exports = { getToken };