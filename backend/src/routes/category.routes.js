const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/Categories.controller");
const upload = require("../utils/upload");
// Lấy tất cả danh mục
router.get("/", categoryController.getAllCategories);
// Lấy danh mục theo ID
router.get("/:id", categoryController.getCategoryById);
// Tạo mới danh mục
router.post("/", upload.single("hinh_dm"), categoryController.createCategory);
// Cập nhật danh mục theo ID
router.put("/:id", upload.single("hinh_dm"), categoryController.updateCategory);
// Xóa danh mục theo ID
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;