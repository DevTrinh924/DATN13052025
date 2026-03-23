const db = require('../config/db');

class CategoryNews {
  // Lấy tất cả danh mục tin tức
  static async getAll() {
    const [rows] = await db.query(`
      SELECT 
        MaDanMucTT,
        TenDanMucTT
      FROM danhmuctintuc 
      ORDER BY MaDanMucTT ASC
    `);
    return rows;
  }
  // Lấy danh mục tin tức theo ID
  static async getById(id) {
    const [rows] = await db.query(`
      SELECT 
        MaDanMucTT,
        TenDanMucTT
      FROM danhmuctintuc 
      WHERE MaDanMucTT = ?
    `, [id]);
    return rows[0];
  }
// Tạo mới danh mục tin tức
  static async create(TenDanMucTT) {
    const [result] = await db.query(
      'INSERT INTO danhmuctintuc (TenDanMucTT) VALUES (?)',
      [TenDanMucTT]
    );
    return { MaDanMucTT: result.insertId, TenDanMucTT };
  }
// Cập nhật danh mục tin tức
  static async update(id, TenDanMucTT) {
    await db.query(
      'UPDATE danhmuctintuc SET TenDanMucTT = ? WHERE MaDanMucTT = ?',
      [TenDanMucTT, id]
    );
    return { MaDanMucTT: id, TenDanMucTT };
  }
// Xóa danh mục tin tức
  static async delete(id) {
    await db.query('DELETE FROM danhmuctintuc WHERE MaDanMucTT = ?', [id]);
  }
}

module.exports = CategoryNews;