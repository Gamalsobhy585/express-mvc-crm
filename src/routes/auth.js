const { Router } = require('express');
const authController = require('../controllers/authController');
const { requireAuth, requireGuest } = require('../middlewares/auth');
const loginLimiter = require('../middlewares/loginLimiter');

const router = Router();

router.get('/login', requireGuest, authController.showLogin);
router.post('/login', requireGuest, loginLimiter, authController.login);
router.post('/logout', requireAuth, authController.logout);

module.exports = router;
