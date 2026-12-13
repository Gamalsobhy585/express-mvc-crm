const customerService = require('../services/customerService');
const { renderCustomerIndex, renderCustomerForm } = require('../views/renderers/customers');
const { flash, takeFlash } = require('../utils/flash');
const t = require('../lang/ar');

const index = (req, res) =>
  renderCustomerIndex(res, {
    page: req.query.page,
    success: takeFlash(req),
    error: takeFlash(req, 'error'),
  });

const create = (req, res) => renderCustomerForm(res);
const edit = (req, res) => renderCustomerForm(res, { customer: req.customer });

const show = (req, res) =>
  res.render('pages/customers/show', {
    title: req.customer.name,
    customer: req.customer,
    success: takeFlash(req),
  });

// A repeated identifier number is shown under its field
function duplicateIdentifier(error, req, res) {
  if (error.name !== 'SequelizeUniqueConstraintError') throw error;
  const errors = { identifierNumber: t.customer.identifierTaken };
  return renderCustomerForm(res, { customer: req.customer || null, old: req.validated, errors, status: 422 });
}

async function store(req, res) {
  try {
    await customerService.create(req.validated, req.file);
  } catch (error) {
    return duplicateIdentifier(error, req, res);
  }

  flash(req, t.crud.created);
  return res.redirect('/customers');
}

async function update(req, res) {
  const { id } = req.customer;
  try {
    await customerService.update(req.customer, req.validated, req.file);
  } catch (error) {
    return duplicateIdentifier(error, req, res);
  }

  flash(req, t.customer.updated);
  return res.redirect(`/customers/${id}`);
}

async function destroy(req, res) {
  if (await customerService.destroy(req.customer)) flash(req, t.customer.deleted);
  else flash(req, t.customer.hasDiscounts, 'error');

  return res.redirect('/customers');
}

module.exports = { index, create, store, show, edit, update, destroy };
