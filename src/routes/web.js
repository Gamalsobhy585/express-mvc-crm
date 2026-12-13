const { Router } = require('express');
const pageController = require('../controllers/pageController');
const navigation = require('../config/navigation');
const { requireAuth } = require('../middlewares/auth');

const router = Router();

router.get('/', requireAuth, pageController.home);

navigation
  .filter((item) => ['customers', 'discounts'].includes(item.key)) // not built yet
  .forEach((item) => router.get(item.path, requireAuth, pageController.placeholder(item.key)));

module.exports = router;
