const { Customer, CustomerDiscount, Governorate } = require('../models');
const { paginate } = require('../utils/paginate');
const imageStorage = require('../utils/imageStorage');

const listPage = (page) => paginate(Customer, page, { include: 'governorate' });
const findById = (id) => Customer.findByPk(id, { include: ['country', 'governorate'] });

const governorateInCountry = async (governorateId, countryId) =>
  Boolean(await Governorate.findOne({ where: { id: governorateId, countryId } }));

async function create(data, file) {
  const image = file ? await imageStorage.save(file) : null;
  try {
    return await Customer.create({ ...data, image });
  } catch (error) {
    await imageStorage.remove(image); // do not leave orphan files
    throw error;
  }
}

async function update(customer, data, file) {
  const oldImage = customer.image;
  const newImage = file ? await imageStorage.save(file) : null;
  try {
    await customer.update({ ...data, image: newImage || oldImage });
  } catch (error) {
    await imageStorage.remove(newImage);
    throw error;
  }
  if (newImage) await imageStorage.remove(oldImage);
  return customer;
}

// Returns false when the customer still has discounts
async function destroy(customer) {
  if (await CustomerDiscount.count({ where: { customerId: customer.id } })) return false;

  await customer.destroy();
  await imageStorage.remove(customer.image);
  return true;
}

module.exports = { listPage, findById, governorateInCountry, create, update, destroy };
