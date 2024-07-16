const express = require('express');
const { register, login, category } = require('../controllers/userController');
const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.get('./category', login );

module.exports = router;
