const express = require('express');
const router = express.Router();
const visitController = require('../controllers/visitController');
const { ensureAuthenticated } = require('../middlewares/auth');

router.use(ensureAuthenticated);

router.get('/check-in', visitController.getCheckIn);
router.post('/check-in', visitController.postCheckIn);

router.get('/check-out', visitController.getCheckOut);
router.get('/checkout-search', visitController.searchCheckOut); // Search by pass code
router.post('/checkout-confirm', visitController.processCheckOut);

module.exports = router;
