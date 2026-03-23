const express = require('express');
const router = express.Router();
const listnewController = require('../controllers/listnew.controller');
const upload = require('../utils/upload');

//Lấy tất cả tin tức
router.get('/', listnewController.getAllListnew);
// Lấy tin tức theo ID
router.get('/:id', listnewController.getNewsById);
// Tạo mới tin tức
router.post('/', upload.single('Hinh'), listnewController.createNews);
// Cập nhật tin tức
router.put('/:id', upload.single('Hinh'), listnewController.updateNews);
// Xóa tin tức
router.delete('/:id', listnewController.deleteNews);
// Lấy tin tức theo danh mục
router.get('/category/:categoryId', listnewController.getNewsByCategory);

module.exports = router;