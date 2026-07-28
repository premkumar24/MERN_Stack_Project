var express = require('express');
const { getChat,getDistinctChat,deleteChat } = require('../Controllers/chatController');
const authMiddleware = require('../Middlewares/authMiddleware');
const roleMiddelware = require('../Middlewares/roleMiddleware');
var router = express.Router();

router.get('/:id', authMiddleware, getChat);
router.get('/',authMiddleware,roleMiddelware('admin'),getDistinctChat);
router.delete('/',deleteChat);

module.exports = router;