const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.post('/add/:productId', verifyToken, cartController.addToCart);
router.get('/', verifyToken, cartController.viewCart);
router.post('/remove/:productId', verifyToken, cartController.removeFromCart);

module.exports = router;