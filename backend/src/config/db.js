// backend/config/db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

// Tạo kết nối đến database MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '12345',
  database: process.env.DB_NAME || 'jewelry_shop',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  port: process.env.DB_PORT || 3307,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Kiểm tra kết nối database
const testConnection = async () => {
  try {
    const connection = await db.getConnection();
    console.log('✅ Kết nối database thành công!');
    connection.release();
  } catch (error) {
    console.error(' Lỗi kết nối database:', error.message);
    process.exit(1);
  }
};

testConnection();

module.exports = db;