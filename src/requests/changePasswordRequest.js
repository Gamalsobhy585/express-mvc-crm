const formRequest = require('./formRequest');
const { changePasswordSchema } = require('../shared/validation/changePasswordSchema.mjs');
const { renderProfile } = require('../views/renderers/profile');

module.exports = formRequest(changePasswordSchema, (req, res, errors) =>
  renderProfile(req, res, { errors, status: 422 }),
);
