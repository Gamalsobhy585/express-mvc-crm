const { Router } = require('express');
const authController = require('../controllers/authController');
const { requireAuth, requireGuest } = require('../middlewares/auth');
const loginLimiter = require('../middlewares/loginLimiter');
const loginRequest = require('../requests/loginRequest');

const router = Router();

router.get('/login', requireGuest, authController.showLogin);
router.post('/login', requireGuest, loginLimiter, loginRequest, authController.login);
router.post('/logout', requireAuth, authController.logout);

module.exports = router;
