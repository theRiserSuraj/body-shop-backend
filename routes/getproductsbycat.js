const express = require('express');
const router = express.Router();
const productController = require('../controllers/getproductsbycategoryId');

router.get('/getproductsbycat_id', productController.getProductsByCategory);

module.exports = router;
