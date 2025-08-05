const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/home', verifyToken, productController.getHome);
router.get('/category/:name', verifyToken, productController.getCategory);
router.get('/search', verifyToken, productController.searchProduct);

router.get('/:id', verifyToken, productController.getProduct);



module.exports = router;