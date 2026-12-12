const { validate } = require('../shared/validation/validate.mjs');

// Validates the body before the controller runs. Valid data is put in req.validated.
module.exports = (schema, onFail) => (req, res, next) => {
  const { data, errors } = validate(schema, req.body);
  if (errors) return onFail(req, res, errors);

  req.validated = data;
  return next();
};
