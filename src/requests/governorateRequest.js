const formRequest = require('./formRequest');
const { governorateSchema } = require('../shared/validation/governorateSchema.mjs');
const { renderGovernorates } = require('../views/renderers/governorates');

module.exports = formRequest(governorateSchema, (req, res, errors) =>
  renderGovernorates(res, { errors, old: req.body || {}, status: 422 }),
);
