const crypto = require('crypto');
const t = require('../lang/ar');

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

const matches = (a, b) =>
  typeof a === 'string' &&
  typeof b === 'string' &&
  a.length === b.length &&
  crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

module.exports = (req, res, next) => {
  if (SAFE_METHODS.includes(req.method)) {
    // Created lazily, only when a view renders a form
    res.locals.csrfToken = () => {
      req.session.csrfToken ||= crypto.randomBytes(32).toString('hex');
      return req.session.csrfToken;
    };
    return next();
  }

  if (!matches(req.body?._csrf, req.session.csrfToken)) {
    return res.status(403).send(t.expired);
  }

  res.locals.csrfToken = () => req.session.csrfToken;
  return next();
};
