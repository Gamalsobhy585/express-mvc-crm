const { Router } = require('express');

const router = Router();

router.use(require('./auth'));
router.use(require('./web'));
router.use(require('./locations'));
router.use(require('./customers'));
router.use(require('./profile'));

module.exports = router;
