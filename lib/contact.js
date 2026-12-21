'use strict';

// Accept only the fields required for a contact message. Never accept payment or login data.
function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const fields = ['username', 'email', 'content'];
  if (Object.keys(body).some(key => !fields.includes(key))) return null;
  if (fields.some(key => typeof body[key] !== 'string')) return null;
  const username = body.username.trim();
  const email = body.email.trim();
  const content = body.content.trim();
  if (!username || username.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !content || content.length > 2000) return null;
  return { username, email, content };
}

module.exports = { validateContact };
