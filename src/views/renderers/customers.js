const countryService = require('../../services/countryService');
const customerService = require('../../services/customerService');
const governorateService = require('../../services/governorateService');
const t = require('../../lang/ar');

async function renderCustomerIndex(res, { page = 1, success = null, error = null } = {}) {
  const { items: customers, ...pagination } = await customerService.listPage(page);
  return res.render('pages/customers/index', { title: t.nav.customers, customers, pagination, success, error });
}

// Used for both create (customer = null) and edit
async function renderCustomerForm(res, { customer = null, old = null, errors = {}, status = 200 } = {}) {
  const [countries, governorates] = await Promise.all([countryService.list(), governorateService.all()]);
  return res.status(status).render('pages/customers/form', {
    title: customer ? t.customer.editTitle : t.customer.addTitle,
    customer,
    old: old || (customer ? customer.get({ plain: true }) : {}),
    errors,
    countries,
    governorates,
  });
}

module.exports = { renderCustomerIndex, renderCustomerForm };
