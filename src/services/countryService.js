const { Country } = require('../models');
const { paginate } = require('../utils/paginate');

const list = () => Country.findAll({ order: [['name', 'ASC']] });
const listPage = (page) => paginate(Country, page);
const exists = async (id) => Boolean(await Country.findByPk(id));
const create = ({ name }) => Country.create({ name });

module.exports = { list, listPage, exists, create };
