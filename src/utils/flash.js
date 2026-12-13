// Messages shown once, on the next page
const flash = (req, message, type = 'success') => {
  req.session[type] = message;
};

const takeFlash = (req, type = 'success') => {
  const message = req.session[type] || null;
  delete req.session[type];
  return message;
};

module.exports = { flash, takeFlash };
