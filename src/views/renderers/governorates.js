const countryService = require('../../services/countryService');
const governorateService = require('../../services/governorateService');
const t = require('../../lang/ar');

async function renderGovernorates(res, { errors = {}, old = {}, success = null, status = 200, page = 1 } = {}) {
  // The country list is not paginated: the popup needs all of them
  const [{ items: governorates, ...pagination }, countries] = await Promise.all([
    governorateService.listPage(page),
    countryService.list(),
  ]);
  return res.status(status).render('pages/governorates', {
    title: t.nav.governorates,
    governorates,
    countries,
    pagination,
    errors,
    old,
    success,
  });
}

module.exports = { renderGovernorates };
