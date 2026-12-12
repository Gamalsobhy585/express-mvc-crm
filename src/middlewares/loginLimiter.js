const { rateLimit } = require('express-rate-limit');
const t = require('../lang/ar');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  handler: (req, res) =>
    res.status(429).render('pages/login', { error: t.login.tooMany, username: '' }),
});
