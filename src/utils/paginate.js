const { perPage } = require('../config/pagination');

// Newest first. Name and id keep the order stable when dates are equal (seeded rows).
const NEWEST_FIRST = [
  ['createdAt', 'DESC'],
  ['name', 'ASC'],
  ['id', 'ASC'],
];

async function paginate(model, requestedPage, options = {}) {
  const total = await model.count();
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  // Anything that is not a valid page number falls back to a real page
  const page = Math.min(Math.max(1, Number.parseInt(requestedPage, 10) || 1), totalPages);
  const offset = (page - 1) * perPage;
  const items = await model.findAll({ order: NEWEST_FIRST, limit: perPage, offset, ...options });

  return { items, page, totalPages, total, offset };
}

module.exports = { paginate };
