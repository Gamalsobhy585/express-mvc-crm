const countryService = require('../../services/countryService');
const governorateService = require('../../services/governorateService');
const t = require('../../lang/ar');

async function renderGovernorates(res, { errors = {}, old = {}, success = null, status = 200 } = {}) {
  const [governorates, countries] = await Promise.all([governorateService.list(), countryService.list()]);
  return res.status(status).render('pages/governorates', {
    title: t.nav.governorates,
    governorates,
    countries,
    errors,
    old,
    success,
  });
}

module.exports = { renderGovernorates };
