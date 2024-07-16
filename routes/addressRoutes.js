const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');

router.get('/get-address-by-user_id', addressController.getAddressByUserId);
router.post('/create_address', addressController.createAddress);

module.exports = router;
