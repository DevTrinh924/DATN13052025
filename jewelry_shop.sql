-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th3 23, 2026 lúc 07:12 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `jewelry_shop`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chitietdonhang`
--

CREATE TABLE `chitietdonhang` (
  `MaChiTiet` int(11) NOT NULL,
  `SoLuong` int(100) NOT NULL,
  `GiaTien` int(20) NOT NULL,
  `Size` varchar(50) NOT NULL,
  `Hinh` varchar(255) NOT NULL,
  `MaDonHang` int(11) NOT NULL,
  `MaSanPham` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `chitietdonhang`
--

INSERT INTO `chitietdonhang` (`MaChiTiet`, `SoLuong`, `GiaTien`, `Size`, `Hinh`, `MaDonHang`, `MaSanPham`) VALUES
(168, 1, 2000, 'M', '/uploads/product-1754754014573-672808960.jpg', 146, 63),
(169, 1, 1999998, 'XX', '/uploads/product-1754754014573-672808960.jpg', 147, 63),
(170, 1, 3990000, 'M', '/uploads/product-1754755821162-698615372.jpg', 148, 70),
(171, 1, 799000, 'M', '/uploads/product-1754754612095-624389054.jpg', 149, 68),
(172, 1, 799000, 'M', '/uploads/product-1754754612095-624389054.jpg', 150, 68),
(173, 1, 4990000, 'M', '/uploads/product-1754756376010-862955919.jpg', 151, 72),
(174, 30, 1999998, 'M', '/uploads/product-1754754014573-672808960.jpg', 152, 63),
(175, 1, 3990000, 'M', '/uploads/product-1754755821162-698615372.jpg', 153, 70);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danhgia`
--

