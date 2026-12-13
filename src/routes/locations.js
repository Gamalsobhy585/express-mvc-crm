const { Router } = require('express');
const countryController = require('../controllers/countryController');
const governorateController = require('../controllers/governorateController');
const { requireAuth } = require('../middlewares/auth');
const countryRequest = require('../requests/countryRequest');
const governorateRequest = require('../requests/governorateRequest');

const router = Router();

router.get('/countries', requireAuth, countryController.index);
router.post('/countries', requireAuth, countryRequest, countryController.store);
router.get('/governorates', requireAuth, governorateController.index);
router.post('/governorates', requireAuth, governorateRequest, governorateController.store);

module.exports = router;
