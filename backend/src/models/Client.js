const db = require('../config/db');
const bcrypt = require('bcryptjs');

class Client {
  // Lấy tất cả khách hàng
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM khachhang');
    return rows;
  }
  
  // Lấy khách hàng theo email
  static async getByEmail(email) {
    const [rows] = await db.query('SELECT * FROM khachhang WHERE Email = ?', [email]);
    return rows[0];
  }
  
  // Lấy khách hàng theo ID
  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM khachhang WHERE MaKhachHang = ?', [id]);
    return rows[0];
  }
  
  // Tạo mới khách hàng
  static async create(clientData) {
    const { HoTen, Email, MatKhau, DiaChi, SoDienThoai, VaiTro, avatar } = clientData;
    
    const hashedPassword = await bcrypt.hash(MatKhau, 10);
    
    const [result] = await db.query(
      'INSERT INTO khachhang (HoTen, Email, MatKhau, DiaChi, SoDienThoai, VaiTro, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [HoTen, Email, hashedPassword, DiaChi, SoDienThoai, VaiTro || 'user', avatar || '']
    );
    return result.insertId;
  }
  
  // Cập nhật thông tin khách hàng
  static async update(id, clientData) {
    const { HoTen, Email, MatKhau, DiaChi, SoDienThoai, VaiTro, avatar } = clientData;
    
    let updateQuery = 'UPDATE khachhang SET ';
    const queryParams = [];
    const updates = [];
    
    if (HoTen !== undefined) {
      updates.push('HoTen = ?');
      queryParams.push(HoTen);
    }
    if (Email !== undefined) {
      updates.push('Email = ?');
      queryParams.push(Email);
    }
    if (DiaChi !== undefined) {
      updates.push('DiaChi = ?');
      queryParams.push(DiaChi);
    }
    if (SoDienThoai !== undefined) {
      updates.push('SoDienThoai = ?');
      queryParams.push(SoDienThoai);
    }
    if (VaiTro !== undefined) {
      updates.push('VaiTro = ?');
      queryParams.push(VaiTro);
    }
    if (avatar !== undefined) {
      updates.push('avatar = ?');
      queryParams.push(avatar);
    }
    
    if (MatKhau) {
      const hashedPassword = await bcrypt.hash(MatKhau, 10);
      updates.push('MatKhau = ?');
      queryParams.push(hashedPassword);
    }
    
    updateQuery += updates.join(', ');
    updateQuery += ' WHERE MaKhachHang = ?';
    queryParams.push(id);
    
    await db.query(updateQuery, queryParams);
  }
  
  // Xóa khách hàng
  static async delete(id) {
    await db.query('DELETE FROM khachhang WHERE MaKhachHang = ?', [id]);
  }
  
  // Cập nhật mật khẩu
  static async updatePassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.query(
      'UPDATE khachhang SET MatKhau = ? WHERE MaKhachHang = ?',
      [hashedPassword, id]
    );
  }
  
  // Cập nhật OTP
  static async updateOtp(id, otp) {
    const expireTime = new Date(Date.now() + 10 * 60 * 1000); // 10 phút
    await db.query(
      'UPDATE khachhang SET otp = ?, otpExpire = ? WHERE MaKhachHang = ?',
      [otp, expireTime, id]
    );
  }
  
  // Xác minh OTP
  static async verifyOtp(id, otp) {
    const [rows] = await db.query(
      'SELECT * FROM khachhang WHERE MaKhachHang = ? AND otp = ? AND otpExpire > NOW()',
      [id, otp]
    );
    return rows.length > 0;
  }
  
  // Đặt lại mật khẩu và xóa OTP
  static async resetPassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.query(
      'UPDATE khachhang SET MatKhau = ?, otp = NULL, otpExpire = NULL WHERE MaKhachHang = ?',
      [hashedPassword, id]
    );
  }
}

module.exports = Client;