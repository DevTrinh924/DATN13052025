// backend/routes/Payment.routes.js
const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/Payment.Controller');
const { authMiddleware } = require('../middlewares/authMiddleware');
// Tạo mới đơn hàng
router.post('/vnpay_create', authMiddleware, PaymentController.createVnpayPayment);
// Lấy thông tin đơn hàng
router.get('/vnpay_return', PaymentController.vnpayReturn);

module.exports = router;