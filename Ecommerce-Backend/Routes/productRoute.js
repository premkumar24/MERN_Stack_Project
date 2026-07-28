var express = require('express');
var multer = require('multer');
var upload = multer();
const authMiddleware = require('../Middlewares/authMiddleware');
const roleMiddelware = require('../Middlewares/roleMiddleware');
const { getAllProduct, addProduct, getProductById, updateProduct, deleteProduct } = require('../Controllers/productController');
var router = express.Router();


router.get('/', authMiddleware, getAllProduct);
router.get('/:id', authMiddleware, getProductById);
router.post('/addProduct', authMiddleware, roleMiddelware('admin'), upload.single('image'), addProduct);
router.put('/', authMiddleware, roleMiddelware('admin'), upload.single('image'), updateProduct);
router.delete('/:id', authMiddleware, roleMiddelware('admin'), deleteProduct);

module.exports = router;