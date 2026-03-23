const db = require('../config/db');

class Yeuthich {
  // Lấy tất cả sản phẩm yêu thích
   static async getAll() {
    const [rows] = await db.query(`
      SELECT yt.*, sp.TenSanPham, sp.Gia, sp.Hinh AS SanPhamHinh, sp.Size, sp.ChatLieu, sp.NoiDungChiTiet,
             dm.TenDanMuc, kh.HoTen, kh.avatar AS KhachHangAvatar 
      FROM yeuthich yt
      JOIN sanpham sp ON yt.MaSanPham = sp.MaSanPham
      JOIN danhmucsanpham dm ON sp.MaDanMuc = dm.MaDanMuc
      JOIN khachhang kh ON yt.MaKhachHang = kh.MaKhachHang
      ORDER BY yt.NgayThem DESC
    `);
    return rows;
  }

  // Lấy sản phẩm yêu thích theo mã khách hàng và mã sản phẩm
  static async getById({ MaKhachHang, MaSanPham }) {
    const [rows] = await db.query(`
      SELECT yt.*, 
             sp.TenSanPham, sp.Gia, sp.Hinh AS SanPhamHinh, sp.Size, sp.ChatLieu, sp.NoiDungChiTiet,
             dm.TenDanMuc, 
             kh.HoTen, kh.avatar AS KhachHangAvatar
      FROM yeuthich yt
      JOIN sanpham sp ON yt.MaSanPham = sp.MaSanPham
      JOIN danhmucsanpham dm ON sp.MaDanMuc = dm.MaDanMuc
      JOIN khachhang kh ON yt.MaKhachHang = kh.MaKhachHang
      WHERE yt.MaKhachHang = ? AND yt.MaSanPham = ?
    `, [MaKhachHang, MaSanPham]);
    return rows[0];
  }
// Thêm sản phẩm vào danh sách yêu thích
  static async create({ MaKhachHang, MaSanPham }) {
    await db.query(
      'INSERT INTO yeuthich (MaKhachHang, MaSanPham, NgayThem) VALUES (?, ?, NOW())',
      [MaKhachHang, MaSanPham]
    );
  }
// Cập nhật sản phẩm yêu thích
static async delete({ MaKhachHang, MaSanPham }) {
  await db.query(
    'DELETE FROM yeuthich WHERE MaKhachHang = ? AND MaSanPham = ?',
    [MaKhachHang, MaSanPham]
  );
}
  // Kiểm tra sản phẩm đã yêu thích hay chưa
static async checkExisting({ MaKhachHang, MaSanPham }) {
  const [rows] = await db.query(
    'SELECT * FROM yeuthich WHERE MaKhachHang = ? AND MaSanPham = ?',
    [MaKhachHang, MaSanPham]
  );
  return rows.length > 0;
}
}


module.exports = Yeuthich;