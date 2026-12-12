const { hashPassword } = require('../../utils/password');

module.exports = async function hashUserPassword(user) {
  if (user.changed('password')) {
    user.password = await hashPassword(user.password);
  }
};
