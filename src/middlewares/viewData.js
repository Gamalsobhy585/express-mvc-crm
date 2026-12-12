const t = require('../lang/ar');
const navigation = require('../config/navigation');

module.exports = (req, res, next) => {
  res.locals.t = t;
  res.locals.navigation = navigation;
  res.locals.currentPath = req.path;
  res.locals.user = req.session.user || null;
  next();
};
