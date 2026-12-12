const { rateLimit } = require('express-rate-limit');
const { renderLogin } = require('../views/renderers/login');
const t = require('../lang/ar');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  handler: (req, res) =>
    renderLogin(res, { error: t.login.tooMany, status: 429 }),
});
