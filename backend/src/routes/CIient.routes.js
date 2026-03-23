const express = require('express');
const router = express.Router();
const clientController = require("../controllers/Client.controller");
const upload = require('../utils/upload');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Đăng nhập, đăng ký
router.post('/login', clientController.login);
router.post('/register', upload.single('avatar'), clientController.register);

// Quên mật khẩu - OTP flow
router.post('/send-otp', clientController.sendOtp);
router.post('/verify-otp', clientController.verifyOtp);
router.post('/reset-password', clientController.resetPassword);

// Lấy thông tin người dùng hiện tại
router.get('/me', authMiddleware, clientController.getCurrentUser);

// Lấy tất cả người dùng
router.get('/', authMiddleware, clientController.getAllClients);

// Lấy người dùng theo ID
router.get('/:id', authMiddleware, clientController.getClientById);

// Tạo mới người dùng
router.post('/', authMiddleware, upload.single('avatar'), clientController.createClient);

// Cập nhật người dùng theo ID
router.put('/:id', authMiddleware, upload.single('avatar'), clientController.updateClient);

// Xóa người dùng theo ID
router.delete('/:id', authMiddleware, clientController.deleteClient);

module.exports = router;