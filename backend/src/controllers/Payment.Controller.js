// backend/controllers/Payment.Controller.js
const querystring = require('qs');
const crypto = require('crypto');
const vnpayConfig = require('../config/vnpay.config');
const Order = require('../models/Order');
const db = require('../config/db');

// Hàm loại bỏ dấu và ký tự đặc biệt
function removeDiacritics(str) {
  return str
    .normalize('NFD') // Phân tách chữ cái và dấu
    .replace(/[\u0300-\u036f]/g, '') // Xóa dấu
    .replace(/đ/g, 'd') // Thay đ thành d
    .replace(/Đ/g, 'D')
    .replace(/\s+/g, '_') // Thay space bằng _
    .replace(/[^a-zA-Z0-9_]/g, ''); // Xóa ký tự đặc biệt còn lại
}

// Hàm định dạng ngày tháng
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}
// Hàm sắp xếp đối tượng theo thứ tự alphabet
function sortObject(obj) {
  const sorted = {};
  const keys = Object.keys(obj).sort();
  
  keys.forEach(key => {
    sorted[key] = obj[key];
  });
  
  return sorted;
}

// Tạo URL thanh toán VNPAY
exports.createVnpayPayment = async (req, res) => {
  try {
    const { amount, orderId, bankCode, orderInfo } = req.body;
    
    if (!amount || !orderId || !orderInfo) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin bắt buộc (amount, orderId, orderInfo)'
      });
    }

    const ipAddr = req.headers['x-forwarded-for'] || 
      req.connection.remoteAddress || 
      req.socket.remoteAddress || 
      req.connection.socket.remoteAddress;

    const tmnCode = vnpayConfig.vnp_TmnCode;
    const secretKey = vnpayConfig.vnp_HashSecret;
    let vnpUrl = vnpayConfig.vnp_Url;
    const returnUrl = vnpayConfig.vnp_ReturnUrl;

    const date = new Date();
    const createDate = formatDate(date);
    const expireDate = formatDate(new Date(date.getTime() + 15 * 60 * 1000));

    // Sanitize orderInfo: loại dấu và special chars
    const sanitizedOrderInfo = removeDiacritics(orderInfo);

    let vnp_Params = {
      vnp_Version: vnpayConfig.vnp_Version,
      vnp_Command: vnpayConfig.vnp_Command,
      vnp_TmnCode: tmnCode,
      vnp_Locale: vnpayConfig.vnp_Locale,
      vnp_CurrCode: vnpayConfig.vnp_CurrCode,
      vnp_TxnRef: orderId,
      vnp_OrderInfo: sanitizedOrderInfo,
      vnp_OrderType: vnpayConfig.vnp_OrderType,
      vnp_Amount: amount * 100, // Nhân 100 để chuyển sang VNĐ
      vnp_ReturnUrl: returnUrl,
      vnp_IpAddr: ipAddr,
      vnp_CreateDate: createDate,
      vnp_ExpireDate: expireDate,
    };

    if (bankCode) {
      vnp_Params['vnp_BankCode'] = bankCode;
    }

    // Sắp xếp tham số theo thứ tự alphabet
    vnp_Params = sortObject(vnp_Params);

    // Tạo chuỗi dữ liệu để hash - Bật encode: true để URL-encode values
    const signData = querystring.stringify(vnp_Params, { encode: true });
    
    // Tạo chữ ký với HashSecret
    const hmac = crypto.createHmac('sha512', vnpayConfig.vnp_HashSecret);
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
    
    // Thêm chữ ký vào params
    vnp_Params['vnp_SecureHash'] = signed;
    // Tạo URL thanh toán - Bật encode: true
    vnpUrl += '?' + querystring.stringify(vnp_Params, { encode: true });

    res.json({
      success: true,
      message: 'Tạo URL thanh toán thành công',
      paymentUrl: vnpUrl
    });

  } catch (error) {
    console.error('Lỗi khi tạo URL thanh toán VNPAY:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo URL thanh toán',
      error: error.message
    });
  }
}
// Xử lý kết quả trả về từ VNPAY
exports.vnpayReturn = async (req, res) => {
  try {
    let vnp_Params = req.query;
    
    // Lấy chữ ký từ VNPAY trả về
    const secureHash = vnp_Params['vnp_SecureHash'];
    
    // Loại bỏ các tham số không cần thiết
    delete vnp_Params['vnp_SecureHash'];
    delete vnp_Params['vnp_SecureHashType'];

    // Sắp xếp lại các tham số theo thứ tự alphabet
    vnp_Params = sortObject(vnp_Params);
    
    const secretKey = vnpayConfig.vnp_HashSecret;
    const signData = querystring.stringify(vnp_Params, { encode: true }); // Sửa encode: true
    const hmac = crypto.createHmac('sha512', secretKey);
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

    // Kiểm tra chữ ký
    if (secureHash !== signed) {
      return res.status(400).json({
        success: false,
        message: 'Chữ ký không hợp lệ'
      });
    }

    const orderId = vnp_Params['vnp_TxnRef'];
    const rspCode = vnp_Params['vnp_ResponseCode'];
    
    // Kiểm tra kết quả thanh toán
    if (rspCode === '00') {
      // Cập nhật trạng thái đơn hàng thành đã thanh toán
      await Order.updatePaymentStatus(orderId, 'da_thanh_toan');
      
      // Chuyển hướng về trang thông báo thành công
      return res.redirect(`http://localhost:5173/thanh-toan/thanh-cong?orderId=${orderId}`);
    } else {
      // Thanh toán thất bại
      return res.redirect(`http://localhost:5173/thanh-toan/that-bai?orderId=${orderId}`);
    }

  } catch (error) {
    console.error('Lỗi khi xử lý kết quả thanh toán:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi xử lý kết quả thanh toán',
      error: error.message
    });
  }
}