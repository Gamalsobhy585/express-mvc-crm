const userService = require('../services/userService');
const { renderProfile } = require('../views/renderers/profile');
const t = require('../lang/ar');

function show(req, res) {
  const success = req.session.success || null;
  delete req.session.success;
  return renderProfile(req, res, { success });
}

async function updatePassword(req, res, next) {
  const { currentPassword, newPassword } = req.validated;
  const { user } = req.session;

  const changed = await userService.changePassword(user.id, currentPassword, newPassword);
  if (!changed) {
    const errors = { currentPassword: t.password.wrongCurrent };
    return renderProfile(req, res, { errors, status: 422 });
  }

  // Fresh session id for this device, then sign out the others
  return req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.user = user;
    req.session.success = t.password.success;
    return userService
      .endOtherSessions(user.id, req.sessionID)
      .then(() => req.session.save((saveError) => (saveError ? next(saveError) : res.redirect('/profile'))))
      .catch(next);
  });
}

module.exports = { show, updatePassword };
