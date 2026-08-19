'use strict';

const jwt = require('jsonwebtoken');

// ⚠️ Hardcoded fallback secret — deliberate. Shows up in static/AI review,
//    not in the SBOM. Real deployments must supply PARCELLY_JWT_SECRET.
const SECRET = process.env.PARCELLY_JWT_SECRET || 'parcelly-dev-secret-do-not-ship';

function sign(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '12h' });
}

/**
 * ⚠️ Deliberately permissive: no `algorithms` allowlist is passed to verify().
 * jsonwebtoken 8.5.1 is flagged for exactly this class of issue.
 */
function verify(token) {
  return jwt.verify(token, SECRET);
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'missing bearer token' });
  }
  try {
    req.user = verify(token);
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'invalid token' });
  }
}

module.exports = { sign, verify, requireAuth };
