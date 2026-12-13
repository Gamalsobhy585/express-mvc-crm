const countryService = require('../services/countryService');
const governorateService = require('../services/governorateService');
const { renderGovernorates } = require('../views/renderers/governorates');
const { flash, takeFlash } = require('../utils/flash');
const t = require('../lang/ar');

const index = (req, res) =>
  renderGovernorates(res, { success: takeFlash(req), page: req.query.page });

async function store(req, res) {
  const fail = (errors) => renderGovernorates(res, { errors, old: req.validated, status: 422 });

  if (!(await countryService.exists(req.validated.countryId))) {
    return fail({ countryId: t.crud.countryMissing });
  }

  try {
    await governorateService.create(req.validated);
  } catch (error) {
    if (error.name !== 'SequelizeUniqueConstraintError') throw error;
    return fail({ name: t.crud.nameTaken });
  }

  flash(req, t.crud.created);
  return res.redirect('/governorates');
}

module.exports = { index, store };
