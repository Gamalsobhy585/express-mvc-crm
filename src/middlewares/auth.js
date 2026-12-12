const requireAuth = (req, res, next) => (req.session.user ? next() : res.redirect('/login'));
const requireGuest = (req, res, next) => (req.session.user ? res.redirect('/') : next());

module.exports = { requireAuth, requireGuest };
