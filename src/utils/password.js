const bcrypt = require('bcryptjs');
const { saltRounds } = require('../config/hash');

const hashPassword = (plain) => bcrypt.hash(plain, saltRounds);
const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

module.exports = { hashPassword, verifyPassword };
