const countryService = require('../../services/countryService');
const t = require('../../lang/ar');

async function renderCountries(res, { errors = {}, old = {}, success = null, status = 200 } = {}) {
  const countries = await countryService.list();
  return res.status(status).render('pages/countries', {
    title: t.nav.countries,
    countries,
    errors,
    old,
    success,
  });
}

module.exports = { renderCountries };
