const { Governorate } = require('../models');
const { paginate } = require('../utils/paginate');

const listPage = (page) => paginate(Governorate, page, { include: 'country' });
const all = () => Governorate.findAll({ order: [['name', 'ASC']] });
const create = ({ name, countryId }) => Governorate.create({ name, countryId });

module.exports = { listPage, all, create };
