const customerService = require('../services/customerService');
const { notFound } = require('./errors');

// Loads req.customer for routes with :id
module.exports = async (req, res, next) => {
  req.customer = await customerService.findById(req.params.id);
  return req.customer ? next() : notFound(req, res);
};
