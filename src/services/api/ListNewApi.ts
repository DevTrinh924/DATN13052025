import axios from 'axios';
// Đường dẫn API cho tin tức
const API_URL = 'http://localhost:3000/api/listnew';
// Định nghĩa kiểu dữ liệu cho News
import type {News} from '../../types/models';
// Định nghĩa kiểu dữ liệu cho NewsResponse
// Đây là kiểu dữ liệu trả về từ API khi lấy danh sách tin tức
// Nó có thể chứa một mảng tin tức hoặc một đối tượng tin tức đơn lẻ
// message là một chuỗi tùy chọn chứa thông điệp lỗi
type NewsResponse = {
  success: boolean;
  data: News | News[];
  message?: string;
};
// Lấy danh sách tin tức
export const getNews = async (): Promise<News[]> => {
  const response = await axios.get(API_URL);
  return Array.isArray(response.data.data) ? response.data.data : [response.data.data];
};
// Lấy thông tin chi tiết của một tin tức
export const getNewsById = async (id: number): Promise<News> => {
  try {
    const response = await axios.get<NewsResponse>(`${API_URL}/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Dữ liệu không hợp lệ');
    }

    const newsData = response.data.data;
    if (Array.isArray(newsData)) {
      if (newsData.length === 0) {
        throw new Error('Không tìm thấy tin tức.');
      }
      return newsData[0];
    }
    return newsData;
  } catch (error: any) {
    console.error('API Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Không thể tải thông tin tin tức');
  }
};
// Lấy danh sách tin tức theo danh mục
export const getNewsByCategory = async (categoryId: number): Promise<News[]> => {
  try {
    const response = await axios.get<NewsResponse>(`${API_URL}/category/${categoryId}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Dữ liệu không hợp lệ');
    }

    return Array.isArray(response.data.data) ? response.data.data : [response.data.data];
  } catch (error: any) {
    console.error('API Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Không thể tải danh sách tin tức');
  }
};
// Tạo mới tin tức
export const createNews = async (newsData: FormData): Promise<News> => {
  const response = await axios.post(API_URL, newsData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data.data;
};
// Cập nhật tin tức
export const updateNews = async (id: number, newsData: FormData): Promise<News> => {
  const response = await axios.put(`${API_URL}/${id}`, newsData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data.data;
};
// Xoá tin tức
export const deleteNews = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
// Lấy danh sách danh mục tin tức
export const getNewsCategories = async (): Promise<any[]> => {
  const response = await axios.get('http://localhost:3000/api/categorienew');
  return response.data.data;
};