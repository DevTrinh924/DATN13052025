// backend/routes/Yeuthich.routes.js
const express = require("express");
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const YeuthichController = require("../controllers/Yeuthich.controller");

// Routes public - không cần đăng nhập
// Lấy tất cả sản phẩm yêu thích công khai
router.get("/all", YeuthichController.getAllFavoritesPublic);
// Routes cần xác thực - yêu cầu đăng nhập
// Lấy tất cả sản phẩm yêu thích của người dùng hiện tại
router.get("/", authMiddleware, YeuthichController.getAllFavorites);
// Thêm sản phẩm vào danh sách yêu thích
router.post("/", authMiddleware, YeuthichController.addFavorite);
// Lấy thông tin chi tiết sản phẩm yêu thích theo ID
router.get("/:id", authMiddleware, YeuthichController.getFavoriteById);
// Cập nhật sản phẩm yêu thích
router.post("/add", authMiddleware, YeuthichController.addToWishlist);
// Xóa sản phẩm khỏi danh sách yêu thích
router.delete("/product/:MaSanPham", authMiddleware, YeuthichController.deleteFavorite);

module.exports = router;