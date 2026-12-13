const { customerSchema } = require('../shared/validation/customerSchema.mjs');
const { validate } = require('../shared/validation/validate.mjs');
const { renderCustomerForm } = require('../views/renderers/customers');
const customerService = require('../services/customerService');
const t = require('../lang/ar');

// Like formRequest, plus the image error and the governorate/country check
module.exports = async (req, res, next) => {
  const { data, errors = {} } = validate(customerSchema, req.body);
  if (req.uploadError) errors.image = req.uploadError;

  if (data && !(await customerService.governorateInCountry(data.governorateId, data.countryId))) {
    errors.governorateId = t.customer.governorateMismatch;
  }

  if (Object.keys(errors).length) {
    return renderCustomerForm(res, { customer: req.customer || null, old: req.body || {}, errors, status: 422 });
  }

  req.validated = data;
  return next();
};
