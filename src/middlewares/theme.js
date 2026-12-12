const { THEMES } = require('../config/theme');

// Read on the server so the page is drawn in the right theme from the start
module.exports = (req, res, next) => {
  const match = /(?:^|;\s*)theme=([^;]+)/.exec(req.headers.cookie || '');
  res.locals.theme = match && THEMES.includes(match[1]) ? match[1] : null;
  next();
};
