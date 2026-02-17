const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { ensureAuthenticated } = require('../middlewares/auth');

router.use(ensureAuthenticated);

router.get('/active', reportController.getActiveVisitors);
router.get('/daily', reportController.getDailyLog);
router.get('/export', reportController.exportCSV);

module.exports = router;
