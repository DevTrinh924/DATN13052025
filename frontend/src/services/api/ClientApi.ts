import axios from 'axios';

// Đường dẫn API
const API_URL = 'http://localhost:3000/api/client';

// Định nghĩa kiểu dữ liệu cho Client, AuthResponse
import type { Client, AuthResponse } from '../../types/models';

// Lấy token từ localStorage
const getToken = () => localStorage.getItem('token');

// Lấy danh sách khách hàng
export const getClients = async (): Promise<Client[]> => {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching clients:', error);
    return [];
  }
};

// Lấy thông tin chi tiết của một khách hàng
export const getClientById = async (id: number): Promise<Client | null> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching client:', error);
    return null;
  }
};

// Tạo mới khách hàng
export const createClient = async (clientData: FormData): Promise<Client | null> => {
  try {
    const response = await axios.post(API_URL, clientData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error creating client:', error);
    return null;
  }
};

// Cập nhật thông tin khách hàng
export const updateClient = async (id: number, clientData: FormData): Promise<Client | null> => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, clientData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating client:', error);
    return null;
  }
};

// Xoá khách hàng
export const deleteClient = async (id: number): Promise<boolean> => {
  try {
    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return true;
  } catch (error) {
    console.error('Error deleting client:', error);
    return false;
  }
};

// Đăng nhập
export const loginUser = async (credentials: { Email: string; MatKhau: string }): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Đăng nhập thất bại'
    };
  }
};

// Đăng ký
export const registerUser = async (userData: {
  HoTen: string;
  Email: string;
  MatKhau: string;
  DiaChi?: string;
  SoDienThoai?: string;
}): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Đăng ký thất bại'
    };
  }
};

// Kiểm tra xác thực người dùng
export const getCurrentUser = async (token: string): Promise<AuthResponse> => {
  try {
    const response = await axios.get(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Lỗi xác thực'
    };
  }
};

// Gửi OTP
export const sendOTP = async (email: string): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/send-otp`, { Email: email });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gửi OTP thất bại'
    };
  }
};

// Xác nhận OTP
export const verifyOTP = async (data: {
  email: string;
  otp: string;
}): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/verify-otp`, {
      Email: data.email,
      OTP: data.otp
    });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Xác nhận OTP thất bại'
    };
  }
};

// Đặt lại mật khẩu
export const resetPassword = async (data: {
  email: string;
  newPassword: string;
}): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/reset-password`, {
      Email: data.email,
      MatKhau: data.newPassword
    });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Đặt lại mật khẩu thất bại'
    };
  }
};