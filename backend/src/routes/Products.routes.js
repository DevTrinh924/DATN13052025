const express = require('express');
const router = express.Router();
const productsController = require('../controllers/Products.controller');
const upload = require('../utils/upload');
// Lấy tất cả sản phẩm  
router.get('/', productsController.getAllProducts);
// Lấy sản phẩm theo ID
router.get('/:id', productsController.getProductById);
// Tạo mới sản phẩm
router.post('/', upload.single('Hinh'), productsController.createProduct); 
// Cập nhật sản phẩm theo ID
router.put('/:id', upload.single('Hinh'), productsController.updateProduct);
// Xóa sản phẩm theo ID
router.delete('/:id', productsController.deleteProduct);
// Lấy sản phẩm theo danh mục
router.get('/category/:categoryId', productsController.getProductsByCategory);

module.exports = router;