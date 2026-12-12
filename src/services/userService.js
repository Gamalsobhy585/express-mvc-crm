const { User, sequelize } = require('../models');
const { verifyPassword } = require('../utils/password');

const findById = (id) => User.findByPk(id);

// Returns false when the current password is wrong
async function changePassword(userId, currentPassword, newPassword) {
  const user = await User.scope('withPassword').findByPk(userId);
  if (!user || !(await verifyPassword(currentPassword, user.password))) return false;

  user.password = newPassword; // hashed by the model hook
  await user.save();
  return true;
}

// Signs the user out on every other device
const endOtherSessions = (userId, currentSid) =>
  sequelize.query(
    "DELETE FROM sessions WHERE JSON_UNQUOTE(JSON_EXTRACT(data, '$.user.id')) = :userId AND sid <> :currentSid",
    { replacements: { userId, currentSid } },
  );

module.exports = { findById, changePassword, endOtherSessions };
