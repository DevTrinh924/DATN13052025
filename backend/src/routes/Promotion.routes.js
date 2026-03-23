const express = require('express');
const router = express.Router();
const PromotionController = require('../controllers/Promotion.controller');
const { authMiddleware } = require('../middlewares/authMiddleware');
const upload = require('../utils/upload');
// Lấy tất cả mã giảm giá
router.get('/', PromotionController.getAllPromotions);
// Lấy mã giảm giá theo ID
router.get('/:id', authMiddleware, PromotionController.getPromotionById);
// Tạo mới mã giảm giá
router.post('/', authMiddleware, upload.single('hinh_TM'), PromotionController.createPromotion);
// Áp dụng mã giảm giá
router.post('/apply', authMiddleware, PromotionController.applyPromotion);
// Cập nhật mã giảm giá theo ID
router.put('/:id', authMiddleware, upload.single('hinh_TM'), PromotionController.updatePromotion);
// Xóa mã giảm giá theo ID
router.delete('/:id', authMiddleware, PromotionController.deletePromotion);

module.exports = router;