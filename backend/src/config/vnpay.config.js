// backend/config/vnpay.config.js
// Cấu hình cho VNPAY
// module.exports là cách để xuất dữ liệu ham object từ một file JS. để file khác sửa dụng require hoặc impor
module.exports = {
  vnp_TmnCode: "1BCVWH0N", //Mã định danh website/merchant do VNPAY cấp. Dùng để biết “ai” đang yêu cầu thanh toán. 
  vnp_HashSecret: "FIKQOVKW0L89DAE8PLNK9GI564CB3413", // Khoá bí mật để ký và xác minh giao dịch. khóa này được cung cấp bởi VNPAY khi đăng ký dịch vụ.
  vnp_Url: "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html",// URL của cổng thanh toán VNPAY. Sử dụng sandbox cho môi trường thử nghiệm.
  vnp_ReturnUrl: "http://localhost:3000/api/payment/vnpay_return", // Đảm bảo URL này đúng và server đang chạy
  vnp_Api: "https://sandbox.vnpayment.vn/merchant_webapi/api/transaction",// URL API để thực hiện các giao dịch thanh toán.
  vnp_Command: "pay",// Lệnh thanh toán
  vnp_Version: "2.1.0",// Phiên bản của API VNPAY
  vnp_CurrCode: "VND",// Mã tiền tệ sử dụng trong giao dịch
  vnp_Locale: "vn",// Ngôn ngữ hiển thị giao diện thanh toán
  vnp_OrderType: "jewelry", // Loại đơn hàng
};