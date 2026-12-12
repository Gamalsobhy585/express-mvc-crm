const t = require('../lang/ar');

const notFound = (req, res) => res.status(404).send(t.notFound);

// eslint-disable-next-line no-unused-vars
const serverError = (error, req, res, next) => {
  console.error(error);
  res.status(500).send(t.serverError);
};

module.exports = { notFound, serverError };
