const formRequest = require('./formRequest');
const { loginSchema } = require('../shared/validation/loginSchema.mjs');
const { renderLogin } = require('../views/renderers/login');

module.exports = formRequest(loginSchema, (req, res, errors) =>
  renderLogin(res, { errors, username: String(req.body?.username || ''), status: 422 }),
);
