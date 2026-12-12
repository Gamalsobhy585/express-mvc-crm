const authService = require('../services/authService');
const { renderLogin } = require('../views/renderers/login');
const t = require('../lang/ar');

const showLogin = (req, res) => renderLogin(res);

async function login(req, res, next) {
  const { username, password } = req.validated;
  const user = await authService.attempt(username, password);

  if (!user) {
    return renderLogin(res, { error: t.login.failed, username, status: 401 });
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
