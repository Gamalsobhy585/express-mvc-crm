const authService = require('../services/authService');
const t = require('../lang/ar');

const showLogin = (req, res) => res.render('pages/login', { error: null, username: '' });

async function login(req, res, next) {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');
  const user = username && password ? await authService.attempt(username, password) : null;

  if (!user) {
    return res.status(401).render('pages/login', { error: t.login.failed, username });
  }

  // New session id after login (prevents session fixation)
  return req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.user = user;
    return req.session.save((saveError) => (saveError ? next(saveError) : res.redirect('/')));
  });
}

function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie('crm.sid');
    return res.redirect('/login');
  });
}

module.exports = { showLogin, login, logout };
