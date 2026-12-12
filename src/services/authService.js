const { User } = require('../models');
const { hashPassword, verifyPassword } = require('../utils/password');

// Compared against when the user does not exist, so both cases take the same time
const dummyHash = hashPassword('not-a-real-password');

async function attempt(username, password) {
  const user = await User.scope('withPassword').findOne({ where: { username } });
  const valid = await verifyPassword(password, user ? user.password : await dummyHash);

  return user && valid ? { id: user.id, name: user.name, username: user.username } : null;
}

module.exports = { attempt };
