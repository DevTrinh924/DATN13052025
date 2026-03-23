const express = require('express');
const router = express.Router();
const CartController = require('../controllers/Cart.controller');
const { authMiddleware } = require('../middlewares/authMiddleware');
// Lấy tất cả sản phẩm trong giỏ hàng
router.get('/',authMiddleware, CartController.getCart);
// Thêm sản phẩm vào giỏ hàng
router.post('/',authMiddleware, CartController.addToCart);
// Cập nhật sản phẩm trong giỏ hàng
router.put('/:id',authMiddleware, CartController.updateCartItem);
// Xóa sản phẩm khỏi giỏ hàng
router.delete('/:id',authMiddleware, CartController.removeFromCart);
// Xóa toàn bộ sản phẩm trong giỏ hàng
router.delete('/',authMiddleware, CartController.clearCart);
// Lấy số lượng sản phẩm trong giỏ hàng
router.get('/count', authMiddleware, CartController.getCartCount);
module.exports = router;