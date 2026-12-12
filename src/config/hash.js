module.exports = {
  saltRounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 12,
};
