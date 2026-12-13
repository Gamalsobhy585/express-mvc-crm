const countryService = require('../../services/countryService');
const t = require('../../lang/ar');

async function renderCountries(res, { errors = {}, old = {}, success = null, status = 200, page = 1 } = {}) {
  const { items: countries, ...pagination } = await countryService.listPage(page);
  return res.status(status).render('pages/countries', {
    title: t.nav.countries,
    countries,
    pagination,
    errors,
    old,
    success,
  });
}

module.exports = { renderCountries };
