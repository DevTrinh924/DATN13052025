import axios from 'axios';

const FAVORITES_API_URL = 'http://localhost:3000/api/yeuthich';
import type {Favorite} from '../../types/models';


// Hàm mới: Lấy tất cả sản phẩm yêu thích (không cần token)
export const getAllFavoritesPublic = async (): Promise<Favorite[]> => {
  try {
    const response = await axios.get<{data: Favorite[]}>(`${FAVORITES_API_URL}/all`);
    return response.data.data || [];
  } catch (error) {
    console.error("Error fetching all favorites:", error);
    return [];
  }
};

// Hàm mới: Lấy sản phẩm yêu thích theo ID (cần token)
export const getFavorites = async (token: string): Promise<Favorite[]> => {
  try {
    const response = await axios.get<{data: Favorite[]}>(FAVORITES_API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return [];
  }
};

// Hàm mới: Lấy chi tiết sản phẩm yêu thích theo ID (cần token)
export const getFavoriteDetail = async (id: string, token: string): Promise<Favorite | null> => {
  try {
    const response = await axios.get(`${FAVORITES_API_URL}/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching favorite detail:", error);
    return null;
  }
};
// Hàm mới: Thêm sản phẩm vào danh sách yêu thích (cần token)
export const addFavorite = async (MaKhachHang: number, MaSanPham: number, token: string): Promise<void> => {
  try {
    await axios.post(FAVORITES_API_URL, { MaKhachHang, MaSanPham }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error("Error adding favorite:", error);
    throw error;
  }
};
// Hàm mới: Xóa sản phẩm khỏi danh sách yêu thích (cần token)
export const deleteFavorite = async (MaSanPham: number, token: string): Promise<void> => {
  try {
    await axios.delete(`${FAVORITES_API_URL}/product/${MaSanPham}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error("Error deleting favorite:", error);
    throw error;
  }
};
// Hàm mới: Thêm sản phẩm vào danh sách yêu thích (cần token, không cần MaKhachHang)
export const addToWishlist = async (MaKhachHang: number, MaSanPham: number, token: string): Promise<void> => {
  try {
    await axios.post(`${FAVORITES_API_URL}/add`, { 
      MaKhachHang, 
      MaSanPham 
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    throw error;
  }
};


