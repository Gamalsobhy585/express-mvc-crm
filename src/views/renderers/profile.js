const userService = require('../../services/userService');
const t = require('../../lang/ar');

async function renderProfile(req, res, { error = null, errors = {}, success = null, status = 200 } = {}) {
  const profile = await userService.findById(req.session.user.id);
  return res
    .status(status)
    .render('pages/profile', { title: t.profile.title, profile, error, errors, success });
}

module.exports = { renderProfile };
