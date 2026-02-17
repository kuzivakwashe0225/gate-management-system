const express = require('express');
const router = express.Router();
const visitorController = require('../controllers/visitorController');
const { ensureAuthenticated } = require('../middlewares/auth');

router.use(ensureAuthenticated);

router.get('/', visitorController.index);
router.get('/add', visitorController.create);
router.post('/', visitorController.store);
router.get('/search', visitorController.search);

module.exports = router;
