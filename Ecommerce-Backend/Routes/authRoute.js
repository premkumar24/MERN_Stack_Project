var express = require('express');
const authMiddleware = require('../Middlewares/authMiddleware');
const { login, register,getProfile,updateProfile } = require('../Controllers/authController');
var router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.get('/',authMiddleware,getProfile);
router.put('/',authMiddleware,updateProfile);

module.exports = router;