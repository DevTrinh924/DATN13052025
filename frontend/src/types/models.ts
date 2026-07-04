// Định nghĩa kiểu dữ liệu cho khuyến mãi
export interface Promotion {
  MaKhuyenMai: number;
  TenKhuyenMai: string;
  MoTa: string;
  GiaTriGiam: number;
  PhanTramGiam: number;
  NgayBatDau: string;
  NgayKetThuc: string;
}
// Định nghĩa kiểu dữ liệu cho danh mục
export  interface Category {
  MaDanMuc: number;
  TenDanMuc: string;
  hinh_dm: string;
}
// Định nghĩa kiểu dữ liệu cho phản hồi xác thực
export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: Client;
  message?: string;
}
// Định nghĩa kiểu dữ liệu cho sản phẩm
 export interface Product {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number;
  Hinh: string;
  MoTaNgan: string;
  Size: string;
  PhanLoai: string;
  ChatLieu: string;
  NoiDungChiTiet: string;
  MaDanMuc: number;
  TenDanMuc?: string;
  SoLuong?: number;
}
// Định nghĩa kiểu dữ liệu cho sản phẩm yêu thích
export interface Favorite {
  MaKhachHang: number;
  MaSanPham: number;
  HoTen: string;
  TenSanPham: string;
  Gia: number;
  Hinh: string;
  SanPhamHinh?: string;
  TenDanMuc: string;
  NgayThem: string;
  avatar?: string;
  KhachHangAvatar?: string;
  Size?: string;
  ChatLieu?: string;
  NoiDungChiTiet?: string;
}
// Định nghĩa kiểu dữ liệu cho kết quả áp dụng khuyến mãi
export interface PromotionResult {
  success: boolean;
  message: string;
  discountAmount: number;
  promotionName?: string;
}
// Định nghĩa kiểu dữ liệu cho đơn hàng
export interface Order {
  MaDonHang: number;
  NgayDat: string;
  TrangThai: string;
  TongTien: number;
  MaKhachHang: number;
  DiaChiGiaoHang: string;
  PhuongThucThanhToan: string;
  TrangThaiThanhToan: string;
  MaKhuyenMai: number | null;
  TenNguoiNhan: string;
  SoDienThoaiNhan: string;
  TenKhachHang: string;
  SoDienThoai: string;
  Email?: string;
}
// Định nghĩa kiểu dữ liệu cho chi tiết đơn hàng
export interface OrderDetail {
  MaChiTiet: number;
  SoLuong: number;
    price: number;
  Size: string;
  Hinh: string;
  MaDonHang: number;
  MaSanPham: number;
  TenSanPham: string;
}
// Định nghĩa kiểu dữ liệu cho tin tức
export interface News {
  MaTinTuc?: number;
  TieuDe: string;
  MoTaNgan: string;
  Hinh: string;
  NoiDungChiTiet: string;
  MaDanMucTT: number;
  TenDanMucTT?: string;
  TrangThai?: boolean;
  NgayDang?: string;
   LuotXem?: number
}
// Định nghĩa kiểu dữ liệu cho bình luận
export interface Comment {
  MaDanhGia: number;
  SoSao: number;
  BinhLuan: string;
  NgayDanhGia: string;
  TrangThai: string;
  MaKhachHang: number;
  MaSanPham: number;
  TenSanPham: string;
  HoTen: string;
  avatar: string;
}
// Định nghĩa kiểu dữ liệu cho khách hàng
 export interface Client {
  MaKhachHang?: number;
  HoTen: string;
  Email: string;
  MatKhau?: string;
  DiaChi?: string;
  SoDienThoai?: string;
  VaiTro?: 'user' | 'admin';
  avatar?: string;
  otp?: string;
  otpExpire?: number;
}
// Định nghĩa kiểu dữ liệu cho giỏ hàng
export interface CartItem {
  MaGioHang: number;
  MaSanPham: number;
  TenSanPham: string;
  Gia: number;
  SoLuong: number;
  Size: string;
  Hinh: string;
}
// Định nghĩa kiểu dữ liệu cho chi tiết đơn hàng
export interface OrderDetail {
  MaChiTiet: number;
  SoLuong: number;
  GiaTien: number;
  Size: string;
  Hinh: string;
  MaDonHang: number;
  MaSanPham: number;
  TenSanPham: string;
}