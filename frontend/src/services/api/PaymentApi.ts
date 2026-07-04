// PaymentApi.ts
import axios from 'axios';
// Địa chỉ API cho thanh toán
const API_URL = 'http://localhost:3000/api/payment';
// Lấy thông tin thanh toán
export const createVnpayPayment = async (data: {
  amount: number;
  orderId: string;
  bankCode?: string;
  orderInfo: string;
  orderType: string;
}) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Người dùng chưa đăng nhập');
    }

    const response = await axios.post(`${API_URL}/vnpay_create`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Lỗi khi tạo thanh toán VNPAY:', error);
    throw error;
  }
};