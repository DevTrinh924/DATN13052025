const express = require("express");
const router = express.Router();
const commentController = require("../controllers/Comment.controller");
const { authMiddleware } = require('../middlewares/authMiddleware');
//Tạo mới bình luận
router.post("/", authMiddleware, commentController.createComment);
// Lấy bình luận theo ID
router.get("/", commentController.getAllComments);
// Phê duyệt bình luận theo ID
router.put("/:id/approve", commentController.approveComment);
// Từ chối bình luận theo ID
router.put("/:id/reject", commentController.rejectComment);
// Xóa bình luận theo ID
router.delete("/:id", commentController.deleteComment);

module.exports = router;