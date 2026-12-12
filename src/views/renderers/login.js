const renderLogin = (res, { error = null, errors = {}, username = '', status = 200 } = {}) =>
  res.status(status).render('pages/login', { error, errors, username });

module.exports = { renderLogin };
