const db = require('../config/db');

class Product {
  // Lấy tất cả sản phẩm
  static async getAll() {
    const [rows] = await db.query(`
      SELECT sp.*, dm.TenDanMuc 
      FROM sanpham sp
      JOIN danhmucsanpham dm ON sp.MaDanMuc = dm.MaDanMuc
    `);
    return rows;
  }
  // Lấy sản phẩm theo ID
  static async getById(id) {
    const [rows] = await db.query(`
      SELECT sp.*, dm.TenDanMuc 
      FROM sanpham sp
      JOIN danhmucsanpham dm ON sp.MaDanMuc = dm.MaDanMuc
      WHERE sp.MaSanPham = ?
    `, [id]);
    return rows[0];
  }
  // Tạo mới sản phẩm
static async create(productData) {
  const { 
    TenSanPham, 
    Gia, 
    Hinh, 
    SoLuong, 
    MoTaNgan, 
    Size, 
    PhanLoai = 'Unisex', // Thêm trường này, mặc định là Unisex
    ChatLieu, 
    NoiDungChiTiet, 
    MaDanMuc 
  } = productData;

  const [result] = await db.query(
    `INSERT INTO sanpham 
     (TenSanPham, Gia, Hinh, SoLuong, MoTaNgan, Size, PhanLoai, ChatLieu, NoiDungChiTiet, MaDanMuc) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [TenSanPham, Gia, Hinh, SoLuong, MoTaNgan, Size, PhanLoai, ChatLieu, NoiDungChiTiet, MaDanMuc]
  );
  
  return result.insertId;
}
  // Cập nhật sản phẩm
static async update(id, productData) {
  const { 
    TenSanPham, 
    Gia, 
    Hinh, 
    SoLuong, 
    MoTaNgan, 
    Size, 
    PhanLoai = 'Unisex', // Thêm trường này, mặc định là Unisex
    ChatLieu, 
    NoiDungChiTiet, 
    MaDanMuc 
  } = productData;

  await db.query(
    `UPDATE sanpham SET 
      TenSanPham = ?, 
      Gia = ?, 
      ${Hinh !== undefined ? 'Hinh = ?,' : ''}
      SoLuong = ?, 
      MoTaNgan = ?, 
      Size = ?, 
      PhanLoai = ?,
      ChatLieu = ?, 
      NoiDungChiTiet = ?, 
      MaDanMuc = ?
     WHERE MaSanPham = ?`,
    [
      TenSanPham, 
      Gia,
      ...(Hinh !== undefined ? [Hinh] : []),
      SoLuong, 
      MoTaNgan, 
      Size, 
      PhanLoai,
      ChatLieu, 
      NoiDungChiTiet, 
      MaDanMuc, 
      id
    ].filter(x => x !== undefined)
  );
  
  return this.getById(id);
}
  // Xóa sản phẩm
  static async delete(id) {
    await db.query('DELETE FROM sanpham WHERE MaSanPham = ?', [id]);
    return true;
  }
  // Tìm kiếm sản phẩm
  static async getByCategory(categoryId) {
    const [rows] = await db.query(
      'SELECT * FROM sanpham WHERE MaDanMuc = ?',
      [categoryId]
    );
    return rows;
  }
}

module.exports = Product;