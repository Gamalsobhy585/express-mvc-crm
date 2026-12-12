const { rateLimit } = require('express-rate-limit');
const { renderProfile } = require('../views/renderers/profile');
const t = require('../lang/ar');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => req.session.user.id,
  handler: (req, res) => renderProfile(req, res, { error: t.login.tooMany, status: 429 }),
});
