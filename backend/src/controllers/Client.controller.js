const Client = require('../models/Client');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Cấu hình gmail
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

// Hàm để lấy URL của hình ảnh
const getImageUrl = (filename) => {
  if (!filename) return null;
  return `/uploads/${filename}`;
};

// Controller cho các chức năng liên quan đến khách hàng
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.getAll();
    const clientsWithImageUrl = clients.map((client) => ({
      ...client,
      avatar: client.avatar ? getImageUrl(client.avatar) : null,
    }));
    res.json(clientsWithImageUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy thông tin khách hàng theo ID
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.getById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    }
    res.json({
      ...client,
      avatar: getImageUrl(client.avatar),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tạo mới khách hàng
exports.createClient = async (req, res) => {
  try {
    const { HoTen, Email, MatKhau, DiaChi, SoDienThoai, VaiTro } = req.body;
    let avatarFilename = req.file ? req.file.filename : '';

    const clientData = {
      HoTen,
      Email,
      MatKhau,
      DiaChi,
      SoDienThoai,
      VaiTro: VaiTro || 'user',
      avatar: avatarFilename
    };

    const id = await Client.create(clientData);
    res.status(201).json({ id, ...clientData, avatar: getImageUrl(avatarFilename) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Cập nhật thông tin khách hàng
exports.updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const currentClient = await Client.getById(id);
    if (!currentClient) {
      return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    }

    let avatarFilename = currentClient.avatar;
    if (req.file) {
      if (currentClient.avatar) {
        const oldImagePath = path.join(__dirname, '../../uploads', currentClient.avatar);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      avatarFilename = req.file.filename;
    }

    const clientData = {
      HoTen: req.body.HoTen || currentClient.HoTen,
      Email: req.body.Email || currentClient.Email,
      DiaChi: req.body.DiaChi || currentClient.DiaChi,
      SoDienThoai: req.body.SoDienThoai || currentClient.SoDienThoai,
      VaiTro: req.body.VaiTro || currentClient.VaiTro,
      avatar: avatarFilename
    };

    if (req.body.MatKhau) {
      clientData.MatKhau = req.body.MatKhau;
    }

    await Client.update(id, clientData);
    res.json({ id, ...clientData, avatar: getImageUrl(avatarFilename) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Xóa khách hàng
exports.deleteClient = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.getById(id);
    
    if (client && client.avatar) {
      const imagePath = path.join(__dirname, '../../uploads', client.avatar);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Client.delete(id);
    res.json({ message: 'Xóa khách hàng thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Đăng nhập
exports.login = async (req, res) => {
  try {
    const { Email, MatKhau } = req.body;
    const client = await Client.getByEmail(Email);
    
    if (!client) {
      return res.status(401).json({ success: false, message: 'Email không tồn tại' });
    }

    const isMatch = await bcrypt.compare(MatKhau, client.MatKhau);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Mật khẩu không đúng' });
    }

    const token = jwt.sign(
      { 
        MaKhachHang: client.MaKhachHang, 
        Email: client.Email, 
        VaiTro: client.VaiTro 
      }, 
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ 
      success: true, 
      token,
      user: {
        MaKhachHang: client.MaKhachHang,
        HoTen: client.HoTen,
        Email: client.Email,
        VaiTro: client.VaiTro,
        avatar: client.avatar ? `/uploads/${client.avatar}` : null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Đăng ký
exports.register = async (req, res) => {
  try {
    const { HoTen, Email, MatKhau, DiaChi, SoDienThoai } = req.body;
    
    const existingClient = await Client.getByEmail(Email);
    if (existingClient) {
      return res.status(400).json({ success: false, message: 'Email đã được sử dụng' });
    }

    const clientData = {
      HoTen,
      Email,
      MatKhau,
      DiaChi: DiaChi || '',
      SoDienThoai: SoDienThoai || '',
      VaiTro: 'user',
      avatar: req.file ? req.file.filename : ''
    };

    const id = await Client.create(clientData);
    
    const token = jwt.sign(
      { 
        MaKhachHang: id, 
        Email: clientData.Email, 
        VaiTro: clientData.VaiTro 
      }, 
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).json({ 
      success: true, 
      token,
      user: {
        MaKhachHang: id,
        HoTen: clientData.HoTen,
        Email: clientData.Email,
        VaiTro: clientData.VaiTro,
        avatar: clientData.avatar ? `/uploads/${clientData.avatar}` : null
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Lấy thông tin người dùng hiện tại
exports.getCurrentUser = async (req, res) => {
  try {
    const client = await Client.getById(req.user.MaKhachHang);
    if (!client) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }
    
    res.json({
      success: true,
      user: {
        ...client,
        avatar: client.avatar ? `/uploads/${client.avatar}` : null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Gửi OTP
exports.sendOtp = async (req, res) => {
  try {
    const { Email } = req.body;
    
    console.log('\n=== GỬI OTP ===');
    console.log('Email:', Email);
    
    // Kiểm tra email có tồn tại không
    const client = await Client.getByEmail(Email);
    if (!client) {
      console.log('❌ Email không tồn tại trong database');
      return res.status(404).json({ 
        success: false, 
        message: 'Email không tồn tại trong hệ thống' 
      });
    }
    
    console.log('✅ Tìm thấy khách hàng:', client.HoTen);
    
    // Tạo OTP 6 số
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('🔐 OTP tạo:', otp);
    
    // Kiểm tra cấu hình email
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('❌ Cấu hình email chưa đúng');
      return res.status(500).json({ 
        success: false, 
        message: 'Lỗi cấu hình email. Vui lòng liên hệ quản trị viên.' 
      });
    }
    
    // Kiểm tra kết nối SMTP
    try {
      await transporter.verify();
      console.log('✅ Kết nối SMTP thành công');
    } catch (verifyError) {
      console.log('❌ Kết nối SMTP thất bại:', verifyError.message);
      return res.status(500).json({ 
        success: false, 
        message: 'Không thể kết nối đến server email. Vui lòng thử lại sau.' 
      });
    }
    
    // Gửi email OTP
    const mailOptions = {
      from: `"Jewelry Shop" <${process.env.EMAIL_USER}>`,
      to: Email,
      subject: 'Mã OTP đặt lại mật khẩu - Jewelry Shop',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <div style="background: linear-gradient(135deg, #b8860b, #8b691b); padding: 30px 20px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">💎 Jewelry Shop</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">Trang sức cao cấp</p>
          </div>
          <div style="padding: 30px;">
            <h2 style="color: #333; margin-top: 0;">Xin chào ${client.HoTen},</h2>
            <p style="color: #666; line-height: 1.6;">Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. Vui lòng sử dụng mã OTP dưới đây để xác nhận:</p>
            <div style="background: linear-gradient(135deg, #f8f9fa, #e9ecef); padding: 25px; text-align: center; border-radius: 12px; margin: 25px 0; border: 1px dashed #b8860b;">
              <div style="font-size: 42px; font-weight: bold; letter-spacing: 8px; color: #b8860b; font-family: monospace;">${otp}</div>
              <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">Mã có hiệu lực trong 10 phút</p>
            </div>
            <div style="background-color: #fff3e0; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; color: #856404; font-size: 14px;">⚠️ <strong>Lưu ý:</strong> Không chia sẻ mã OTP này với bất kỳ ai.</p>
            </div>
            <hr style="margin: 25px 0; border: none; border-top: 1px solid #e0e0e0;">
            <p style="color: #999; font-size: 12px; text-align: center;">Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.<br>© 2024 Jewelry Shop. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email đã gửi thành công! Message ID:', info.messageId);
    
    // Lưu OTP vào database
    await Client.updateOtp(client.MaKhachHang, otp);
    console.log('✅ OTP đã lưu vào database');
    console.log('=== KẾT THÚC GỬI OTP ===\n');
    
    res.json({ 
      success: true, 
      message: 'OTP đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư (cả spam).' 
    });
  } catch (error) {
    console.error('\n❌ LỖI GỬI OTP:');
    console.error('Chi tiết lỗi:', error);
    console.error('=== KẾT THÚC LỖI ===\n');
    
    res.status(500).json({ 
      success: false, 
      message: 'Không thể gửi OTP. Vui lòng kiểm tra lại email hoặc thử lại sau.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Xác nhận OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { Email, OTP } = req.body;
    
    console.log('\n=== XÁC NHẬN OTP ===');
    console.log('Email:', Email);
    console.log('OTP:', OTP);
    
    // Kiểm tra email có tồn tại không
    const client = await Client.getByEmail(Email);
    if (!client) {
      console.log('❌ Email không tồn tại');
      return res.status(404).json({ 
        success: false, 
        message: 'Email không tồn tại trong hệ thống' 
      });
    }
    
    // Kiểm tra OTP có khớp không
    const isValid = await Client.verifyOtp(client.MaKhachHang, OTP);
    if (!isValid) {
      console.log('❌ OTP không đúng hoặc đã hết hạn');
      return res.status(400).json({ 
        success: false, 
        message: 'Mã OTP không đúng hoặc đã hết hạn' 
      });
    }
    
    console.log('✅ Xác nhận OTP thành công');
    console.log('=== KẾT THÚC XÁC NHẬN ===\n');
    
    res.json({ 
      success: true, 
      message: 'Xác nhận OTP thành công' 
    });
  } catch (error) {
    console.error('\n❌ LỖI XÁC NHẬN OTP:', error);
    console.log('=== KẾT THÚC LỖI ===\n');
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Đặt lại mật khẩu
exports.resetPassword = async (req, res) => {
  try {
    const { Email, MatKhau } = req.body;
    
    console.log('\n=== ĐẶT LẠI MẬT KHẨU ===');
    console.log('Email:', Email);
    
    // Kiểm tra email có tồn tại không
    const client = await Client.getByEmail(Email);
    if (!client) {
      console.log('❌ Email không tồn tại');
      return res.status(404).json({ 
        success: false, 
        message: 'Email không tồn tại trong hệ thống' 
      });
    }
    
    // Cập nhật mật khẩu mới và xóa OTP
    await Client.resetPassword(client.MaKhachHang, MatKhau);
    
    console.log('✅ Đặt lại mật khẩu thành công');
    console.log('=== KẾT THÚC ĐẶT LẠI ===\n');
    
    res.json({ 
      success: true, 
      message: 'Đặt lại mật khẩu thành công' 
    });
  } catch (error) {
    console.error('\n❌ LỖI ĐẶT LẠI MẬT KHẨU:', error);
    console.log('=== KẾT THÚC LỖI ===\n');
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};