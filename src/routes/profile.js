const { Router } = require('express');
const profileController = require('../controllers/profileController');
const { requireAuth } = require('../middlewares/auth');
const passwordLimiter = require('../middlewares/passwordLimiter');

const router = Router();

router.get('/profile', requireAuth, profileController.show);
router.post('/profile/password', requireAuth, passwordLimiter, profileController.updatePassword);

module.exports = router;
