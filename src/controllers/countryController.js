const countryService = require('../services/countryService');
const { renderCountries } = require('../views/renderers/countries');
const { flash, takeFlash } = require('../utils/flash');
const t = require('../lang/ar');

const index = (req, res) =>
  renderCountries(res, { success: takeFlash(req), page: req.query.page });

async function store(req, res) {
  try {
    await countryService.create(req.validated);
  } catch (error) {
    if (error.name !== 'SequelizeUniqueConstraintError') throw error;
    return renderCountries(res, { errors: { name: t.crud.nameTaken }, old: req.validated, status: 422 });
  }

  flash(req, t.crud.created);
  return res.redirect('/countries');
}

module.exports = { index, store };
