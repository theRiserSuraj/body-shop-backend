const express = require('express');
const { getAllProducts, createProduct } = require('../controllers/productController');
const router = express.Router();

router.get('/getallproduct', getAllProducts);
router.post('/createproduct',  createProduct);

module.exports = router;
