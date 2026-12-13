const { Governorate } = require('../models');

const list = () => Governorate.findAll({ include: 'country', order: [['name', 'ASC']] });
const create = ({ name, countryId }) => Governorate.create({ name, countryId });

module.exports = { list, create };
