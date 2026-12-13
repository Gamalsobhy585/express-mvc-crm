const formRequest = require('./formRequest');
const { countrySchema } = require('../shared/validation/countrySchema.mjs');
const { renderCountries } = require('../views/renderers/countries');

module.exports = formRequest(countrySchema, (req, res, errors) =>
  renderCountries(res, { errors, old: req.body || {}, status: 422 }),
);