CREATE TABLE `danhgia` (
  `MaDanhGia` int(11) NOT NULL,
  `SoSao` int(1) NOT NULL CHECK (`SoSao` between 1 and 5),
  `BinhLuan` text DEFAULT NULL,
  `NgayDanhGia` date NOT NULL,
  `MaKhachHang` int(11) NOT NULL,
  `MaSanPham` int(11) NOT NULL,
  `TrangThai` enum('cho_duyet','da_duyet','tu_choi') DEFAULT 'cho_duyet'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `danhgia`
--

INSERT INTO `danhgia` (`MaDanhGia`, `SoSao`, `BinhLuan`, `NgayDanhGia`, `MaKhachHang`, `MaSanPham`, `TrangThai`) VALUES
(15, 5, 'dsvdvdsvdsvsdvsv', '2025-08-20', 46, 73, 'da_duyet'),
(16, 5, 'ẻỷewyw45y56u56u', '2025-08-27', 46, 70, 'cho_duyet'),
(17, 5, 'RÂt tôt và', '2025-08-27', 46, 70, 'cho_duyet');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danhmucsanpham`
--

CREATE TABLE `danhmucsanpham` (
  `MaDanMuc` int(11) NOT NULL,
  `TenDanMuc` varchar(250) NOT NULL,
  `hinh_dm` varchar(300) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `danhmucsanpham`
--

INSERT INTO `danhmucsanpham` (`MaDanMuc`, `TenDanMuc`, `hinh_dm`) VALUES
(1, 'Nhẫn', 'product-1754670875808-993878075.jpg'),
(2, 'Bông tai', 'product-1754670885300-121010888.jpg'),
(3, 'Dây chuyền', 'product-1754670902130-853457598.jpg'),
(4, 'Lắc tay', 'product-1754670909754-635086822.jpg'),
(5, 'Vòng tay', 'product-1754670918727-592476837.jpg'),
(47, 'Mặt dây chuyền', 'product-1754670926017-441839369.jpg');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danhmuctintuc`
--

CREATE TABLE `danhmuctintuc` (
  `MaDanMucTT` int(11) NOT NULL,
  `TenDanMucTT` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `danhmuctintuc`
--

INSERT INTO `danhmuctintuc` (`MaDanMucTT`, `TenDanMucTT`) VALUES
(1, 'Xu hướng mới'),
(2, 'Top những bí quyết'),
(3, 'Phong cách thời trang'),
(4, 'Cẩm nang chọn quà tặng'),
(5, 'Sự kiện nổi bật'),
(6, 'Chia sẻ từ khách hàng'),
(7, 'Blog thời trang'),
(8, 'Trang sức phong thủy'),
(9, 'Tin khuyến mãi & ưu đãi');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donhang`
--

CREATE TABLE `donhang` (
  `MaDonHang` int(11) NOT NULL,
  `NgayDat` date NOT NULL,
  `TrangThai` enum('cho_xac_nhan','da_xac_nhan','dang_giao','da_giao','da_huy') DEFAULT 'cho_xac_nhan',
  `TongTien` int(20) NOT NULL,
  `MaKhachHang` int(11) NOT NULL,
  `DiaChiGiaoHang` text DEFAULT NULL,
  `PhuongThucThanhToan` enum('COD','ChuyenKhoan','ViDienTu') DEFAULT 'COD',
  `TrangThaiThanhToan` enum('chua_thanh_toan','da_thanh_toan') DEFAULT 'chua_thanh_toan',
  `MaKhuyenMai` int(11) DEFAULT NULL,
  `TenNguoiNhan` varchar(100) DEFAULT NULL,
  `SoDienThoaiNhan` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `donhang`
--

INSERT INTO `donhang` (`MaDonHang`, `NgayDat`, `TrangThai`, `TongTien`, `MaKhachHang`, `DiaChiGiaoHang`, `PhuongThucThanhToan`, `TrangThaiThanhToan`, `MaKhuyenMai`, `TenNguoiNhan`, `SoDienThoaiNhan`) VALUES
(146, '2025-08-20', 'da_huy', 22000, 46, 'đà nẵng, ưgegerg, Bình Hải, Thăng Bình, Quảng Nam', 'ViDienTu', 'chua_thanh_toan', NULL, 'TRỊNH MINH KHÁNH', '0766602095'),
(147, '2025-08-23', 'da_xac_nhan', 2019998, 47, '137 trần thị loan, Đà nẵng, hải châu ', 'ViDienTu', 'chua_thanh_toan', NULL, 'Thanh (admin)', '0793848610'),
(148, '2025-08-25', 'cho_xac_nhan', 4010000, 50, 'Thôn Phước An 2, Bình Hải, Thăng Bình, Quảng Nam, Thăng Bình, Quảng Nam', 'ViDienTu', 'chua_thanh_toan', NULL, 'khan h hang', '0762279174'),
(149, '2025-08-25', 'da_huy', 819000, 51, 'đa nẵng, Thăng Bình, Quảng Nam', 'ViDienTu', 'chua_thanh_toan', NULL, 'Nguyễn Văn A', '0762279174'),
(150, '2025-08-25', 'cho_xac_nhan', 819000, 51, 'đa nẵng, Thăng Bình, Quảng Nam', 'ViDienTu', 'chua_thanh_toan', NULL, 'Nguyễn Văn A', '0762279174'),
(151, '2025-08-25', 'cho_xac_nhan', 5010000, 51, 'đa nẵng, Thăng Bình, Quảng Nam', 'ViDienTu', 'chua_thanh_toan', NULL, 'Nguyễn Văn A', '0762279174'),
(152, '2025-08-25', 'dang_giao', 60019940, 51, 'đa nẵng, Thăng Bình, Quảng Nam', 'ViDienTu', 'da_thanh_toan', NULL, 'Nguyễn Văn A', '0762279174'),
(153, '2025-08-27', 'cho_xac_nhan', 4010000, 46, 'đà nẵng, Thăng Bình, Quảng Nam', 'COD', 'chua_thanh_toan', NULL, 'TRỊNH MINH KHÁNH', '0766602095');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `giohang`
--

CREATE TABLE `giohang` (
  `MaGioHang` int(11) NOT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `MaKhachHang` int(11) NOT NULL,
  `MaSanPham` int(11) NOT NULL,
  `SoLuong` int(11) DEFAULT 1,
  `Size` varchar(50) DEFAULT NULL,
  `Hinh` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `giohang`
--

INSERT INTO `giohang` (`MaGioHang`, `CreatedAt`, `MaKhachHang`, `MaSanPham`, `SoLuong`, `Size`, `Hinh`) VALUES
(172, '2025-08-16 09:34:30', 37, 70, 1, '', 'product-1754755821162-698615372.jpg'),
(180, '2025-08-20 13:07:11', 46, 72, 43, '', 'product-1754756376010-862955919.jpg'),
(181, '2025-08-24 19:18:51', 46, 85, 1, '', 'product-1755935728466-354581700.jpg'),
(183, '2025-08-25 09:59:54', 51, 63, 30, 'M', 'product-1754754014573-672808960.jpg'),
(184, '2025-08-26 23:40:13', 46, 70, 2, '', 'product-1754755821162-698615372.jpg'),
(185, '2026-03-03 13:14:03', 52, 63, 2, '', 'product-1754754014573-672808960.jpg'),
(186, '2026-03-03 13:14:06', 52, 68, 1, '', 'product-1754754612095-624389054.jpg'),
(187, '2026-03-17 15:19:11', 53, 68, 1, '', 'product-1754754612095-624389054.jpg'),
(188, '2026-03-21 18:48:01', 53, 71, 1, '', 'product-1754756008890-511946605.jpg');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khachhang`
--

CREATE TABLE `khachhang` (
  `MaKhachHang` int(11) NOT NULL,
  `HoTen` varchar(100) NOT NULL,
  `Email` varchar(100) NOT NULL,
  `MatKhau` varchar(255) NOT NULL,
  `avatar` varchar(500) NOT NULL,
  `DiaChi` text DEFAULT NULL,
  `SoDienThoai` varchar(20) DEFAULT NULL,
  `VaiTro` enum('user','admin') DEFAULT 'user',
  `otp` varchar(6) DEFAULT NULL,
  `otpExpire` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `khachhang`
--

INSERT INTO `khachhang` (`MaKhachHang`, `HoTen`, `Email`, `MatKhau`, `avatar`, `DiaChi`, `SoDienThoai`, `VaiTro`, `otp`, `otpExpire`) VALUES
(37, 'Nguyễn Văn An', 'annguyen@gmail.com', '$2b$10$yl07wqh.tW6xhYQHFju2au6M8vCUzypNYJDb0wW5Utf0tRs3t1F5i', 'avatar1.jpg', 'Hà Nội', '0905123456', 'admin', NULL, NULL),
(38, 'Trần Thị Bình', 'binhtran@gmail.com', '$2b$10$nZI8M3s2Yxky/fP8rfllIOKi4u5ANhOaURlpVXxWwIeGTlDV1eSP2', 'avatar2.jpg', 'TP. HCM', '0912345678', 'user', NULL, NULL),
(39, 'Lê Hoàng Nam', 'namle@gmail.com', '$2b$10$ChQJpnZ9I3nUIey0NiaXoOnKRiyvu1A140G4i2MXOwu0kIYyw8tQi', 'avatar3.jpg', 'Đà Nẵng', '0923456789', 'user', NULL, NULL),
(40, 'Phạm Thu Hà', 'ha.pham@example.com', '$2b$10$abc123hash', 'avatar4.jpg', 'Cần Thơ', '0934567890', 'user', NULL, NULL),
(41, 'Võ Minh Tuấn', 'tuan.vo@example.com', '$2b$10$cX//urLFJzLfiKypJS9/N./NcInB0ocBjSG0aK67Bch4LpH9MquG2', 'avatar5.jpg', 'Huế', '0945678901', 'user', NULL, NULL),
(42, 'Đặng Thị Mai', 'mai.dang@example.com', '$2b$10$abc123hash', 'avatar6.jpg', 'Quảng Nam', '0956789012', 'user', NULL, NULL),
(43, 'Hoàng Anh Tuấn', 'hoanganh.tuan@example.com', '$2b$10$abc123hash', 'avatar7.jpg', 'Nha Trang', '0967890123', 'user', NULL, NULL),
(44, 'Ngô Bảo Châu', 'chau.ngo@example.com', '$2b$10$abc123hash', 'avatar8.jpg', 'Hải Phòng', '0978901234', 'user', NULL, NULL),
(45, 'Đỗ Thị Lan', 'lan.do@example.com', '$2b$10$abc123hash', 'avatar9.jpg', 'Bình Dương', '0989012345', 'user', NULL, NULL),
(46, 'TRỊNH MINH KHÁNH', 'khanhtmpd10456@gmail.com', '$2b$10$7NRPkpD2r7YFFxVToIrteuGMlEl1qTnmqmDQPe1/2GikHuvRF0N2G', 'product-1755689590818-323660970.png', 'đà nẵng', '0766602095', 'admin', NULL, NULL),
(47, 'Thanh (admin)', 'thanhapd10520@gmail.com', '$2b$10$cns5ExhU/YjIpAr2UUYxDupHrT9qak3ASaDVAsKldraOgmAQzRXc.', 'product-1755698698669-894827854.jpg', '137 trần thị loan', '0793848610', 'admin', NULL, NULL),
(48, '@', 'khanhtmd10456@gmail.com', '$2b$10$d2Ks.WLWxEMcnLDv3iUk.ebCsd6qKKHRTZuXpj/gjBqCqCR.kJEx2', '', 'đà nẵng', '3rwr2', 'user', NULL, NULL),
(49, 'hoc te', 'khanhtmpd10457@gmail.com', '$2b$10$a8eWZqJTvNcr7jMNOT5o9ufnfCbVKj1X5LXbz2O5KGPRjGqVdzsf6', '', '', '0762279174', 'user', NULL, NULL),
(50, 'khan h hang', 'khanhhang13@gmail.com', '$2b$10$uA4RnbTP9sNSNdZxg3MwKemGyyo5DOcnOxeW65vyfKt0UTEmogFX.', '', '', '0762279174', 'user', NULL, NULL),
(51, 'Nguyễn Văn A', 'khanhtpd10456@gmail.com', '$2b$10$yNfBJjbEb2hlyuDVWFtP5Oqv8FUdxE5hnavBLewtMuLlxMs4qprKO', 'product-1756114236252-914769746.png', 'đa nẵng', '0762279174', 'user', NULL, NULL),
(52, 'Nguyen Van A', 'khanhtmpd1456@gmail.com', '$2b$10$3Ag7KR7cDl8WGA1qI7dq9.UvJSdmF2zbCrb6Spl41GvvJPXORGp3m', '', '', '0762279113', 'admin', NULL, NULL),
(53, 'RTHTRH', 'khanhtmpd145@gmail.com', '$2b$10$cNj8nyGlTk0KxfzQrDzOt.BpygN7rDnecJIpzvRYTXfPbEkaXVqZO', '', '', '0762279113', 'admin', NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khuyenmai`
--

CREATE TABLE `khuyenmai` (
  `MaKhuyenMai` int(11) NOT NULL,
  `TenKhuyenMai` varchar(100) NOT NULL,
  `MoTa` text DEFAULT NULL,
  `hinh_TM` varchar(300) NOT NULL,
  `MaVoucher` varchar(50) DEFAULT NULL,
  `NgayBatDau` date NOT NULL,
  `NgayKetThuc` date NOT NULL,
  `DieuKienApDung` text DEFAULT NULL,
  `TrangThai` enum('dang_ap_dung','da_ket_thuc','chua_bat_dau') DEFAULT 'chua_bat_dau',
  `PhanTramGiam` int(11) NOT NULL CHECK (`PhanTramGiam` between 1 and 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `khuyenmai`
--

INSERT INTO `khuyenmai` (`MaKhuyenMai`, `TenKhuyenMai`, `MoTa`, `hinh_TM`, `MaVoucher`, `NgayBatDau`, `NgayKetThuc`, `DieuKienApDung`, `TrangThai`, `PhanTramGiam`) VALUES
(1, 'Giảm giá mùa hè', 'Khuyến mãi toàn bộ sản phẩm trang sức bạc 925', 'product-1755066334780-152888773.jpg', 'SUMMER25', '2025-08-01', '2025-08-31', 'Áp dụng cho đơn hàng từ 1.000.000 VNĐ trở lên', 'dang_ap_dung', 25),
(2, 'Ưu đãi khách hàng mới', 'Tặng 20% cho đơn hàng đầu tiên', 'product-1755066343964-899555658.png', 'NEW20', '2025-01-01', '2025-12-31', 'Chỉ áp dụng cho khách hàng mới đăng ký tài khoản', 'dang_ap_dung', 20),
(3, 'Giảm giá sinh nhật', 'Khuyến mãi đặc biệt cho khách hàng có sinh nhật trong tháng', 'product-1755066351808-147339451.png', 'BDAY30', '2025-01-01', '2025-12-31', 'Áp dụng trong tháng sinh nhật, giảm tối đa 500.000 VNĐ', 'dang_ap_dung', 30),
(4, 'Black Friday Sale', 'Giảm sâu đến 50% tất cả sản phẩm', 'product-1755066372990-239429950.png', 'BF50', '2025-11-25', '2025-11-30', 'Áp dụng cho tất cả sản phẩm', 'chua_bat_dau', 50),
(5, 'Giảm giá lễ tình nhân', 'Ưu đãi các sản phẩm trang sức đôi', 'product-1755066381821-723858551.png', 'LOVE15', '2025-02-01', '2025-02-14', 'Áp dụng cho sản phẩm nhẫn đôi, dây chuyền đôi', 'da_ket_thuc', 15);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sanpham`
--

CREATE TABLE `sanpham` (
  `MaSanPham` int(11) NOT NULL,
  `TenSanPham` varchar(50) NOT NULL,
  `Gia` int(20) NOT NULL,
  `Hinh` varchar(255) NOT NULL,
  `SoLuong` int(100) NOT NULL DEFAULT 0,
  `MoTaNgan` varchar(300) DEFAULT NULL,
  `Size` varchar(50) DEFAULT NULL,
  `PhanLoai` enum('Nam','Nữ','Unisex') DEFAULT 'Unisex',
  `ChatLieu` varchar(50) NOT NULL,
  `NoiDungChiTiet` text DEFAULT NULL,
  `MaDanMuc` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `sanpham`
--

INSERT INTO `sanpham` (`MaSanPham`, `TenSanPham`, `Gia`, `Hinh`, `SoLuong`, `MoTaNgan`, `Size`, `PhanLoai`, `ChatLieu`, `NoiDungChiTiet`, `MaDanMuc`) VALUES
(63, 'Nhẫn Bạc Nữ Đính Kim Cương', 1999998, 'product-1754754014573-672808960.jpg', 30, 'Nhẫn bạc nữ đính kim cương từ bạc 925 sáng bóng, viên kim cương lấp lánh tôn nét sang trọng, nữ tính. Thiết kế tinh xảo, phù hợp nhiều phong cách, là món quà ý nghĩa cho phái đẹp.', 'M,S,XX,XL', 'Nữ', 'Bạc, Kim Cương', 'Nhẫn bạc nữ đính kim cương là sự kết hợp tinh tế giữa chất liệu bạc cao cấp và vẻ đẹp lấp lánh của viên kim cương, mang đến một món trang sức vừa sang trọng vừa tinh khiết. Sản phẩm được chế tác từ bạc 925 sáng bóng, chống xỉn màu, đảm bảo độ bền và giữ được vẻ đẹp lâu dài. Điểm nhấn là viên kim cương được mài cắt tỉ mỉ, phản chiếu ánh sáng rực rỡ ở mọi góc nhìn, tôn lên vẻ quý phái và nữ tính cho người đeo. Kiểu dáng thanh lịch, tinh xảo phù hợp với nhiều phong cách, từ trẻ trung, hiện đại đến dịu dàng, cổ điển. Nhẫn không chỉ là phụ kiện thời trang giúp hoàn thiện phong cách, mà còn là biểu tượng của tình yêu, sự gắn kết và những khoảnh khắc đáng nhớ. Dù diện trong những buổi tiệc sang trọng, các sự kiện quan trọng hay trong đời sống hằng ngày, nhẫn bạc nữ đính kim cương vẫn giúp phái đẹp tự tin và cuốn hút. Đây là món quà ý nghĩa dành tặng cho người thương, bạn bè hay chính bản thân, lưu giữ những dấu ấn khó quên.', 1),
(68, 'Nhẫn Bạc Nữ đá CZ', 799000, 'product-1754754612095-624389054.jpg', 50, 'Nhẫn bạc nữ đá CZ chế tác từ bạc 925 sáng bóng, đính đá Cubic Zirconia lấp lánh. Thiết kế tinh tế, thanh lịch, tôn vẻ nữ tính và phù hợp nhiều phong cách, là món quà ý nghĩa cho phái đẹp.', 'M', 'Nữ', 'Bạc, Đá Quý', 'Nhẫn bạc nữ đá CZ là lựa chọn hoàn hảo cho những ai yêu thích vẻ đẹp lấp lánh và tinh tế với mức giá dễ tiếp cận. Sản phẩm được chế tác từ bạc 925 cao cấp, sáng bóng, chống xỉn màu và an toàn cho da. Điểm nhấn nổi bật là viên đá CZ (Cubic Zirconia) – loại đá nhân tạo cao cấp có độ trong suốt và khả năng phản quang rực rỡ không kém gì kim cương. Viên đá được mài cắt tỉ mỉ với nhiều giác cạnh, tạo hiệu ứng bắt sáng tuyệt vời ở mọi góc nhìn. Thiết kế nhẫn thanh lịch, tinh xảo, phù hợp với nhiều phong cách từ nhẹ nhàng, nữ tính đến hiện đại, trẻ trung. Nhẫn bạc nữ đá CZ không chỉ là phụ kiện thời trang giúp tôn lên vẻ đẹp của đôi tay, mà còn là món quà ý nghĩa dành tặng người thân, bạn bè trong những dịp đặc biệt. Với sự kết hợp giữa chất liệu bền đẹp và kiểu dáng thời thượng, sản phẩm hứa hẹn sẽ đồng hành cùng phái đẹp trong mọi khoảnh khắc đáng nhớ.', 1),
(69, 'Nhẫn Đôi Bạc Đính Đá Quý', 2700000, 'product-1754755670673-327830836.jpg', 50, 'Nhẫn đôi bạc đính đá quý chế tác từ bạc 925 sáng bóng, thiết kế đồng điệu cho nam và nữ. Viên đá quý lấp lánh tượng trưng cho tình yêu bền vững và sự gắn kết trọn đời.', 'M', 'Unisex', 'Bạc, Đá Quý', 'Nhẫn đôi bạc đính đá quý là biểu tượng của tình yêu và sự gắn kết, được chế tác tỉ mỉ từ bạc 925 cao cấp sáng bóng, chống xỉn màu và an toàn cho da. Mỗi chiếc nhẫn đều được thiết kế đồng điệu, mang ý nghĩa như hai mảnh ghép hoàn hảo dành cho nhau. Điểm nhấn nổi bật là viên đá quý được tuyển chọn kỹ lưỡng về màu sắc, độ trong và độ bền, sau đó mài cắt tinh xảo để tạo nên hiệu ứng lấp lánh, cuốn hút ở mọi góc nhìn. Thiết kế nhẫn đơn giản nhưng thanh lịch, phù hợp với cả nam và nữ, dễ dàng kết hợp với nhiều phong cách thời trang, từ thường ngày đến những dịp đặc biệt. Nhẫn đôi bạc đính đá quý không chỉ là món trang sức làm đẹp mà còn mang giá trị tinh thần sâu sắc, tượng trưng cho lời hứa, sự thủy chung và tình yêu bền vững. Đây là món quà tuyệt vời để trao tặng trong ngày kỷ niệm, lễ cưới, Valentine hay bất kỳ dịp đặc biệt nào, lưu giữ trọn vẹn những khoảnh khắc ý nghĩa trong hành trình yêu thương.', 1),
(70, 'Nhẫn Bạc Nữ Mạ Bạch Kim', 3990000, 'product-1754755821162-698615372.jpg', 50, 'Nhẫn bạc nữ mạ bạch kim chế tác từ bạc 925 cao cấp, phủ bạch kim sáng bóng, bền màu. Thiết kế tinh tế, sang trọng, dễ phối trang phục và là món quà ý nghĩa cho phái đẹp.', 'M', 'Nữ', 'Bạc, Bạch Kim', 'Nhẫn bạc nữ mạ bạch kim là món trang sức tinh tế, kết hợp giữa vẻ đẹp sáng bóng của bạc 925 cao cấp và lớp mạ bạch kim sang trọng, bền màu. Chất liệu bạc 925 đảm bảo độ chắc chắn, an toàn cho da, trong khi lớp phủ bạch kim giúp tăng độ sáng, chống xỉn và giữ được vẻ mới lâu dài. Thiết kế nhẫn được chế tác tỉ mỉ, có thể là kiểu trơn thanh lịch, chạm khắc họa tiết tinh xảo hoặc đính đá lấp lánh, mang lại nhiều lựa chọn phong cách cho phái đẹp. Vẻ ngoài thanh thoát, sang trọng của nhẫn giúp tôn lên đôi tay mềm mại, dễ dàng phối hợp với nhiều loại trang phục, từ thường ngày đến những dịp đặc biệt. Nhẫn bạc nữ mạ bạch kim không chỉ là phụ kiện thời trang mà còn thể hiện gu thẩm mỹ tinh tế và cá tính riêng. Đây cũng là món quà ý nghĩa để dành tặng cho người thân, bạn bè hay chính bản thân, lưu giữ những khoảnh khắc đặc biệt trong cuộc sống. Với vẻ đẹp bền bỉ và giá trị thẩm mỹ cao, sản phẩm xứng đáng là điểm nhấn nổi bật trong bộ sưu tập trang sức của bạn.', 1),
(71, 'Nhẫn Đôi Bạc Đá CZ Hiệp Sĩ', 2500000, 'product-1754756008890-511946605.jpg', 50, 'Nhẫn đôi bạc đá CZ hiệp sĩ chế tác từ bạc 925 sáng bóng, thiết kế mạnh mẽ nhưng tinh tế. Viên đá CZ lấp lánh tượng trưng cho tình yêu bền chặt và sự đồng hành trọn đời.', 'M', 'Unisex', 'Bạc, Đá Quý', 'Nhẫn đôi bạc đá CZ hiệp sĩ là biểu tượng của tình yêu mạnh mẽ và sự gắn kết bền chặt, được chế tác từ bạc 925 cao cấp sáng bóng, chống xỉn màu và an toàn cho da. Lấy cảm hứng từ phong cách hiệp sĩ, thiết kế nhẫn mang nét khỏe khoắn, cá tính nhưng vẫn giữ được sự tinh tế, phù hợp cho cả nam và nữ. Điểm nhấn là viên đá CZ (Cubic Zirconia) lấp lánh, được mài cắt tỉ mỉ với nhiều giác cạnh, tạo hiệu ứng bắt sáng rực rỡ, không kém gì kim cương. Mỗi cặp nhẫn được thiết kế đồng điệu, như hai mảnh ghép hoàn hảo, tượng trưng cho sự đồng hành và che chở trong tình yêu. Bề mặt nhẫn được hoàn thiện tinh xảo, có thể kết hợp các chi tiết chạm khắc hoặc đường viền độc đáo, tăng thêm phần ấn tượng. Nhẫn đôi bạc đá CZ hiệp sĩ không chỉ là phụ kiện thời trang mà còn là món quà ý nghĩa cho ngày kỷ niệm, Valentine, đính hôn hoặc bất kỳ dịp đặc biệt nào, lưu giữ trọn vẹn những khoảnh khắc yêu thương.', 1),
(72, 'Nhẫn Kim Cương Moissanite Elfleda', 4990000, 'product-1754756376010-862955919.jpg', 50, 'Nhẫn kim cương Moissanite Elfleda sang trọng, chế tác tinh xảo với viên Moissanite lấp lánh vượt trội. Thiết kế thanh lịch, tôn vẻ đẹp quý phái và biểu tượng cho tình yêu vĩnh cửu.', 'M', 'Nữ', 'Kim Cương', 'Nhẫn kim cương Moissanite Elfleda là tuyệt tác trang sức kết hợp giữa thiết kế tinh xảo và vẻ đẹp lấp lánh ấn tượng của đá Moissanite cao cấp. Được chế tác từ vàng 14K/18K hoặc bạc 925 mạ vàng/bạch kim, nhẫn mang đến độ bền chắc, sáng bóng và sang trọng vượt thời gian. Tâm điểm là viên Moissanite Elfleda – loại đá quý nhân tạo cao cấp, có độ cứng gần như kim cương và khả năng khúc xạ ánh sáng vượt trội, tạo hiệu ứng lấp lánh rực rỡ ở mọi góc nhìn. Viên đá được mài cắt chuẩn xác với nhiều giác cạnh, giúp tối đa hóa độ phản quang và nâng tầm đẳng cấp cho người đeo. Thiết kế nhẫn thanh lịch nhưng đầy cuốn hút, phù hợp với nhiều phong cách từ nhẹ nhàng, nữ tính đến hiện đại, sang trọng. Nhẫn kim cương Moissanite Elfleda không chỉ là món trang sức tôn vinh vẻ đẹp và phong cách cá nhân, mà còn mang ý nghĩa tượng trưng cho tình yêu vĩnh cửu, sự thành công và may mắn. Đây là lựa chọn lý tưởng để làm quà tặng trong các dịp đặc biệt như đính hôn, lễ cưới hay kỷ niệm đáng nhớ.', 1),
(73, 'Nhẫn Bạc Mạ Vàng Trắng 18k', 3200000, 'product-1754756532252-235526251.jpg', 50, 'Nhẫn bạc mạ vàng trắng 18K chế tác từ bạc 925 cao cấp, phủ vàng trắng sáng bóng, bền màu. Thiết kế tinh tế, sang trọng, dễ phối trang phục và là món quà ý nghĩa cho phái đẹp.', 'M', 'Nữ', 'Bạc, Vàng', 'Nhẫn bạc mạ vàng trắng 18K là sự kết hợp hoàn hảo giữa vẻ đẹp tinh khiết của bạc 925 cao cấp và lớp phủ vàng trắng 18K sang trọng. Chất liệu bạc 925 đảm bảo độ bền chắc, chống xỉn màu và an toàn cho da, trong khi lớp mạ vàng trắng 18K giúp tăng độ sáng bóng, tạo cảm giác cao cấp không kém gì trang sức vàng nguyên khối. Thiết kế nhẫn đa dạng, từ kiểu trơn tối giản đến chạm khắc tinh xảo hoặc đính đá lấp lánh, mang lại nhiều lựa chọn phù hợp với từng phong cách cá nhân. Lớp mạ vàng trắng không chỉ làm nổi bật sự sang trọng mà còn giúp bảo vệ bề mặt nhẫn, giữ được vẻ mới lâu dài. Sản phẩm phù hợp để đeo hằng ngày hoặc trong các dịp đặc biệt, dễ dàng phối hợp với nhiều loại trang phục và phụ kiện khác. Nhẫn bạc mạ vàng trắng 18K không chỉ là phụ kiện thời trang mà còn thể hiện gu thẩm mỹ tinh tế, là món quà ý nghĩa dành cho người thân, bạn bè hoặc chính bản thân bạn, lưu giữ những khoảnh khắc đáng nhớ.', 1),
(74, 'Nhẫn Bạc Nam Lucky Day', 1990000, 'product-1754756896573-671102559.jpg', 50, 'Nhẫn bạc nam Lucky Day chế tác từ bạc 925 sáng bóng, khắc họa tiết may mắn tinh xảo. Thiết kế mạnh mẽ, nam tính, vừa thời trang vừa mang ý nghĩa như lá bùa hộ mệnh.', 'M', 'Nam', 'Bạc', 'Nhẫn bạc nam Lucky Day là món trang sức cá tính dành cho phái mạnh, được chế tác từ bạc 925 cao cấp sáng bóng, bền màu và an toàn cho da. Thiết kế mạnh mẽ, hiện đại với những đường nét chắc chắn, mang lại vẻ nam tính và phong cách nổi bật. Điểm nhấn của nhẫn là họa tiết “Lucky Day” được chạm khắc tỉ mỉ, tượng trưng cho sự may mắn, thành công và tinh thần lạc quan trong cuộc sống. Bề mặt nhẫn được đánh bóng hoặc xử lý mờ tùy thiết kế, tạo cảm giác vừa sang trọng vừa gần gũi. Sản phẩm phù hợp để đeo hằng ngày hoặc trong các dịp đặc biệt, dễ dàng kết hợp với nhiều phong cách thời trang, từ năng động, trẻ trung đến lịch lãm, cổ điển. Nhẫn bạc nam Lucky Day không chỉ là phụ kiện thời trang giúp tôn lên cá tính và gu thẩm mỹ, mà còn mang giá trị tinh thần như một lá bùa may mắn đồng hành cùng chủ nhân. Đây cũng là món quà ý nghĩa dành tặng cho bạn bè, người thân trong những dịp quan trọng.', 1),
(75, 'Nhẫn Bạc Đính Kim Cương Moissanite Kane', 2870000, 'product-1754757197506-679463056.jpg', 50, 'Nhẫn bạc đính kim cương Moissanite Kane chế tác từ bạc 925, viên Moissanite lấp lánh rực rỡ. Thiết kế tinh tế, sang trọng, tượng trưng cho sự bền vững và tình yêu vĩnh cửu.', '', 'Nam', 'Bạc, Kim Cương', 'Nhẫn bạc đính kim cương Moissanite Kane là sự kết hợp hoàn hảo giữa vẻ đẹp sang trọng và phong cách hiện đại, được chế tác từ bạc 925 cao cấp sáng bóng, chống xỉn màu và an toàn cho da. Điểm nhấn của sản phẩm là viên đá Moissanite cao cấp – loại đá quý nhân tạo nổi tiếng với độ cứng gần như kim cương và khả năng phản quang rực rỡ. Viên đá được mài cắt tỉ mỉ với nhiều giác cạnh, giúp tối đa hóa ánh sáng, tạo hiệu ứng lấp lánh cuốn hút ở mọi góc nhìn. Thiết kế Kane mang hơi hướng thanh lịch nhưng vẫn mạnh mẽ, phù hợp cho cả nam và nữ, dễ dàng kết hợp với nhiều phong cách trang phục từ thường ngày đến sang trọng. Nhẫn bạc đính kim cương Moissanite Kane không chỉ là phụ kiện tôn vinh vẻ đẹp và gu thẩm mỹ của người đeo, mà còn mang ý nghĩa tượng trưng cho sự bền vững, thành công và tình yêu vĩnh cửu. Đây là lựa chọn lý tưởng để làm quà tặng trong các dịp đặc biệt như sinh nhật, lễ kỷ niệm, đính hôn hay lễ cưới.', 1),
(76, 'Nhẫn Bạc Nam Hoàng Tử Calvin', 7900000, 'product-1754757411203-677660545.jpg', 50, 'Nhẫn bạc nam hoàng tử Calvin chế tác từ bạc 925 cao cấp, thiết kế hoàng gia tinh xảo, mạnh mẽ. Tôn lên vẻ nam tính, đẳng cấp và phong cách quý ông hiện đại.', 'M', 'Nam', 'Bạc', 'Nhẫn bạc nam hoàng tử Calvin là mẫu trang sức sang trọng, đậm chất quý ông, được chế tác từ bạc 925 cao cấp sáng bóng, bền màu và an toàn cho da. Thiết kế lấy cảm hứng từ phong cách hoàng gia, với những đường nét tinh xảo và mạnh mẽ, mang đến vẻ uy nghi, đẳng cấp cho người đeo. Tâm điểm của nhẫn là họa tiết hoặc đá trang trí (có thể là đá CZ hoặc Moissanite) được mài cắt tỉ mỉ, tạo hiệu ứng lấp lánh nổi bật, tôn lên sự quyền lực và phong cách cá nhân. Bề mặt nhẫn được hoàn thiện thủ công với kỹ thuật đánh bóng và chạm khắc chuyên nghiệp, giúp từng chi tiết trở nên sắc nét và cuốn hút. Form nhẫn dày dặn, chắc chắn, ôm sát tay, mang lại cảm giác thoải mái khi đeo nhưng vẫn toát lên khí chất mạnh mẽ. Nhẫn bạc nam hoàng tử Calvin không chỉ là phụ kiện thời trang khẳng định gu thẩm mỹ, mà còn là biểu tượng của sự tự tin, thành đạt và phong cách quý tộc hiện đại. Đây cũng là món quà lý tưởng dành cho các dịp đặc biệt như sinh nhật, lễ kỷ niệm hoặc làm quà tặng ý nghĩa cho người đàn ông bạn trân trọng.', 1),
(77, 'Nhẫn Bạc Nam Jaden ', 920000, 'product-1754757814734-81051240.jpg', 50, 'Nhẫn bạc nam Jaden chế tác từ bạc 925 cao cấp, thiết kế mạnh mẽ và hiện đại. Bề mặt tinh xảo, form dày chắc chắn, tôn lên vẻ nam tính, phong độ và dễ phối với nhiều phong cách trang phục.', 'M', 'Nam', 'Bạc', 'Nhẫn bạc nam Jaden là mẫu trang sức dành cho phái mạnh, được chế tác từ bạc 925 cao cấp sáng bóng, bền màu và an toàn cho da. Thiết kế mang phong cách hiện đại kết hợp đường nét mạnh mẽ, tinh tế, tạo nên vẻ nam tính và cuốn hút. Bề mặt nhẫn được hoàn thiện tỉ mỉ, có thể đánh bóng sang trọng hoặc chạm khắc họa tiết độc đáo, giúp sản phẩm nổi bật và khác biệt. Form nhẫn dày dặn, ôm vừa tay, mang lại cảm giác chắc chắn và thoải mái khi đeo, phù hợp cả trong sinh hoạt hằng ngày lẫn các dịp đặc biệt. Với phong cách đa dụng, nhẫn bạc nam Jaden dễ dàng kết hợp cùng nhiều loại trang phục, từ năng động, trẻ trung đến lịch lãm. Không chỉ là phụ kiện thời trang khẳng định gu thẩm mỹ và phong cách sống, nhẫn còn mang ý nghĩa về sự tự tin, bản lĩnh và phong độ của người đàn ông hiện đại. Đây cũng là món quà tinh tế và ý nghĩa để tặng cho bạn bè, người thân vào những dịp quan trọng như sinh nhật, kỷ niệm hay lễ tết.', 1),
(78, 'Dây Chuyền Đôi Đính Đá Quý', 1800000, 'product-1754761804269-840817026.jpg', 50, 'Dây chuyền đôi đính đá quý từ bạc 925 sáng bóng, thiết kế đồng điệu cho nam và nữ. Viên đá lấp lánh tượng trưng cho tình yêu, may mắn và sự gắn kết bền chặt.', 'M', 'Unisex', 'Bạc, Đá Quý', 'Dây chuyền đôi đính đá quý là biểu tượng ngọt ngào của tình yêu và sự gắn kết, được chế tác tinh xảo từ bạc 925 cao cấp, sáng bóng và bền màu. Mỗi sợi dây mang thiết kế đồng điệu nhưng vẫn có nét riêng cho nam và nữ, thể hiện sự hòa hợp nhưng vẫn tôn vinh cá tính của từng người. Điểm nhấn nổi bật là viên đá quý lấp lánh ở mặt dây, được mài cắt tỉ mỉ, tạo hiệu ứng phản quang rực rỡ ở mọi góc nhìn. Đá quý không chỉ mang vẻ đẹp sang trọng mà còn ẩn chứa ý nghĩa phong thủy, tượng trưng cho may mắn, hạnh phúc và sự vĩnh cửu. Dây chuyền có độ dài tiêu chuẩn, ôm vừa vặn và thoải mái khi đeo cả ngày. Kiểu dáng thanh lịch, dễ phối hợp với nhiều loại trang phục và phong cách, từ thường ngày đến trang trọng. Dây chuyền đôi đính đá quý không chỉ là món trang sức đẹp mắt mà còn là món quà ý nghĩa dành tặng người yêu, vợ chồng hoặc cặp đôi trong những dịp đặc biệt như kỷ niệm, lễ tình nhân, sinh nhật hay ngày cưới.', 3),
(79, 'Dây Chuyền Bạc Đính Đá Quý Cỏ 4 Lá', 1600000, 'product-1754762830298-823559292.jpg', 50, 'Dây chuyền bạc cỏ 4 lá đính đá quý từ bạc 925 sáng bóng, thiết kế tinh xảo tượng trưng cho may mắn, tình yêu và hy vọng. Phụ kiện thanh lịch, dễ phối và ý nghĩa làm quà tặng.', 'M', 'Nữ', 'Bạc, Đá Quý', 'Dây chuyền bạc đính đá quý cỏ 4 lá là món trang sức mang ý nghĩa may mắn và hạnh phúc, được chế tác từ bạc 925 cao cấp sáng bóng, bền màu và an toàn cho da. Mặt dây hình cỏ 4 lá – biểu tượng của sự may mắn, tình yêu, hy vọng và niềm tin – được thiết kế tinh xảo với từng cánh lá đính đá quý lấp lánh. Những viên đá được mài cắt tỉ mỉ, tạo hiệu ứng phản quang rực rỡ, giúp sản phẩm nổi bật dưới mọi góc sáng. Phần dây mảnh nhưng chắc chắn, có độ dài vừa vặn, mang lại cảm giác thoải mái và tôn lên đường nét thanh thoát của cổ. Thiết kế thanh lịch, dễ dàng kết hợp với nhiều phong cách trang phục, từ nhẹ nhàng, nữ tính đến hiện đại, sang trọng. Dây chuyền bạc đính đá quý cỏ 4 lá không chỉ là phụ kiện thời trang tinh tế mà còn là món quà ý nghĩa dành tặng người thân, bạn bè hay người yêu trong các dịp đặc biệt như sinh nhật, kỷ niệm, lễ tình nhân hoặc tốt nghiệp.', 3),
(80, 'Dây Chuyền Bạc Nữ Đính Đá Aurora', 1080000, 'product-1754763039434-401646183.jpg', 50, 'Dây chuyền bạc nữ đính đá Aurora từ bạc 925 sáng bóng, mặt đá đổi sắc rực rỡ như cực quang. Thiết kế tinh tế, sang trọng, tôn vẻ nữ tính và phù hợp nhiều phong cách trang phục.', 'M', 'Nữ', 'Bạc, Đá Quý', 'Dây chuyền bạc nữ đính đá Aurora được chế tác từ bạc 925 cao cấp sáng bóng, bền màu và an toàn cho da. Thiết kế tinh tế với mặt dây nổi bật bởi viên đá Aurora rực rỡ, đổi sắc cuốn hút dưới ánh sáng, gợi liên tưởng đến dải cực quang huyền ảo. Viên đá được mài cắt tỉ mỉ, phản chiếu ánh sáng đa chiều, tạo điểm nhấn sang trọng và nổi bật cho người đeo. Dây chuyền có độ dài tiêu chuẩn, ôm vừa vặn, phần xích nhỏ thanh mảnh nhưng chắc chắn, tôn lên đường nét thanh tú nơi cổ. Kiểu dáng hiện đại xen lẫn nét nữ tính giúp sản phẩm dễ dàng kết hợp với nhiều phong cách trang phục, từ trẻ trung, năng động đến dịu dàng, thanh lịch. Dây chuyền bạc nữ đính đá Aurora không chỉ là món phụ kiện thời trang nổi bật mà còn mang ý nghĩa may mắn, thu hút năng lượng tích cực. Đây là món quà tinh tế, ý nghĩa dành tặng bản thân hoặc người phụ nữ bạn yêu quý trong các dịp đặc biệt như sinh nhật, kỷ niệm, lễ tình nhân hay 8/3.', 3),
(81, 'Dây Chuyền Cạc Hình Ánh Sao Cyrus', 1500000, 'product-1754763557414-733548011.jpg', 50, 'Dây chuyền bạc ánh sao Cyrus từ bạc 925 sáng bóng, mặt sao đính đá CZ lấp lánh tượng trưng cho hy vọng và tỏa sáng. Thiết kế tinh tế, dễ phối cùng nhiều phong cách trang phục.', 'M', 'Nam', 'Bạc', 'Dây chuyền bạc hình ánh sao Cyrus được chế tác từ bạc 925 cao cấp, sáng bóng và bền màu, mang đến vẻ đẹp sang trọng và tinh tế cho người đeo. Mặt dây lấy cảm hứng từ hình ảnh ngôi sao tỏa sáng, biểu tượng của hy vọng, khát vọng và sự dẫn lối, được thiết kế tinh xảo với các cánh sao cân đối, đính đá CZ lấp lánh như ánh sáng đêm trời. Những viên đá được mài cắt tỉ mỉ, tạo hiệu ứng phản chiếu rực rỡ dưới mọi góc nhìn, khiến mặt dây trở thành điểm nhấn nổi bật. Phần dây mảnh mai nhưng chắc chắn, có độ dài tiêu chuẩn, ôm vừa vặn và mang lại cảm giác thoải mái khi đeo. Thiết kế mang phong cách hiện đại pha chút lãng mạn, dễ dàng kết hợp với nhiều loại trang phục, từ thanh lịch nơi công sở đến dự tiệc sang trọng. Dây chuyền bạc hình ánh sao Cyrus không chỉ là món phụ kiện thời trang thu hút ánh nhìn mà còn là món quà ý nghĩa, gửi gắm thông điệp may mắn và tỏa sáng dành tặng người thân, bạn bè hoặc chính bản thân bạn trong những dịp đặc biệt.', 3),
(82, 'Dây Chuyền Đôi - Đính Đá CZ Thiên Thần Và Ác Quỷ', 1800000, 'product-1754764595051-338078204.jpg', 50, 'Dây chuyền đôi bạc 925 thiên thần và ác quỷ, đính đá CZ lấp lánh. Thiết kế biểu tượng cho sự hòa quyện giữa hai cá tính đối lập, ý nghĩa và độc đáo cho các cặp đôi.', 'M', 'Unisex', 'Bạc, Đá Quý', 'Dây chuyền đôi đính đá CZ thiên thần và ác quỷ là biểu tượng độc đáo của sự hòa quyện giữa hai cá tính đối lập – ngọt ngào và mạnh mẽ, dịu dàng và cá tính. Sản phẩm được chế tác từ bạc 925 cao cấp, sáng bóng, bền màu và an toàn cho da. Mỗi chiếc dây chuyền mang một thiết kế riêng biệt: một bên là hình đôi cánh thiên thần mềm mại, đính đá CZ lấp lánh tượng trưng cho sự thuần khiết và yêu thương; bên còn lại là đôi cánh ác quỷ cá tính, sắc nét, phản ánh sự mạnh mẽ và táo bạo.\r\n\r\nĐá CZ được mài cắt tỉ mỉ, tạo hiệu ứng phản chiếu ánh sáng rực rỡ, khiến sản phẩm nổi bật ở mọi góc nhìn. Dây chuyền có độ dài tiêu chuẩn, ôm vừa vặn cổ và mang lại cảm giác thoải mái khi đeo. Thiết kế mang tính biểu tượng, phù hợp cho các cặp đôi muốn thể hiện tình yêu, sự gắn bó nhưng vẫn tôn trọng cá tính riêng.\r\n\r\nDây chuyền đôi thiên thần và ác quỷ không chỉ là phụ kiện thời trang nổi bật mà còn là món quà ý nghĩa cho các dịp đặc biệt như kỷ niệm, lễ tình nhân, sinh nhật hay Giáng Sinh, gửi gắm thông điệp về sự cân bằng và hòa hợp trong tình yêu.', 3),
(83, 'Bông Tai Bạc Ý Đính Đá Quý', 850000, 'product-1755935268796-795095228.jpg', 50, 'Bông tai bạc Ý đính đá quý được chế tác từ bạc 925 cao cấp, thiết kế tinh xảo kết hợp đá quý lấp lánh, tôn lên vẻ đẹp sang trọng và quyến rũ. Phù hợp đeo hằng ngày hoặc trong các dịp đặc biệt.', 'M', 'Nữ', 'Bạc, Đá Quý', 'Bông tai bạc Ý đính đá quý là sự kết hợp hoàn hảo giữa vẻ đẹp tinh tế và phong cách thời thượng, mang đến cho bạn một món trang sức sang trọng và đẳng cấp. Được chế tác từ bạc Ý cao cấp 925 – chất liệu nổi tiếng với độ sáng bóng và bền đẹp theo thời gian, sản phẩm không chỉ đảm bảo an toàn cho làn da nhạy cảm mà còn dễ dàng bảo quản, giữ được độ sáng như mới sau thời gian dài sử dụng.\r\n\r\nĐiểm nhấn nổi bật của bông tai chính là viên đá quý được tuyển chọn kỹ lưỡng, sở hữu độ trong suốt, lấp lánh và phản chiếu ánh sáng tuyệt đẹp ở mọi góc nhìn. Thiết kế tinh xảo, hiện đại kết hợp với đường nét mềm mại giúp tôn lên nét thanh thoát và quyến rũ cho khuôn mặt, phù hợp với nhiều phong cách từ nhẹ nhàng, thanh lịch đến sang trọng, quý phái.\r\n\r\nSản phẩm phù hợp để đeo hằng ngày hoặc trong những dịp đặc biệt như tiệc tùng, sự kiện, gặp gỡ đối tác hay hẹn hò. Đây cũng là món quà ý nghĩa dành tặng người thân, bạn bè hoặc người thương trong các dịp quan trọng. Với bông tai bạc Ý đính đá quý, bạn sẽ luôn tự tin tỏa sáng và khẳng định gu thẩm mỹ tinh tế của mình.', 2),
(84, 'Bông Tai Bạc Ngọc Trai Fidelma', 684000, 'product-1755935520731-450954721.jpg', 50, 'Bông tai bạc ngọc trai Fidelma được chế tác từ bạc Ý 925 cao cấp, kết hợp ngọc trai sáng bóng tinh khiết, mang đến vẻ đẹp sang trọng, thanh lịch và nữ tính, phù hợp cho mọi phong cách và dịp đặc biệt.', 'M', 'Nữ', 'Bạc, Ngọc trai', 'Bông tai bạc ngọc trai Fidelma là sự lựa chọn hoàn hảo cho những ai yêu thích phong cách sang trọng, tinh tế và nữ tính. Được chế tác từ bạc Ý 925 cao cấp, sản phẩm có độ sáng bóng tự nhiên, chống oxy hóa hiệu quả và an toàn tuyệt đối cho làn da, kể cả da nhạy cảm. Thiết kế đơn giản nhưng tinh xảo, bông tai Fidelma mang đến vẻ đẹp thanh lịch, phù hợp với nhiều phong cách thời trang khác nhau.\r\n\r\nĐiểm nhấn đặc biệt của sản phẩm chính là viên ngọc trai thiên nhiên cao cấp, sở hữu sắc trắng ngà thanh khiết và bề mặt mịn màng, tròn đều. Ngọc trai không chỉ tôn lên vẻ đẹp quý phái, dịu dàng mà còn thể hiện sự đẳng cấp và gu thẩm mỹ tinh tế của người sở hữu. Khi kết hợp cùng ánh sáng lấp lánh từ bạc 925, bông tai tạo nên sức hút cuốn hút, giúp gương mặt thêm phần rạng rỡ.\r\n\r\nSản phẩm phù hợp để đeo trong nhiều dịp, từ đi làm, dạo phố đến dự tiệc, sự kiện quan trọng. Bên cạnh đó, bông tai bạc ngọc trai Fidelma còn là món quà ý nghĩa dành tặng người thân, bạn bè hoặc người thương trong những ngày đặc biệt, thể hiện sự trân trọng và yêu thương.', 2),
(85, 'Bông Tai Bạc Nữ Đính Đá Swarovski', 700000, 'product-1755935728466-354581700.jpg', 59, 'Bông tai bạc nữ đính đá Swarovski làm từ bạc Ý 925 cao cấp, kết hợp đá Swarovski lấp lánh sang trọng, thiết kế tinh xảo, hiện đại, tôn lên vẻ đẹp thanh lịch và quyến rũ, phù hợp cho mọi phong cách và dịp đặc biệt.', 'M', 'Nữ', 'Vàng, Đá Quý', 'Bông tai bạc nữ đính đá Swarovski là sự lựa chọn hoàn hảo dành cho những cô nàng yêu thích sự sang trọng, tinh tế và thời thượng. Sản phẩm được chế tác từ bạc Ý 925 cao cấp, nổi bật với độ sáng bóng tự nhiên, khả năng chống oxy hóa tốt và an toàn cho mọi loại da, kể cả da nhạy cảm. Thiết kế hiện đại kết hợp với những đường nét mềm mại giúp tôn lên vẻ đẹp thanh thoát và quyến rũ cho người đeo.\r\n\r\nĐiểm nhấn ấn tượng nhất của sản phẩm chính là viên đá Swarovski cao cấp – thương hiệu đá pha lê nổi tiếng thế giới, được biết đến với khả năng khúc xạ ánh sáng tuyệt vời. Mỗi viên đá được cắt gọt tỉ mỉ, tạo hiệu ứng lấp lánh, giúp bông tai rực rỡ và nổi bật ở mọi góc nhìn. Bông tai dễ dàng kết hợp với nhiều phong cách trang phục, từ năng động, trẻ trung đến quý phái, sang trọng, mang lại sự tự tin cho bạn trong mọi hoàn cảnh.\r\n\r\nSản phẩm phù hợp để đeo hằng ngày hoặc trong những dịp đặc biệt như tiệc tùng, gặp gỡ đối tác, sự kiện quan trọng hay những buổi hẹn hò lãng mạn. Ngoài ra, bông tai bạc nữ đính đá Swarovski còn là món quà ý nghĩa dành tặng người thân, bạn bè hoặc người thương, thay lời nhắn gửi yêu thương và trân trọng.', 2),
(86, 'Bông Tai Bạc Nam Fantastic', 690000, 'product-1755935889449-541441278.jpg', 52, 'Bông tai bạc nam Fantastic làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo, hiện đại và cá tính, tôn lên vẻ nam tính, mạnh mẽ và phong cách thời thượng, phù hợp cho nhiều phong cách và dịp đặc biệt.', 'M', 'Nam', 'Bạc', 'Bông tai bạc nam Fantastic là lựa chọn lý tưởng cho những chàng trai yêu thích phong cách hiện đại, cá tính và đậm chất thời trang. Được chế tác từ bạc Ý 925 cao cấp, sản phẩm sở hữu độ sáng bóng nổi bật, bền màu theo thời gian và an toàn tuyệt đối cho da, kể cả da nhạy cảm. Thiết kế mạnh mẽ, tối giản nhưng tinh xảo trong từng chi tiết giúp bông tai tạo nên dấu ấn riêng, tôn lên vẻ nam tính và phong thái tự tin cho người đeo.\r\n\r\nĐiểm đặc biệt của bông tai Fantastic nằm ở kiểu dáng thời thượng kết hợp những đường nét góc cạnh đầy cá tính, mang đến phong cách vừa lịch lãm vừa năng động. Sản phẩm dễ dàng phối hợp với nhiều trang phục, từ phong cách đường phố trẻ trung đến thanh lịch sang trọng, giúp bạn luôn nổi bật và thu hút trong mọi tình huống.\r\n\r\nBông tai bạc nam Fantastic phù hợp để đeo hàng ngày hoặc trong những dịp đặc biệt như gặp gỡ bạn bè, sự kiện, tiệc tùng hoặc hẹn hò. Đây cũng là món quà ý nghĩa dành tặng cho người thân, bạn bè hoặc người yêu, thay lời nhắn gửi sự quan tâm và phong cách tinh tế.', 2),
(87, 'Bông Tai Bạc Nam Polaris', 730000, 'product-1755936063670-950309651.jpg', 50, 'Bông tai bạc nam Polaris làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo, hiện đại và mạnh mẽ, lấy cảm hứng từ ngôi sao Bắc Đẩu, tôn lên phong cách cá tính, thời thượng, phù hợp cho nhiều trang phục và dịp đặc biệt.', 'M', 'Nam', 'Bạc', 'Bông tai bạc nam Polaris là lựa chọn hoàn hảo dành cho những chàng trai yêu thích phong cách hiện đại, mạnh mẽ và cá tính. Được chế tác từ bạc Ý 925 cao cấp, sản phẩm có độ sáng bóng nổi bật, chống oxy hóa hiệu quả và an toàn cho da, kể cả làn da nhạy cảm. Thiết kế tinh xảo kết hợp với đường nét khỏe khoắn mang đến vẻ ngoài thời thượng, giúp bạn tự tin thể hiện phong cách riêng.\r\n\r\nLấy cảm hứng từ ngôi sao Bắc Đẩu (Polaris) – biểu tượng của sự định hướng và vững vàng, bông tai mang đến cảm giác mạnh mẽ, bền bỉ và tự do. Kiểu dáng tối giản nhưng sang trọng phù hợp với nhiều phong cách khác nhau, từ năng động, trẻ trung đến lịch lãm, nam tính. Dù kết hợp cùng trang phục thường ngày hay phong cách thời trang dự tiệc, sản phẩm đều giúp bạn nổi bật và cuốn hút.\r\n\r\nBông tai bạc nam Polaris thích hợp để đeo trong nhiều dịp, từ đi chơi, dạo phố đến sự kiện, tiệc tùng hoặc hẹn hò. Ngoài ra, đây còn là món quà ý nghĩa dành tặng bạn bè, người thân hoặc người yêu, thể hiện sự quan tâm và gu thẩm mỹ tinh tế của bạn.', 2),
(88, 'Lắc Tay Nữ Mạ Bạch Kim', 1120000, 'product-1755936310919-44879609.jpg', 40, 'Lắc tay nữ mạ bạch kim thiết kế tinh xảo, sang trọng với lớp mạ bạch kim sáng bóng, bền đẹp và an toàn cho da. Phù hợp nhiều phong cách thời trang, tôn lên vẻ thanh lịch, quý phái cho phái đẹp.', 'S,M,L', 'Nữ', 'Bạch Kim', 'Lắc tay nữ mạ bạch kim là món trang sức tinh tế, sang trọng, giúp tôn lên vẻ đẹp thanh lịch và quý phái cho phái nữ. Sản phẩm được chế tác từ chất liệu hợp kim cao cấp, bề mặt mạ bạch kim sáng bóng, chống oxy hóa và bền màu theo thời gian, đảm bảo an toàn cho da, kể cả da nhạy cảm. Với thiết kế tinh xảo, đường nét mềm mại, lắc tay mang đến sự cuốn hút và điểm nhấn nổi bật trên cổ tay.\r\n\r\nBạch kim từ lâu đã được xem là biểu tượng của sự sang trọng và đẳng cấp. Lớp mạ cao cấp không chỉ tăng độ bền đẹp mà còn tạo hiệu ứng phản chiếu ánh sáng, giúp sản phẩm luôn nổi bật dưới mọi góc nhìn. Thiết kế tối giản nhưng hiện đại, phù hợp với nhiều phong cách thời trang khác nhau, từ nữ tính, dịu dàng đến sang trọng, quý phái.\r\n\r\nLắc tay nữ mạ bạch kim thích hợp để đeo hằng ngày hoặc trong các dịp đặc biệt như tiệc tùng, sự kiện, gặp gỡ đối tác hoặc hẹn hò. Đây cũng là món quà ý nghĩa dành tặng cho người thân, bạn bè hoặc người thương trong các dịp quan trọng, thể hiện sự quan tâm và gu thẩm mỹ tinh tế.', 4),
(89, 'Lắc Tay Bạc Nữ Đính Pha Lê Swarovski', 937000, 'product-1755936567169-380386543.jpg', 50, 'Lắc tay bạc nữ đính pha lê Swarovski làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo kết hợp pha lê Swarovski lấp lánh, mang đến vẻ đẹp sang trọng, quý phái và tôn lên nét nữ tính, duyên dáng cho phái đẹp.', 'S,M,L', 'Nữ', 'Bạc, Đá Quý', 'Lắc tay bạc nữ đính pha lê Swarovski là sự lựa chọn hoàn hảo cho những cô nàng yêu thích sự tinh tế, sang trọng và đẳng cấp. Sản phẩm được chế tác từ bạc Ý 925 cao cấp, nổi bật với độ sáng bóng tự nhiên, khả năng chống oxy hóa tốt và an toàn tuyệt đối cho da, kể cả da nhạy cảm. Thiết kế thanh mảnh, tinh xảo cùng đường nét mềm mại tạo nên vẻ đẹp duyên dáng, tôn lên nét nữ tính và quý phái cho người đeo.\r\n\r\nĐiểm nhấn nổi bật của sản phẩm chính là pha lê Swarovski cao cấp – thương hiệu pha lê nổi tiếng thế giới với khả năng khúc xạ ánh sáng tuyệt vời. Mỗi viên pha lê đều được cắt gọt tỉ mỉ, mang đến hiệu ứng lấp lánh rực rỡ ở mọi góc nhìn, giúp lắc tay trở thành điểm nhấn nổi bật cho phong cách thời trang.\r\n\r\nLắc tay bạc nữ đính pha lê Swarovski phù hợp để đeo hằng ngày hoặc trong các dịp đặc biệt như tiệc tùng, gặp gỡ đối tác, sự kiện quan trọng hay những buổi hẹn hò lãng mạn. Đây cũng là món quà ý nghĩa dành tặng người thân, bạn bè hoặc người thương trong các dịp quan trọng, thể hiện sự trân trọng và yêu thương.', 4),
(90, 'Lắc Tay Bạc Nữ Đính Đá CZ Hoa Hồng', 854000, 'product-1755937250690-313892034.jpg', 50, 'Lắc tay bạc nữ đính đá CZ hoa hồng làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo kết hợp họa tiết hoa hồng và đá CZ lấp lánh, tôn lên vẻ đẹp nữ tính, sang trọng và quý phái cho phái đẹp.', 'S,M,L', 'Nữ', 'Bạc, Đá Quý', 'Lắc tay bạc nữ đính đá CZ hoa hồng là món trang sức tinh tế, mang vẻ đẹp nữ tính, sang trọng và đầy cuốn hút. Sản phẩm được chế tác từ bạc Ý 925 cao cấp, nổi bật với độ sáng bóng tự nhiên, chống oxy hóa hiệu quả và an toàn tuyệt đối cho da, kể cả làn da nhạy cảm. Thiết kế mềm mại với đường nét uyển chuyển, lắc tay ôm trọn cổ tay một cách thanh thoát, tôn lên nét duyên dáng và quý phái cho phái đẹp.\r\n\r\nĐiểm nhấn đặc biệt của sản phẩm là họa tiết hoa hồng tinh xảo kết hợp cùng đá CZ (Cubic Zirconia) cao cấp. Những viên đá CZ được cắt gọt tỉ mỉ, sở hữu độ trong suốt và lấp lánh không kém gì kim cương, tạo nên hiệu ứng ánh sáng rực rỡ và nổi bật. Thiết kế hoa hồng biểu trưng cho tình yêu, sự nữ tính và vẻ đẹp thuần khiết, mang đến cho người đeo phong cách vừa ngọt ngào vừa sang trọng.\r\n\r\nLắc tay bạc nữ đính đá CZ hoa hồng phù hợp để đeo hằng ngày hoặc trong các dịp đặc biệt như tiệc tùng, hẹn hò, sự kiện quan trọng hay gặp gỡ đối tác. Ngoài ra, sản phẩm còn là món quà ý nghĩa để dành tặng cho bạn bè, người thân hoặc người thương trong những dịp quan trọng, thay lời gửi gắm yêu thương và trân trọng.', 4),
(91, 'Lắc Tay Bạc Cặp Đôi Tình Yêu Forever Love', 1599000, 'product-1755937409721-45825509.jpg', 50, 'Lắc tay bạc cặp đôi tình yêu Forever Love làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo khắc chữ “Forever Love” ý nghĩa, tượng trưng cho tình yêu bền chặt và vĩnh cửu, phù hợp làm quà tặng cho các cặp đôi.', 'S,M,L', 'Unisex', 'Bạc', 'Lắc tay bạc cặp đôi tình yêu Forever Love là biểu tượng ngọt ngào của tình yêu vĩnh cửu, được thiết kế dành riêng cho các cặp đôi muốn lưu giữ những khoảnh khắc đặc biệt. Sản phẩm được chế tác từ bạc Ý 925 cao cấp, bề mặt sáng bóng, chống oxy hóa và an toàn tuyệt đối cho da. Thiết kế tinh tế, hiện đại với từng đường nét mềm mại giúp lắc tay ôm vừa vặn cổ tay, mang lại cảm giác thoải mái và sang trọng khi đeo.\r\n\r\nĐiểm nhấn nổi bật của sản phẩm là khắc chữ “Forever Love” – thông điệp ý nghĩa thể hiện sự bền chặt, chung thủy và tình cảm sâu sắc giữa hai người. Lắc tay nam được thiết kế mạnh mẽ, cá tính, trong khi lắc tay nữ mềm mại, thanh thoát, tạo nên sự hài hòa và đồng điệu. Đây chính là phụ kiện lý tưởng để các cặp đôi thể hiện tình yêu và sự gắn kết.\r\n\r\nSản phẩm phù hợp làm quà tặng kỷ niệm, quà sinh nhật, lễ tình nhân, kỷ niệm ngày cưới hoặc các dịp đặc biệt khác. Với thiết kế tinh xảo và ý nghĩa sâu sắc, lắc tay bạc cặp đôi tình yêu Forever Love không chỉ là một món trang sức đẹp mà còn là biểu tượng của tình yêu bất diệt, lưu giữ những kỷ niệm đáng nhớ.', 4),
(92, 'Vòng Tay Bạc Đính Đá Pha Lê Eye Of The Muse', 1600000, 'product-1755937688165-797532748.jpg', 50, 'Vòng tay bạc đính đá pha lê Eye Of The Muse làm từ bạc Ý 925 cao cấp, thiết kế tinh xảo kết hợp pha lê lấp lánh, tôn lên vẻ đẹp sang trọng, quyến rũ và hiện đại, phù hợp cho nhiều phong cách và dịp đặc biệt.', 'S,M,L', 'Nữ', 'Bạc, Đá Quý', 'Vòng tay bạc đính đá pha lê Eye Of The Muse là món trang sức sang trọng, tinh tế, mang đến vẻ đẹp quyến rũ, hiện đại và đầy cuốn hút cho phái đẹp. Sản phẩm được chế tác từ bạc Ý 925 cao cấp, nổi bật với độ sáng bóng hoàn hảo, chống oxy hóa và bền màu theo thời gian, đồng thời an toàn cho mọi loại da, kể cả da nhạy cảm. Thiết kế mềm mại, thanh mảnh ôm trọn cổ tay, giúp tôn lên nét duyên dáng và nữ tính.\r\n\r\nĐiểm nhấn đặc biệt của sản phẩm nằm ở viên đá pha lê cao cấp với hiệu ứng phản chiếu ánh sáng rực rỡ, tạo nên sức hút nổi bật ở mọi góc nhìn. Họa tiết Eye Of The Muse độc đáo tượng trưng cho sự sáng tạo, cảm hứng và sức mạnh nội tâm, giúp người đeo thêm tự tin, tỏa sáng và thể hiện phong cách riêng.\r\n\r\nVòng tay bạc đính đá pha lê Eye Of The Muse phù hợp với nhiều phong cách thời trang, từ năng động, trẻ trung đến sang trọng, quý phái. Sản phẩm thích hợp để đeo hằng ngày hoặc trong các dịp đặc biệt như tiệc tùng, hẹn hò, gặp gỡ đối tác hay sự kiện quan trọng. Đây cũng là món quà ý nghĩa dành tặng bạn bè, người thân hoặc người thương, thể hiện sự trân trọng và tình cảm sâu sắc.', 5),
(93, 'Vòng Tay Bạc Đặc S990', 2300000, 'product-1755937890301-628912377.jpg', 50, 'Vòng tay bạc đặc S990 chế tác từ bạc nguyên chất 99%, thiết kế tinh xảo, sáng bóng và bền đẹp, an toàn cho da. Phong cách tối giản, thanh lịch, phù hợp đeo hằng ngày hoặc làm quà tặng ý nghĩa.', 'S,M,L', 'Nữ', 'Bạc', 'Vòng tay bạc đặc S990 là lựa chọn lý tưởng cho những ai yêu thích sự tinh khiết, sang trọng và đẳng cấp. Được chế tác từ bạc nguyên chất S990 với hàm lượng bạc lên đến 99%, sản phẩm sở hữu độ sáng bóng tự nhiên, bền đẹp theo thời gian và an toàn tuyệt đối cho da, kể cả làn da nhạy cảm. Thiết kế tối giản nhưng tinh tế, vòng tay mang lại cảm giác thoải mái khi đeo và dễ dàng kết hợp với nhiều phong cách trang phục khác nhau.\r\n\r\nBạc S990 nổi tiếng với độ tinh khiết cao, không pha tạp, giúp vòng tay có màu sáng mịn đặc trưng và giá trị thẩm mỹ vượt trội. Sản phẩm được chế tác tỉ mỉ trong từng chi tiết, đảm bảo bề mặt nhẵn mịn, tạo cảm giác sang trọng nhưng vẫn gần gũi và thanh lịch. Thiết kế đơn giản, tinh xảo phù hợp với nhiều đối tượng, từ các bạn trẻ yêu thích sự năng động đến những người ưa chuộng phong cách thanh lịch, tối giản.\r\n\r\nVòng tay bạc đặc S990 thích hợp để đeo hằng ngày, đi làm, dạo phố hoặc trong những dịp quan trọng. Đây cũng là món quà ý nghĩa dành tặng người thân, bạn bè hoặc người thương, thể hiện sự trân trọng và gu thẩm mỹ tinh tế. Với sự kết hợp hoàn hảo giữa chất liệu cao cấp và thiết kế tinh xảo, sản phẩm mang đến vẻ đẹp thanh lịch, sang trọng và giá trị bền vững theo thời gian.', 5);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `tintuc`
--

CREATE TABLE `tintuc` (
  `MaTinTuc` int(11) NOT NULL,
  `TieuDe` varchar(100) NOT NULL,
  `MoTaNgan` varchar(300) NOT NULL,
  `Hinh` varchar(255) NOT NULL,
  `NoiDungChiTiet` text NOT NULL,
  `MaDanMucTT` int(11) NOT NULL,
  `TrangThai` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `tintuc`
--

INSERT INTO `tintuc` (`MaTinTuc`, `TieuDe`, `MoTaNgan`, `Hinh`, `NoiDungChiTiet`, `MaDanMucTT`, `TrangThai`) VALUES
(1, 'Xu hướng vàng trắng 2025', 'Khám phá các thiết kế vàng trắng được ưa chuộng năm nay', 'product-1755411839107-269696720.jpg', 'Xu hướng vàng trắng năm 2025\r\n1. Vàng trắng: Từ một xu hướng đến \"phong trào\"\r\n\r\nVàng trắng không chỉ còn là trào lưu nhất thời — năm 2025, nó đã trở thành một phong trào bền vững trong thế giới trang sức. Với thiết kế hiện đại, tính linh hoạt cao và vẻ đẹp vượt thời gian, vàng trắng đang dần chiếm trọn lòng tin của người yêu trang sức.\r\nThe Kairavi\r\n\r\n2. Nhẫn nam vàng trắng kết hợp kim cương nhân tạo\r\n\r\nMột điểm nổi bật khác là sự lên ngôi của nhẫn nam vàng trắng đính kim cương nhân tạo. Thiết kế mang vẻ ngoài lịch lãm, tinh tế, dễ phù hợp với nhiều phong cách — từ công sở đến phong cách đường phố. Kim cương nhân tạo vừa thân thiện với môi trường, vừa mang lại giá trị thẩm mỹ cao với chi phí phải chăng.\r\nViễn Chí Bảo\r\n\r\n3. Trang sức lấy cảm hứng từ thiên nhiên\r\n\r\nNăm 2025 đánh dấu sự trở lại mạnh mẽ của các thiết kế mô phỏng thiên nhiên: từ lá cây, hoa, cánh bướm đến họa tiết biển cả. Đây là lựa chọn lý tưởng cho những ai yêu thích vẻ đẹp nhẹ nhàng, tinh xảo và giàu câu chuyện.\r\nskymond.vn\r\n\r\n4. Phong cách cá nhân hóa – Layering & Mismatched\r\n\r\nXu hướng layering (đeo chồng nhiều vòng) và mismatched jewelry (không đồng bộ một bên trở lại) vẫn rất được ưa chuộng. Cách phối hợp dây chuyền, nhẫn hoặc khuyên tai theo phong cách cá nhân tạo nên vẻ ngoài nổi bật mà vẫn cá tính.\r\nClassy Women Collection\r\nskymond.vn\r\n\r\n5. Nhẫn đính đá đa sắc và thiết kế nghệ thuật\r\n\r\nCác mẫu nhẫn được đính nhiều viên đá màu như peridot, turquoise, topaz… đang thịnh hành, tạo điểm nhấn nghệ thuật bắt mắt và hiện đại.\r\nNew York Post\r\n\r\n6. Nhẫn cầu hôn sáng tạo – Xu hướng cá nhân & bền vững\r\n\r\nCác thiết kế nhẫn cầu hôn đặc biệt ưa chuộng vẻ cá nhân hoá: sử dụng đá màu, kiểu cắt độc đáo, thiết kế bất đối xứng, và kết hợp nhiều kim loại như vàng trắng, vàng vàng hay platinum. Khách hàng ngày càng quan tâm đến nguồn gốc đá quý — ưu tiên lựa chọn kim cương nhân tạo, tái chế và kích thước không quá truyền thống như “champagne” hay “salt-and-pepper”.', 1, 1),
(2, '5 bước chăm sóc da khi đeo trang sức', 'Hướng dẫn bảo vệ làn da khỏi tác dụng phụ của kim loại', 'product-1755411742172-792629775.jpeg', '1. Làm sạch da trước khi đeo trang sức\r\n\r\nRửa sạch vùng da (tay, cổ, tai...) bằng sữa rửa dịu nhẹ.\r\n\r\nĐảm bảo da khô thoáng, không còn mồ hôi hoặc dầu thừa để giảm nguy cơ vi khuẩn tích tụ và hạn chế xỉn màu da.\r\n\r\n2. Dưỡng ẩm và tạo lớp bảo vệ\r\n\r\nThoa một lớp kem dưỡng ẩm mỏng hoặc lotion không gây nhờn dính.\r\n\r\nCó thể dùng kem chống nắng (nếu ra ngoài) vì tia UV làm da dễ bị sạm quanh khu vực có trang sức.\r\n\r\nVới người da nhạy cảm, nên dùng kem bảo vệ da chuyên biệt (barrier cream) để ngăn tiếp xúc trực tiếp với kim loại.\r\n\r\n3. Chọn trang sức an toàn\r\n\r\nƯu tiên bạc, vàng, bạch kim, hoặc thép y tế, tránh niken hay hợp kim rẻ tiền dễ gây dị ứng.\r\n\r\nKhông đeo quá chật, vì ma sát mạnh sẽ làm da trầy xước, đổ mồ hôi và dễ viêm da.\r\n\r\n4. Vệ sinh trang sức thường xuyên\r\n\r\nLàm sạch trang sức bằng dung dịch chuyên dụng hoặc nước ấm pha muối/baking soda (tùy loại).\r\n\r\nTránh để trang sức bẩn hoặc ẩm vì vi khuẩn và nấm mốc dễ gây viêm da.\r\n\r\n5. Chăm sóc da sau khi tháo trang sức\r\n\r\nRửa lại vùng da bằng nước sạch, lau khô.\r\n\r\nThoa một lớp kem dưỡng phục hồi hoặc gel nha đam để làm dịu da.\r\n\r\nNếu có dấu hiệu đỏ, ngứa, rát → dùng kem chống kích ứng nhẹ (chứa panthenol, kẽm oxide) hoặc đi khám da liễu nếu nặng.', 2, 1),
(3, 'Phối đồ hè cùng trang sức nhẹ nhàng', 'Trang sức không chỉ đẹp mà còn tạo điểm nhấn trong thời trang hè', 'product-1754906802245-20596037.png', 'Gợi ý các cách mix đồ với vòng tay, dây chuyền mùa hè.', 3, 1),
(4, 'Cẩm nang chọn quà sinh nhật cho người yêu', 'Tư vấn chọn nhẫn, vòng phù hợp theo tính cách', 'product-1754906793894-212731039.png', 'Tổng hợp các mẫu quà tặng được ưa thích.', 4, 1),
(5, 'Tuần lễ vàng – ưu đãi sốc!', 'Khuyến mãi toàn bộ cửa hàng đến 50%', 'product-1754906607335-152935244.png', 'Chi tiết chương trình giảm giá và thời gian áp dụng.', 5, 1),
(6, 'Khách hàng chia sẻ trải nghiệm mua nhẫn cưới', 'Cảm nhận từ khách hàng thực tế', 'product-1754906504474-364699109.png', 'Câu chuyện thật từ cặp đôi đã chọn trang sức tại shop.', 6, 1),
(7, 'Bí quyết mix & match đồ sang chảnh', 'Làm sao để toát lên thần thái sang trọng chỉ với phụ kiện nhỏ?', 'product-1754906363334-665597187.png', 'Kinh nghiệm phối trang sức theo phong cách cá nhân.', 7, 1),
(8, 'Hướng dẫn chọn trang sức cưới phù hợp với từng phong cách', 'Khám phá hướng dẫn chọn trang sức cưới phù hợp với từng phong cách từ cổ điển, hiện đại, bohemian đến tối giản. Bí quyết giúp cô dâu tỏa sáng, tự tin và lộng lẫy trong ngày trọng đại của mình.', 'product-1754671598037-570371682.jpg', 'Ngày cưới là một trong những khoảnh khắc trọng đại nhất của cuộc đời, và bên cạnh váy cưới, bộ trang sức chính là yếu tố tôn lên vẻ đẹp, khí chất của cô dâu. Tuy nhiên, không phải ai cũng biết cách chọn trang sức cưới sao cho hài hòa với phong cách cá nhân và tổng thể tiệc cưới. Một bộ trang sức phù hợp sẽ giúp cô dâu trở nên lộng lẫy, tinh tế và tự tin tỏa sáng trong ngày hạnh phúc.\r\nBài viết này sẽ hướng dẫn bạn cách lựa chọn trang sức cưới phù hợp với từng phong cách, từ cổ điển đến hiện đại, từ tối giản đến sang trọng, để bạn tìm ra bộ trang sức hoàn hảo nhất.\r\n1. Xác định phong cách cưới của bạn\r\nTrước khi chọn trang sức, điều đầu tiên bạn cần làm là xác định phong cách tổng thể của đám cưới và hình ảnh bản thân muốn hướng tới.\r\nMột số phong cách cưới phổ biến:\r\n•	Cổ điển (Classic): Sang trọng, thanh lịch, thường chọn váy cưới dáng A hoặc váy công chúa.\r\n•	Hiện đại (Modern): Đơn giản, tinh tế, chú trọng vào đường cắt may và chất liệu.\r\n•	Bohemian (Boho): Tự do, phóng khoáng, gần gũi thiên nhiên.\r\n•	Vintage: Mang hơi thở hoài cổ với những chi tiết ren, ren móc hoặc váy cổ cao.\r\n•	Tối giản (Minimalist): Ít chi tiết, tập trung vào sự tinh tế và tính ứng dụng.\r\nPhong cách này sẽ là kim chỉ nam giúp bạn chọn kiểu dáng, chất liệu và màu sắc trang sức phù hợp.\r\n2. Trang sức cưới cho phong cách cổ điển\r\nPhong cách cổ điển luôn đề cao sự sang trọng và tinh tế. Với phong cách này, cô dâu nên chọn:\r\n•	Chất liệu: Vàng vàng, vàng trắng hoặc bạch kim.\r\n•	Kiểu dáng: Trang sức đính kim cương, ngọc trai, đá quý đơn sắc.\r\n•	Gợi ý: Bộ vòng cổ ngọc trai trắng kết hợp bông tai giọt nước, hoặc vòng cổ vàng trắng đính đá tròn.\r\n💡 Mẹo: Hạn chế đeo quá nhiều món cùng lúc, thay vào đó tập trung vào một món trang sức nổi bật như vòng cổ statement hoặc đôi bông tai sang trọng.\r\n3. Trang sức cưới cho phong cách hiện đại\r\nPhong cách hiện đại phù hợp với những cô dâu yêu thích sự tối giản nhưng vẫn cuốn hút.\r\n•	Chất liệu: Vàng hồng, vàng trắng hoặc bạc cao cấp.\r\n•	Kiểu dáng: Đường nét gọn gàng, thiết kế hình học hoặc bất đối xứng nhẹ.\r\n•	Gợi ý: Bông tai dạng vòng mảnh, vòng cổ choker đính đá nhỏ, hoặc nhẫn bản mảnh nhiều lớp.\r\n💡 Mẹo: Nếu váy cưới của bạn đơn giản, hãy chọn trang sức có điểm nhấn ánh kim hoặc đá màu nhạt để tạo sự nổi bật vừa phải.\r\n4. Trang sức cưới cho phong cách Bohemian\r\nBoho mang đến cảm giác phóng khoáng, tự do và hòa hợp thiên nhiên, thường hợp với đám cưới ngoài trời.\r\n•	Chất liệu: Bạc, vàng mờ, hợp kim vintage.\r\n•	Kiểu dáng: Đính đá tự nhiên, đá màu như turquoise, opal hoặc thạch anh hồng.\r\n•	Gợi ý: Bông tai dài nhiều tầng, vòng cổ layering, vòng tay xếp chồng.\r\n💡 Mẹo: Đừng ngại kết hợp nhiều món trang sức cùng lúc, nhưng hãy giữ sự đồng điệu về chất liệu và màu sắc.\r\n5. Trang sức cưới cho phong cách Vintage\r\nPhong cách vintage mang nét hoài cổ, lãng mạn, phù hợp với cô dâu yêu thích những chi tiết tinh xảo.\r\n•	Chất liệu: Vàng cổ, vàng hồng hoặc bạc chạm khắc.\r\n•	Kiểu dáng: Họa tiết hoa lá, ren, giọt nước; đá quý cắt cabochon.\r\n•	Gợi ý: Vòng cổ dây chuyền dài, trâm cài tóc đính đá, bông tai cổ điển.\r\n💡 Mẹo: Trang sức vintage thường có màu trầm, vì vậy hãy chọn váy cưới màu ivory hoặc champagne để hài hòa.\r\n6. Trang sức cưới cho phong cách tối giản\r\nPhong cách tối giản hướng đến ít nhưng tinh, chú trọng chất lượng hơn số lượng.\r\n•	Chất liệu: Vàng trắng, vàng hồng hoặc bạc sáng bóng.\r\n•	Kiểu dáng: Đơn sắc, bản mảnh, thiết kế trơn hoặc đính một viên đá nhỏ.\r\n•	Gợi ý: Bông tai stud kim cương nhỏ, vòng cổ sợi mảnh, nhẫn trơn.\r\n💡 Mẹo: Nếu bạn theo phong cách này, hãy chọn một món trang sức duy nhất làm điểm nhấn, ví dụ đôi bông tai kim cương tinh tế.\r\n7. Lưu ý khi chọn trang sức cưới\r\nBất kể phong cách nào, khi chọn trang sức cưới bạn cũng cần lưu ý:\r\n•	Phù hợp với váy cưới: Cổ váy cao hợp với bông tai dài, cổ váy trễ vai hợp với vòng cổ statement.\r\n•	Cân đối với gương mặt: Gương mặt tròn hợp bông tai dài, gương mặt dài hợp bông tai tròn hoặc ngang.\r\n•	Tông màu da: Da ấm hợp vàng vàng, da lạnh hợp vàng trắng hoặc bạc.\r\n•	Không lấn át vẻ đẹp tự nhiên: Trang sức nên tôn lên nét đẹp chứ không “lấn át” gương mặt.\r\n8. Kết hợp trang sức cưới với phụ kiện khác\r\nNgoài trang sức, cô dâu còn có thể kết hợp với:\r\n•	Khăn voan: Chọn voan đơn giản nếu trang sức cầu kỳ, hoặc ngược lại.\r\n•	Vương miện: Hợp với phong cách cổ điển, công chúa.\r\n•	Trâm cài tóc: Tạo điểm nhấn tinh tế cho tóc búi hoặc tóc xõa.\r\n9. Mẹo giữ trang sức cưới luôn mới\r\n•	Cất giữ trong hộp lót nhung sau khi sử dụng.\r\n•	Tránh tiếp xúc với mỹ phẩm, nước hoa và hóa chất.\r\n•	Lau sạch bằng khăn mềm sau mỗi lần đeo.\r\nKết luận\r\nChọn trang sức cưới phù hợp không chỉ là vấn đề thẩm mỹ mà còn thể hiện phong cách, cá tính và câu chuyện tình yêu của bạn. Dù theo đuổi sự sang trọng cổ điển hay vẻ đẹp tối giản hiện đại, điều quan trọng nhất là chọn món trang sức khiến bạn cảm thấy tự tin và hạnh phúc nhất trong ngày trọng đại.\r\n💍 Hãy để bộ trang sức cưới trở thành một phần ký ức ngọt ngào, lưu giữ mãi theo thời gian.\r\n\r\n', 3, 1),
(9, 'Bí quyết bảo quản trang sức vàng bạc luôn sáng bóng', 'Khám phá bí quyết bảo quản trang sức vàng bạc luôn sáng bóng, bền đẹp như mới. Từ cách cất giữ, vệ sinh định kỳ đến mẹo chống xỉn màu, giúp phụ kiện của bạn giữ trọn giá trị và vẻ lấp lánh theo thời gian.', 'product-1754669598263-24814978.png', 'KHAI TRƯƠNG HUY THANH 320A NGUYỄN TRÃI, HÀ NỘI - ƯU ĐÃI “ĐỈNH NÓC” LÊN ĐẾN 25%\r\nTạm biệt địa chỉ cũ, Huy Thanh Jewelry chào tháng 9 với diện mạo hoàn toàn mới tại địa chỉ 320A Nguyễn Trãi, Nam Từ Liêm, Hà Nội, mang đến một không gian mua sắm rộng rãi cùng hàng ngàn phần quà, ưu đãi hấp dẫn dành riêng cho dịp khai trương.\r\n\r\n\r\n\r\nƯu đãi lên đến 25% cho trang sức vàng \r\nĐến với cửa hàng 320A Nguyễn Trãi, Huy Thanh Jewelry tặng bạn cơn lốc ưu đãi khi mua sắm tại cửa hàng:\r\n\r\nTừ 4/9 - 30/9\r\n\r\nƯu đãi 25% cho sản phẩm thạch anh tóc \r\n\r\nTừ 4/9 - 8/9\r\n\r\nƯu đãi 5% cho toàn bộ sản phẩm\r\n\r\nƯu đãi 10% từ sản phẩm thứ hai trên cùng một hóa đơn\r\n\r\nƯu đãi giảm 20% toàn bộ charm có sẵn tại cửa hàng\r\nĐiều kiện áp dụng:\r\n\r\nCheck-in tại cửa hàng Huy Thanh Jewelry 320A Nguyễn Trãi và đăng trên Facebook ở chế độ công khai\r\n\r\nSản phẩm đầu tiên là sản phẩm có giá trị cao hơn\r\n\r\nÁp dụng cho sản phẩm có sẵn tại cửa hàng \r\n\r\nÁp dụng với đơn đặt mới sản phẩm hạn cuối ngày 30/9/2024\r\n\r\n1 đôi nhẫn cưới/bông tai được tính là 1 sản phẩm\r\n\r\nVỏ sản phẩm và các loại kim cương viên/đá moissanite viên rời được gắn vào được tính là 1 sản phẩm\r\n\r\nÁp dụng đồng thời với chương trình tặng dây lõi thép, tặng đá ngũ hành và chương trình quà tặng\r\n\r\nKhông áp dụng cho sản phẩm vàng 24K\r\n\r\nKhông áp dụng đồng thời với voucher, mã giảm giá khác\r\n\r\nDuy nhất tại cửa hàng Huy Thanh Jewelry 320A Nguyễn Trãi, Nam Từ Liêm, Hà Nội\r\n\r\nCơ hội tuyệt vời để sắm nhẫn cưới, trang sức vàng với giá cực kỳ ưu đãi mà bạn không muốn bỏ lỡ!\r\n\r\nHàng ngàn quà tặng khi mua hàng\r\n\r\n\r\nBên cạnh các ưu đãi khi mua hàng, khi mua sắm tại Huy Thanh Jewelry 320A Nguyễn Trãi, bạn còn nhận được những quà tặng hấp dẫn theo giá trị đơn hàng\r\n\r\nVới hóa đơn từ 3 triệu, bạn được tặng ngay 1 trong các phần quà sau: \r\n\r\nTúi tote\r\n\r\nMũ bảo hiểm\r\n\r\nMũ bucket\r\n\r\nHộp đựng trang sức nhỏ\r\n\r\nVới hóa đơn từ 20 triệu, bạn sẽ được tặng một hộp trang sức lớn Queen Box\r\n\r\nĐiều kiện áp dụng: \r\n\r\nCheck-in tại cửa hàng Huy Thanh Jewelry 320A Nguyễn Trãi và đăng trên Facebook ở chế độ công khai \r\n\r\nÁp dụng cùng các chương trình khuyến mại khác trong tháng khai trương\r\n\r\nKhông áp dụng khi mua sản phẩm vàng 24K\r\n\r\nThời gian áp dụng: 4/9 - 30/9\r\n\r\nDuy nhất tại cửa hàng Huy Thanh Jewelry 320A Nguyễn Trãi, Nam Từ Liêm, Hà Nội\r\n\r\nSố lượng quà tặng có hạn!\r\n\r\nRủ bạn bè, người thân ghé ngay cửa hàng Huy Thanh Jewelry 320A Nguyễn Trãi để shopping không lo về giá, đem quà về nhà!\r\n\r\n ', 2, 1),
(11, 'Xu hướng trang sức cao cấp nổi bật nhất năm 2025', 'Xu hướng trang sức cao cấp 2025 tập trung vào thiết kế độc bản, chất liệu quý hiếm và công nghệ chế tác hiện đại, mang đến sự kết hợp giữa vẻ đẹp sang trọng và tính cá nhân hóa cho người dùng.', 'product-1754667768745-410403743.jpg', 'Năm 2025 đánh dấu một giai đoạn bùng nổ mới của ngành trang sức cao cấp, khi sự kết hợp giữa công nghệ, sáng tạo và tính cá nhân hóa đang thay đổi hoàn toàn cách chúng ta nhìn nhận và lựa chọn những món phụ kiện quý giá. Không chỉ đơn thuần là vật phẩm làm đẹp, trang sức ngày nay còn trở thành một tuyên ngôn phong cách, một biểu tượng thể hiện giá trị cá nhân và xu hướng sống của mỗi người.\r\n1. Thiết kế độc bản – Dấu ấn cá nhân lên ngôi\r\nNếu như trước đây, trang sức thường được sản xuất theo bộ sưu tập với nhiều mẫu giống nhau thì năm 2025, thiết kế độc bản (One-of-a-kind Jewelry) trở thành xu hướng chủ đạo. Mỗi món trang sức được thiết kế riêng biệt cho từng khách hàng, từ kiểu dáng, kích thước cho tới chi tiết chạm khắc, đảm bảo không có hai sản phẩm giống nhau.\r\nĐiều này đáp ứng nhu cầu thể hiện cái tôi và phong cách riêng của người sở hữu, đồng thời nâng cao giá trị sưu tầm của sản phẩm.\r\n2. Chất liệu quý hiếm và bền vững\r\nNgành trang sức cao cấp 2025 chứng kiến sự lên ngôi của các chất liệu quý hiếm như kim cương màu tự nhiên (hồng, xanh, vàng), ngọc trai biển South Sea, bạch kim và vàng hồng 18K.\r\nTuy nhiên, xu hướng không chỉ dừng lại ở sự quý giá mà còn nhấn mạnh tính bền vững. Các thương hiệu lớn đầu tư vào việc khai thác đá quý và kim loại quý theo tiêu chuẩn đạo đức, đảm bảo không gây hại môi trường và cộng đồng khai thác. Điều này vừa đáp ứng yêu cầu của thị trường quốc tế vừa tạo niềm tin với người tiêu dùng.\r\n3. Công nghệ chế tác hiện đại\r\nCông nghệ đang thay đổi ngành trang sức theo hướng tinh xảo hơn, nhanh chóng hơn và sáng tạo hơn.\r\n•	In 3D: Giúp chế tác những chi tiết phức tạp với độ chính xác gần như tuyệt đối.\r\n•	Trí tuệ nhân tạo (AI): Hỗ trợ trong việc thiết kế, đề xuất ý tưởng phù hợp với sở thích và gương mặt khách hàng.\r\n•	Kỹ thuật cắt đá tiên tiến: Tạo ra độ sáng lấp lánh và hiệu ứng ánh sáng độc đáo mà phương pháp thủ công truyền thống khó đạt tới.\r\n4. Trang sức cá nhân hóa\r\nCá nhân hóa đang trở thành một xu hướng mạnh mẽ, đặc biệt với giới trẻ và tầng lớp khách hàng thành đạt. Các thương hiệu cho phép khắc tên, ký hiệu, ngày kỷ niệm hoặc thông điệp đặc biệt lên sản phẩm. Một số còn tích hợp yếu tố phong thủy hoặc biểu tượng văn hóa, biến món trang sức thành vật phẩm mang ý nghĩa tinh thần sâu sắc.\r\n5. Sự kết hợp giữa cổ điển và hiện đại\r\nNăm 2025, phong cách fusion – kết hợp cổ điển và hiện đại – chiếm ưu thế trên các sàn diễn thời trang và trong đời sống hàng ngày. Những mẫu hoa văn vintage, chi tiết chạm khắc thủ công được phối hợp khéo léo với đường nét tối giản, tạo ra cảm giác vừa sang trọng vừa hợp xu thế.\r\nĐiều này giúp trang sức dễ dàng kết hợp với nhiều loại trang phục, từ dạ hội đến phong cách công sở hay street style.\r\n6. Màu sắc độc đáo và xu hướng đa chất liệu\r\nKhông còn giới hạn ở vàng, bạc hay kim cương trắng truyền thống, xu hướng mới ưa chuộng sự pha trộn chất liệu và màu sắc:\r\n•	Kim cương màu kết hợp với đá sapphire hoặc emerald.\r\n•	Vàng hồng kết hợp bạch kim để tạo hiệu ứng tương phản tinh tế.\r\n•	Đá quý thiên nhiên phối hợp với gốm sứ hoặc titan, tạo nên nét chấm phá lạ mắt.\r\n7. Trang sức thông minh\r\nMột xu hướng thú vị trong năm 2025 là trang sức tích hợp công nghệ thông minh. Một số mẫu nhẫn, vòng cổ, vòng tay có thể kết nối với điện thoại để theo dõi sức khỏe, lưu trữ thông tin hoặc thậm chí phát tín hiệu SOS trong tình huống khẩn cấp.\r\nĐiều này chứng tỏ rằng trang sức không chỉ là món đồ làm đẹp mà còn có thể đóng vai trò như một thiết bị hỗ trợ cuộc sống.\r\n8. Xu hướng bền vững và tái chế\r\nNgoài việc sử dụng nguồn nguyên liệu có trách nhiệm, một số thương hiệu còn giới thiệu trang sức tái chế từ vàng, bạc hoặc đá quý của những sản phẩm cũ. Đây không chỉ là cách tiết kiệm tài nguyên mà còn mang ý nghĩa lưu giữ kỷ niệm, khi khách hàng có thể biến món trang sức của gia đình thành một thiết kế mới hợp thời.\r\n9. Dự đoán thị trường và tác động đến ngành\r\nVới nhu cầu ngày càng cao về chất lượng, tính độc bản và giá trị tinh thần, thị trường trang sức cao cấp năm 2025 dự kiến tăng trưởng mạnh, đặc biệt ở các thành phố lớn và thị trường châu Á – Thái Bình Dương.\r\nCác thương hiệu sẽ phải cạnh tranh không chỉ về thiết kế mà còn về câu chuyện thương hiệu, trải nghiệm khách hàng và dịch vụ hậu mãi.\r\n=> Xu hướng trang sức cao cấp 2025 là sự hòa quyện giữa nghệ thuật – công nghệ – giá trị cá nhân. Từ những thiết kế độc bản, chất liệu quý hiếm, công nghệ chế tác tiên tiến cho đến các yếu tố bền vững và thông minh, tất cả đang định hình một diện mạo mới cho ngành công nghiệp đầy tính sáng tạo này.\r\nVới người tiêu dùng, đây là thời điểm tuyệt vời để sở hữu những món trang sức không chỉ đẹp, mà còn mang đậm dấu ấn cá nhân và giá trị lâu bền.\r\n', 1, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `yeuthich`
--

CREATE TABLE `yeuthich` (
  `MaKhachHang` int(11) NOT NULL,
  `MaSanPham` int(11) NOT NULL,
  `NgayThem` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `yeuthich`
--

INSERT INTO `yeuthich` (`MaKhachHang`, `MaSanPham`, `NgayThem`) VALUES
(37, 63, '2025-08-16 09:34:27'),
(37, 68, '2025-08-16 09:34:28'),
(37, 69, '2025-08-16 09:34:29'),
(37, 70, '2025-08-16 09:34:32'),
(37, 71, '2025-08-16 09:34:33'),
(37, 72, '2025-08-16 09:34:34'),
(38, 63, '2025-08-16 09:36:00'),
(38, 68, '2025-08-16 09:36:01'),
(38, 69, '2025-08-16 09:36:02'),
(38, 70, '2025-08-16 09:36:03'),
(38, 71, '2025-08-16 09:36:04'),
(38, 72, '2025-08-16 09:36:05'),
(39, 63, '2025-08-16 09:37:39'),
(39, 68, '2025-08-16 09:37:40'),
(39, 69, '2025-08-16 09:37:41'),
(39, 70, '2025-08-16 09:37:43'),
(39, 71, '2025-08-16 09:37:44'),
(39, 72, '2025-08-16 09:37:45'),
(46, 68, '2025-08-25 06:51:15'),
(52, 68, '2026-03-03 13:18:22'),
(53, 71, '2026-03-21 18:48:00');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `chitietdonhang`
--
ALTER TABLE `chitietdonhang`
  ADD PRIMARY KEY (`MaChiTiet`),
  ADD KEY `MaDonHang` (`MaDonHang`),
  ADD KEY `MaSanPham` (`MaSanPham`);

--
-- Chỉ mục cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  ADD PRIMARY KEY (`MaDanhGia`),
  ADD KEY `MaKhachHang` (`MaKhachHang`),
  ADD KEY `MaSanPham` (`MaSanPham`);

--
-- Chỉ mục cho bảng `danhmucsanpham`
--
ALTER TABLE `danhmucsanpham`
  ADD PRIMARY KEY (`MaDanMuc`);

--
-- Chỉ mục cho bảng `danhmuctintuc`
--
ALTER TABLE `danhmuctintuc`
  ADD PRIMARY KEY (`MaDanMucTT`);

--
-- Chỉ mục cho bảng `donhang`
--
ALTER TABLE `donhang`
  ADD PRIMARY KEY (`MaDonHang`),
  ADD KEY `MaKhachHang` (`MaKhachHang`),
  ADD KEY `MaKhuyenMai` (`MaKhuyenMai`);

--
-- Chỉ mục cho bảng `giohang`
--
ALTER TABLE `giohang`
  ADD PRIMARY KEY (`MaGioHang`),
  ADD KEY `MaKhachHang` (`MaKhachHang`),
  ADD KEY `MaSanPham` (`MaSanPham`);

--
-- Chỉ mục cho bảng `khachhang`
--
ALTER TABLE `khachhang`
  ADD PRIMARY KEY (`MaKhachHang`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- Chỉ mục cho bảng `khuyenmai`
--
ALTER TABLE `khuyenmai`
  ADD PRIMARY KEY (`MaKhuyenMai`);

--
-- Chỉ mục cho bảng `sanpham`
--
ALTER TABLE `sanpham`
  ADD PRIMARY KEY (`MaSanPham`),
  ADD KEY `MaDanMuc` (`MaDanMuc`);

--
-- Chỉ mục cho bảng `tintuc`
--
ALTER TABLE `tintuc`
  ADD PRIMARY KEY (`MaTinTuc`),
  ADD KEY `MaDanMucTT` (`MaDanMucTT`);

--
-- Chỉ mục cho bảng `yeuthich`
--
ALTER TABLE `yeuthich`
  ADD PRIMARY KEY (`MaKhachHang`,`MaSanPham`),
  ADD KEY `MaSanPham` (`MaSanPham`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `chitietdonhang`
--
ALTER TABLE `chitietdonhang`
  MODIFY `MaChiTiet` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=176;

--
-- AUTO_INCREMENT cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  MODIFY `MaDanhGia` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT cho bảng `danhmucsanpham`
--
ALTER TABLE `danhmucsanpham`
  MODIFY `MaDanMuc` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT cho bảng `danhmuctintuc`
--
ALTER TABLE `danhmuctintuc`
  MODIFY `MaDanMucTT` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT cho bảng `donhang`
--
ALTER TABLE `donhang`
  MODIFY `MaDonHang` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=154;

--
-- AUTO_INCREMENT cho bảng `giohang`
--
ALTER TABLE `giohang`
  MODIFY `MaGioHang` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=189;

--
-- AUTO_INCREMENT cho bảng `khachhang`
--
ALTER TABLE `khachhang`
  MODIFY `MaKhachHang` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=54;

--
-- AUTO_INCREMENT cho bảng `khuyenmai`
--
ALTER TABLE `khuyenmai`
  MODIFY `MaKhuyenMai` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT cho bảng `sanpham`
--
ALTER TABLE `sanpham`
  MODIFY `MaSanPham` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=94;

--
-- AUTO_INCREMENT cho bảng `tintuc`
--
ALTER TABLE `tintuc`
  MODIFY `MaTinTuc` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `chitietdonhang`
--
ALTER TABLE `chitietdonhang`
  ADD CONSTRAINT `chitietdonhang_ibfk_1` FOREIGN KEY (`MaDonHang`) REFERENCES `donhang` (`MaDonHang`),
  ADD CONSTRAINT `chitietdonhang_ibfk_2` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`);

--
-- Các ràng buộc cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  ADD CONSTRAINT `danhgia_ibfk_1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaKhachHang`),
  ADD CONSTRAINT `danhgia_ibfk_2` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`);

--
-- Các ràng buộc cho bảng `donhang`
--
ALTER TABLE `donhang`
  ADD CONSTRAINT `donhang_ibfk_1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaKhachHang`),
  ADD CONSTRAINT `donhang_ibfk_2` FOREIGN KEY (`MaKhuyenMai`) REFERENCES `khuyenmai` (`MaKhuyenMai`);

--
-- Các ràng buộc cho bảng `giohang`
--
ALTER TABLE `giohang`
  ADD CONSTRAINT `giohang_ibfk_1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaKhachHang`) ON DELETE CASCADE,
  ADD CONSTRAINT `giohang_ibfk_2` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `sanpham`
--
ALTER TABLE `sanpham`
  ADD CONSTRAINT `sanpham_ibfk_1` FOREIGN KEY (`MaDanMuc`) REFERENCES `danhmucsanpham` (`MaDanMuc`);

--
-- Các ràng buộc cho bảng `tintuc`
--
ALTER TABLE `tintuc`
  ADD CONSTRAINT `tintuc_ibfk_1` FOREIGN KEY (`MaDanMucTT`) REFERENCES `danhmuctintuc` (`MaDanMucTT`);

--
-- Các ràng buộc cho bảng `yeuthich`
--
ALTER TABLE `yeuthich`
  ADD CONSTRAINT `yeuthich_ibfk_1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaKhachHang`) ON DELETE CASCADE,
  ADD CONSTRAINT `yeuthich_ibfk_2` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
