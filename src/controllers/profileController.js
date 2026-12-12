const userService = require('../services/userService');
const { validatePasswordChange } = require('../validators/passwordValidator');
const t = require('../lang/ar');

async function render(req, res, { error = null, success = null, status = 200 } = {}) {
  const profile = await userService.findById(req.session.user.id);
  return res.status(status).render('pages/profile', { title: t.profile.title, profile, error, success });
}

function show(req, res) {
  const success = req.session.success || null;
  delete req.session.success;
  return render(req, res, { success });
}

async function updatePassword(req, res, next) {
  const input = {
    currentPassword: String(req.body?.currentPassword || ''),
    newPassword: String(req.body?.newPassword || ''),
    confirmPassword: String(req.body?.confirmPassword || ''),
  };
  const fail = (key) => render(req, res, { error: t.password[key], status: 422 });

  const invalid = validatePasswordChange(input);
  if (invalid) return fail(invalid);

  const { user } = req.session;
  const changed = await userService.changePassword(user.id, input.currentPassword, input.newPassword);
  if (!changed) return fail('wrongCurrent');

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
