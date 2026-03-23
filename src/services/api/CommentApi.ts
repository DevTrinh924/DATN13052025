import axios from 'axios';
// Đường dẫn API cho bình luận
const COMMENT_API_URL = 'http://localhost:3000/api/comment';
// Định nghĩa kiểu dữ liệu cho Comment
import type {Comment} from '../../types/models';
// Lấy danh sách bình luận
export const getComments = async (): Promise<Comment[]> => {
  try {
    const response = await axios.get(`${COMMENT_API_URL}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching comments:", error);
    throw error;
  }
};
// Xác nhận bình luận
export const approveComment = async (id: number): Promise<void> => {
  try {
    await axios.put(`${COMMENT_API_URL}/${id}/approve`);
  } catch (error) {
    console.error("Error approving comment:", error);
    throw error;
  }
};
// Tạo mới bình luận

export const createComment = async (commentData: {
  SoSao: number;
  BinhLuan: string;
  MaSanPham: number;
}): Promise<void> => {
  try {
    await axios.post(`${COMMENT_API_URL}`, commentData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  } catch (error) {
    console.error("Error creating comment:", error);
    throw error;
  }
};
// Cập nhật bình luận
export const rejectComment = async (id: number): Promise<void> => {
  try {
    await axios.put(`${COMMENT_API_URL}/${id}/reject`);
  } catch (error) {
    console.error("Error rejecting comment:", error);
    throw error;
  }
};
// Xóa bình luận
export const deleteComment = async (id: number): Promise<void> => {
  try {
    await axios.delete(`${COMMENT_API_URL}/${id}`);
  } catch (error) {
    console.error("Error deleting comment:", error);
    throw error;
  }
};