const { rateLimit } = require('express-rate-limit');
const t = require('../lang/ar');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => req.session.user.id,
  message: t.login.tooMany,
});
