


require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('\n🔧 ĐANG KIỂM TRA CẤU HÌNH EMAIL...\n');
  
  console.log('📧 EMAIL_USER:', process.env.EMAIL_USER);
  console.log('🔑 EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ Đã cấu hình' : '❌ Chưa cấu hình');
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('\n❌ LỖI: EMAIL_USER hoặc EMAIL_PASS chưa được cấu hình trong file .env');
    console.log('Vui lòng cập nhật file .env với thông tin email hợp lệ');
    return;
  }
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });
  
  try {
    console.log('\n📡 Đang kiểm tra kết nối SMTP...');
    await transporter.verify();
    console.log('✅ Kết nối SMTP thành công!');
    
    console.log('\n📧 Đang gửi email test...');
    const info = await transporter.sendMail({
      from: `"Jewelry Shop" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "✅ Test Email - Jewelry Shop",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #b8860b, #8b691b); padding: 20px; text-align: center; border-radius: 10px;">
            <h2 style="color: white; margin: 0;">Jewelry Shop</h2>
          </div>
          <div style="padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; margin-top: 20px;">
            <h3 style="color: #b8860b;">✅ Cấu hình email thành công!</h3>
            <p>Nếu bạn nhận được email này, hệ thống gửi email đã hoạt động bình thường.</p>
            <p>Chức năng quên mật khẩu sẽ hoạt động tốt.</p>
            <hr>
            <p style="color: #666; font-size: 12px;">Thời gian: ${new Date().toLocaleString('vi-VN')}</p>
          </div>
        </div>
      `
    });
    
    console.log('✅ Email test đã được gửi thành công!');
    console.log('📨 Message ID:', info.messageId);
    console.log('\n💡 Vui lòng kiểm tra hộp thư của bạn (cả thư mục Spam)');
    console.log('📧 Đã gửi đến:', process.env.EMAIL_USER);
    console.log('\n✨ Cấu hình email hoạt động bình thường!\n');
    
  } catch (error) {
    console.error('\n❌ KIỂM TRA EMAIL THẤT BẠI!');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n🔑 LỖI XÁC THỰC:');
      console.log('1. Bạn cần sử dụng App Password, không phải mật khẩu Gmail thường');
      console.log('2. Đảm bảo đã bật xác minh 2 bước cho tài khoản Gmail');
      console.log('3. Tạo App Password tại: https://myaccount.google.com/apppasswords');
      console.log('4. Copy mật khẩu 16 chữ số và dán vào EMAIL_PASS trong file .env');
    }
    
    if (error.code === 'ECONNECTION') {
      console.log('\n🌐 LỖI KẾT NỐI:');
      console.log('1. Kiểm tra kết nối internet');
      console.log('2. Đảm bảo không có tường lửa chặn kết nối SMTP');
      console.log('3. Thử tắt VPN nếu đang sử dụng');
    }
    
    console.log('\n');
  }
}

testEmail();