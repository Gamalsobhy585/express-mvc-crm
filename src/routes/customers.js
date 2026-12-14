const express = require('express');
const customerController = require('../controllers/customerController');
const { requireAuth } = require('../middlewares/auth');
const findCustomer = require('../middlewares/findCustomer');
const customerRequest = require('../requests/customerRequest');
const { customerImagesDir } = require('../config/uploads');

const router = express.Router();

router.use('/uploads/customers', requireAuth, express.static(customerImagesDir));

router.get('/customers', requireAuth, customerController.index);
router.get('/customers/create', requireAuth, customerController.create);
router.post('/customers', requireAuth, customerRequest, customerController.store);
router.get('/customers/:id', requireAuth, findCustomer, customerController.show);
router.get('/customers/:id/edit', requireAuth, findCustomer, customerController.edit);
router.post('/customers/:id', requireAuth, findCustomer, customerRequest, customerController.update);
router.post('/customers/:id/delete', requireAuth, findCustomer, customerController.destroy);

module.exports = router;
