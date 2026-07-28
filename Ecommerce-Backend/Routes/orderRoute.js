var express = require('express');
const { getOrderByUser, addOrder} = require('../Controllers/orderController');
const authMiddleware = require('../Middlewares/authMiddleware');
var router = express.Router();

router.get('/:id',authMiddleware, getOrderByUser);
router.post('/',authMiddleware, addOrder);

module.exports = router;