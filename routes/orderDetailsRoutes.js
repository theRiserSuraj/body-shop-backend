const express = require('express');
const { createOrderDetail } = require('../controllers/orderDetailController');
const auth = require('../middlewares/tokenVerify');
const verifyToken = require('../middlewares/tokenVerify');
const router = express.Router();

router.post('/createorderdetail',  createOrderDetail);

module.exports = router;
