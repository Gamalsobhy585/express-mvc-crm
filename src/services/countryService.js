const { Country } = require('../models');

const list = () => Country.findAll({ order: [['name', 'ASC']] });
const exists = async (id) => Boolean(await Country.findByPk(id));
const create = ({ name }) => Country.create({ name });

module.exports = { list, exists, create };
