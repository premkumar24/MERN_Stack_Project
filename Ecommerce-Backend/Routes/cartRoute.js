var express = require('express');
const authMiddleware = require('../Middlewares/authMiddleware');
const { getCartByUser, addToCart ,removeCart} = require('../Controllers/cartController');
var router = express.Router();

router.get('/:id',authMiddleware, getCartByUser);
router.post('/',authMiddleware, addToCart);
router.delete('/',authMiddleware,removeCart);

module.exports = router;