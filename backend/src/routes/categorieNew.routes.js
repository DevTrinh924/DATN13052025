const express = require('express');
const router = express.Router();
const controller = require('../controllers/categorieNew.controller');

// lấy tất cả danh mục
router.get('/', controller.getAllCategories);
// Lấy danh mục theo ID
router.get('/:id', controller.getCategoryById);
// Tạo mới danh mục
router.post('/', controller.createCategory);
// Cập nhật danh mục theo ID
router.put('/:id', controller.updateCategory);
// Xóa danh mục theo ID
router.delete('/:id', controller.deleteCategory);

module.exports = router;