// A message shown once, on the next page
const flash = (req, message) => {
  req.session.success = message;
};

const takeFlash = (req) => {
  const message = req.session.success || null;
  delete req.session.success;
  return message;
};

module.exports = { flash, takeFlash };
