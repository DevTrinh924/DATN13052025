import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getProducts } from '../../services/api/ProductsApi';
import { formatPrice } from '../../utils/formatPrice';
import { addToCart, getCartCount } from '../../services/api/CartApi';
import { addToWishlist, deleteFavorite, getFavorites } from '../../services/api/YeuthichApi';
import Swal from 'sweetalert2';
import '../../assets/styles/user/sanpham_chitiet.css';
import type { Product } from '../../types/models';

// Giao diện Review định nghĩa cấu trúc của một đánh giá sản phẩm
interface Review {
  MaDanhGia: number;
  SoSao: number;
  BinhLuan: string;
  NgayDanhGia: string;
  HoTen: string;
  avatar: string;
  TrangThai: string;
}

const Sanphanct = () => {
  // Lấy ID sản phẩm từ URL sử dụng hook useParams
  const { id } = useParams<{ id: string }>();

  // Khai báo các state để quản lý dữ liệu
  const [product, setProduct] = useState<Product | null>(null); // Lưu thông tin sản phẩm
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]); // Lưu danh sách sản phẩm liên quan
  const [quantity, setQuantity] = useState(1); // Số lượng sản phẩm muốn mua
  const [selectedSize, setSelectedSize] = useState<string>(''); // Kích thước sản phẩm được chọn
  const [isFavorite, setIsFavorite] = useState(false); // Trạng thái yêu thích của sản phẩm
  const [sizes, setSizes] = useState<string[]>([]); // Danh sách kích thước có sẵn
  const [loading, setLoading] = useState(true); // Trạng thái đang tải dữ liệu
  const [error, setError] = useState<string | null>(null); // Lưu thông báo lỗi nếu có
  const [activeTab, setActiveTab] = useState('description'); // Tab hiện tại (mô tả, thông số, đánh giá)
  const [reviews, setReviews] = useState<Review[]>([]); // Danh sách đánh giá sản phẩm
  const [averageRating, setAverageRating] = useState(0); // Điểm đánh giá trung bình
  const [ratingDistribution, setRatingDistribution] = useState([0, 0, 0, 0, 0]); // Phân phối đánh giá theo số sao
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' }); // Đánh giá mới từ người dùng

  // Hàm lấy thông tin sản phẩm và các dữ liệu liên quan
  const fetchProduct = async () => {
    try {
      setLoading(true); // Bắt đầu tải dữ liệu, hiển thị trạng thái loading

      // Gọi API để lấy thông tin sản phẩm theo ID
      const productData = await getProductById(Number(id));
      setProduct(productData); // Lưu dữ liệu sản phẩm vào state

      // Xử lý danh sách kích thước
      if (productData.Size) {
        const sizeArray = productData.Size.split(',').map(s => s.trim()); // Tách chuỗi kích thước thành mảng
        setSizes(sizeArray); // Lưu danh sách kích thước
        if (sizeArray.length > 0) {
          setSelectedSize(sizeArray[0]); // Chọn kích thước đầu tiên làm mặc định
        }
      }

      // Lấy danh sách tất cả sản phẩm để tìm sản phẩm liên quan
      const allProducts = await getProducts();
      const related = allProducts
        .filter(p => p.MaDanMuc === productData.MaDanMuc && p.MaSanPham !== productData.MaSanPham) // Lọc sản phẩm cùng danh mục, trừ sản phẩm hiện tại
        .slice(0, 3); // Lấy tối đa 3 sản phẩm liên quan
      setRelatedProducts(related); // Lưu danh sách sản phẩm liên quan

      // Kiểm tra sản phẩm có trong danh sách yêu thích hay không
      const token = localStorage.getItem('token'); // Lấy token từ localStorage
      if (token) {
        const favorites = await getFavorites(token); // Gọi API lấy danh sách yêu thích
        const isFav = favorites.some((f: any) => f.MaSanPham === productData.MaSanPham); // Kiểm tra sản phẩm có trong danh sách yêu thích
        setIsFavorite(isFav); // Cập nhật trạng thái yêu thích
      }

      // Lấy danh sách đánh giá của sản phẩm
      const reviewsResponse = await axios.get(`http://localhost:3000/api/comment`);
      const productReviews = reviewsResponse.data.filter((r: any) => r.MaSanPham === productData.MaSanPham && r.TrangThai === 'da_duyet'); // Lọc đánh giá đã được duyệt
      setReviews(productReviews); // Lưu danh sách đánh giá

      // Tính điểm đánh giá trung bình
      if (productReviews.length > 0) {
        const avg = productReviews.reduce((sum: number, review: any) => sum + review.SoSao, 0) / productReviews.length; // Tính trung bình số sao
        setAverageRating(avg); // Lưu điểm trung bình

        // Tính phân phối đánh giá theo số sao (1-5 sao)
        const distribution = [0, 0, 0, 0, 0];
        productReviews.forEach((review: any) => {
          distribution[5 - review.SoSao]++; // Tăng số lượng đánh giá cho số sao tương ứng
        });
        setRatingDistribution(distribution); // Lưu phân phối đánh giá
      }

      setLoading(false); // Kết thúc trạng thái tải
    } catch (err) {
      setError('Lỗi khi tải thông tin sản phẩm'); // Lưu lỗi nếu có
      setLoading(false); // Kết thúc trạng thái tải
    }
  };

  // Gọi hàm fetchProduct khi component được mount hoặc khi ID thay đổi
  useEffect(() => {
    fetchProduct();
  }, [id]);

  // Hàm xử lý tăng/giảm số lượng sản phẩm
  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1); // Tăng số lượng lên 1
    } else {
      if (quantity > 1) setQuantity(prev => prev - 1); // Giảm số lượng, đảm bảo không nhỏ hơn 1
    }
  };

  // Hàm xử lý thêm sản phẩm vào giỏ hàng
  const handleAddToCart = async () => {
    if (!product) return; // Nếu không có sản phẩm, thoát hàm

    const token = localStorage.getItem('token'); // Lấy token từ localStorage
    if (!token) {
      // Nếu chưa đăng nhập, hiển thị thông báo yêu cầu đăng nhập
      Swal.fire({
        title: 'Thông báo',
        text: 'Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng',
        icon: 'warning',
        confirmButtonText: 'Đóng'
      });
      return;
    }

    try {
      // Tạo đối tượng giỏ hàng
      const cartItem = {
        MaSanPham: product.MaSanPham,
        TenSanPham: product.TenSanPham,
        Gia: product.Gia,
        SoLuong: quantity,
        Size: selectedSize,
        Hinh: product.Hinh
      };

      // Gọi API để thêm sản phẩm vào giỏ hàng
      const response = await addToCart(cartItem);

      if (response.success) {
        const count = await getCartCount(); // Cập nhật số lượng sản phẩm trong giỏ
        Swal.fire({
          title: 'Thành công',
          text: 'Đã thêm sản phẩm vào giỏ hàng',
          icon: 'success',
          confirmButtonText: 'Đóng'
        });
      } else {
        throw new Error(response.message || 'Lỗi khi thêm vào giỏ hàng'); // Ném lỗi nếu thất bại
      }
    } catch (error: any) {
      // Hiển thị thông báo lỗi
      Swal.fire({
        title: 'Lỗi',
        text: error.message || 'Lỗi khi thêm vào giỏ hàng',
        icon: 'error',
        confirmButtonText: 'Đóng'
      });
      console.error("Lỗi khi thêm vào giỏ hàng:", error);
    }
  };

// Hàm xử lý mua ngay
const handleBuyNow = async () => {
  if (!product) return; // Nếu không có sản phẩm, thoát hàm

  const token = localStorage.getItem("token"); // Lấy token từ localStorage
  const user = JSON.parse(localStorage.getItem("user") || '{}'); // Lấy thông tin người dùng

  if (!token || !user.MaKhachHang) {
    // Nếu chưa đăng nhập, hiển thị thông báo yêu cầu đăng nhập
    Swal.fire({
      title: "Thông báo",
      text: "Vui lòng đăng nhập để mua hàng",
      icon: "warning",
      confirmButtonText: "Đăng nhập",
      showCancelButton: true,
      cancelButtonText: "Đóng"
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = "/login"; // Chuyển hướng đến trang đăng nhập
      }
    });
    return;
  }

  try {
    // Kiểm tra số lượng tồn kho
    if (product.SoLuong && product.SoLuong < quantity) {
      throw new Error(`Sản phẩm ${product.TenSanPham} chỉ còn ${product.SoLuong} sản phẩm`);
    }

    // Xử lý đường dẫn hình ảnh - QUAN TRỌNG: Sửa lỗi không hiện ảnh
    const productImage = product.Hinh 
      ? (product.Hinh.startsWith('/Uploads/') || product.Hinh.startsWith('/uploads/') || product.Hinh.startsWith('http'))
        ? product.Hinh 
        : `/uploads/${product.Hinh}`
      : '/default-product.jpg'; // Cung cấp ảnh mặc định nếu không có

    // Tạo đối tượng sản phẩm mua ngay
    const buyNowItem = {
      MaSanPham: product.MaSanPham,
      TenSanPham: product.TenSanPham,
      Gia: product.Gia,
      SoLuong: quantity,
      Size: selectedSize,
      Hinh: productImage, // Sử dụng đường dẫn đã được xử lý
      MaGioHang: 0 // Gán MaGioHang mặc định cho buyNow
    };

    // Lấy thông tin user đầy đủ từ API để đảm bảo có Email - QUAN TRỌNG: Sửa lỗi không có email
    let customerInfoForOrder = {
      MaKhachHang: user.MaKhachHang,
      HoTen: user.HoTen || "",
      Email: user.Email || "", // Ưu tiên lấy từ localStorage trước
      SoDienThoai: user.SoDienThoai || "",
      DiaChi: user.DiaChi || ""
    };

    // Nếu thiếu email, cố gắng gọi API để lấy
    if (!customerInfoForOrder.Email) {
      try {
        // Giả sử có hàm getCurrentUser, nếu không cần import
        const userDetailResponse = await axios.get('http://localhost:3000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (userDetailResponse.data && userDetailResponse.data.user) {
          customerInfoForOrder.Email = userDetailResponse.data.user.Email; // Cập nhật email
          // Có thể cập nhật các thông tin khác nếu cần
        }
      } catch (apiError) {
        console.warn("Không thể lấy thông tin chi tiết user:", apiError);
        // Vẫn tiếp tục với thông tin đã có, nhưng cảnh báo thiếu email
        Swal.fire({
          title: 'Lưu ý',
          text: 'Không thể tải địa chỉ email. Vui lòng kiểm tra lại trong trang hồ sơ.',
          icon: 'info',
          confirmButtonText: 'Đóng'
        });
      }
    }

    // Lưu thông tin vào localStorage - ĐẢM BẢO customerInfo có Email và Hinh đúng
    localStorage.setItem("buyNowItem", JSON.stringify({
      type: "buy_now",
      product: buyNowItem,
      customerInfo: customerInfoForOrder // Sử dụng object đã được làm đầy đủ
    }));

    // Xóa thông tin giỏ hàng để tránh xung đột
    localStorage.removeItem("checkoutItems");

    // Chuyển hướng sang trang thanh toán
    window.location.href = "/thanhtoan";
  } catch (error: any) {
    // Hiển thị thông báo lỗi
    Swal.fire({
      title: "Lỗi",
      text: error.message || "Đã xảy ra lỗi khi thực hiện mua ngay",
      icon: "error",
      confirmButtonText: "Đóng"
    });
    console.error('Lỗi khi mua ngay:', error);
  }
};

  // Hàm xử lý thêm/xóa sản phẩm khỏi danh sách yêu thích
  const handleToggleFavorite = async () => {
    if (!product) return; // Nếu không có sản phẩm, thoát hàm

    const token = localStorage.getItem('token'); // Lấy token từ localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}'); // Lấy thông tin người dùng

    if (!token || !user.MaKhachHang) {
      // Nếu chưa đăng nhập, hiển thị thông báo yêu cầu đăng nhập
      Swal.fire({
        title: 'Thông báo',
        text: 'Vui lòng đăng nhập để sử dụng tính năng này',
        icon: 'warning',
        confirmButtonText: 'Đăng nhập',
        cancelButtonText: 'Đóng',
        showCancelButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = '/login'; // Chuyển hướng đến trang đăng nhập
        }
      });
      return;
    }

    try {
      if (isFavorite) {
        // Nếu sản phẩm đã trong danh sách yêu thích, xóa nó
        await deleteFavorite(product.MaSanPham!, token);
        setIsFavorite(false); // Cập nhật trạng thái
        Swal.fire({
          title: 'Thành công',
          text: 'Đã xóa khỏi danh sách yêu thích',
          icon: 'success',
          confirmButtonText: 'Đóng'
        });
      } else {
        // Nếu sản phẩm chưa trong danh sách yêu thích, thêm vào
        await addToWishlist(user.MaKhachHang, product.MaSanPham!, token);
        setIsFavorite(true); // Cập nhật trạng thái
        Swal.fire({
          title: 'Thành công',
          text: 'Đã thêm vào danh sách yêu thích',
          icon: 'success',
          confirmButtonText: 'Đóng'
        });
      }
    } catch (error: any) {
      // Hiển thị thông báo lỗi
      Swal.fire({
        title: 'Lỗi',
        text: error.message || 'Lỗi khi cập nhật yêu thích',
        icon: 'error',
        confirmButtonText: 'Đóng'
      });
    }
  };

  // Hàm xử lý gửi đánh giá sản phẩm
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn chặn hành vi mặc định của form

    const token = localStorage.getItem('token'); // Lấy token từ localStorage
    if (!token) {
      // Nếu chưa đăng nhập, hiển thị thông báo yêu cầu đăng nhập
      Swal.fire({
        title: 'Thông báo',
        text: 'Vui lòng đăng nhập để đánh giá sản phẩm',
        icon: 'warning',
        confirmButtonText: 'Đóng'
      });
      return;
    }

    if (!product?.MaSanPham) {
      // Nếu không có sản phẩm, hiển thị thông báo lỗi
      Swal.fire({
        title: 'Lỗi',
        text: 'Không tìm thấy sản phẩm',
        icon: 'error',
        confirmButtonText: 'Đóng'
      });
      return;
    }

    try {
      // Gửi đánh giá đến API
      const response = await axios.post(
        'http://localhost:3000/api/comment',
        {
          SoSao: newReview.rating,
          BinhLuan: newReview.comment,
          MaSanPham: product.MaSanPham
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        // Nếu gửi đánh giá thành công, hiển thị thông báo
        Swal.fire({
          title: 'Thành công',
          text: response.data.message || 'Đánh giá của bạn đã được gửi và chờ duyệt',
          icon: 'success',
          confirmButtonText: 'Đóng'
        });

        // Reset form đánh giá
        setNewReview({ rating: 5, comment: '' });

        // Làm mới danh sách đánh giá
        fetchReviews(product.MaSanPham);
      } else {
        throw new Error(response.data.message || 'Lỗi khi gửi đánh giá');
      }
    } catch (error: any) {
      // Hiển thị thông báo lỗi
      console.error('Error submitting review:', error);
      Swal.fire({
        title: 'Lỗi',
        text: error.response?.data?.error || error.message || 'Lỗi khi gửi đánh giá',
        icon: 'error',
        confirmButtonText: 'Đóng'
      });
    }
  };

  // Hàm lấy danh sách đánh giá của sản phẩm
  const fetchReviews = async (productId: number) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/comment`);
      const productReviews = response.data.filter(
        (r: any) => r.MaSanPham === productId && r.TrangThai === 'da_duyet' // Lọc đánh giá đã được duyệt
      );

      setReviews(productReviews); // Lưu danh sách đánh giá

      // Tính điểm đánh giá trung bình
      if (productReviews.length > 0) {
        const avg = productReviews.reduce(
          (sum: number, review: any) => sum + review.SoSao,
          0
        ) / productReviews.length;
        setAverageRating(avg); // Lưu điểm trung bình

        // Tính phân phối đánh giá theo số sao
        const distribution = [0, 0, 0, 0, 0];
        productReviews.forEach((review: any) => {
          distribution[review.SoSao - 1]++;
        });
        setRatingDistribution(distribution); // Lưu phân phối đánh giá
      } else {
        setAverageRating(0); // Nếu không có đánh giá, đặt trung bình là 0
        setRatingDistribution([0, 0, 0, 0, 0]); // Đặt phân phối là 0
      }
    } catch (error) {
      // Hiển thị thông báo lỗi
      console.error('Error fetching reviews:', error);
      Swal.fire({
        title: 'Lỗi',
        text: 'Không thể tải đánh giá',
        icon: 'error',
        confirmButtonText: 'Đóng'
      });
    }
  };

  // Gọi hàm fetchReviews khi sản phẩm thay đổi
  useEffect(() => {
    if (product) {
      fetchReviews(product.MaSanPham!);
    }
  }, [product]);

  // Xử lý giao diện khi đang tải, lỗi, hoặc không tìm thấy sản phẩm
  if (loading) {
    return <div className="loading">Đang tải sản phẩm...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!product) {
    return <div className="error">Không tìm thấy sản phẩm</div>;
  }

  // Giao diện chính của trang chi tiết sản phẩm
  return (
    <>
      <section className="product-detail">
        <div className="container">
          {/* Breadcrumb điều hướng */}
          <div className="breadcrumb">
            <Link to="/trangchu">Trang chủ</Link>
            <span>/</span>
            <Link to="/sanpham">Sản phẩm</Link>
            <span>/</span>
            <span className="active">Chi tiết sản phẩm</span>
          </div>

          {/* Phần hiển thị hình ảnh và thông tin sản phẩm */}
          <div className="product-containerct">
            <div className="product-gallery">
              <div className="main-image">
                <img
                  src={product.Hinh ? `http://localhost:3000${product.Hinh}` : '/default-product.jpg'} // Hiển thị hình ảnh sản phẩm, nếu không có thì dùng ảnh mặc định
                  alt={product.TenSanPham}
                  className="product-detail-img"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/default-product.jpg'; // Xử lý lỗi tải ảnh
                  }}
                />
              </div>
            </div>

            <div className="product-ct">
              <h1 className="product-titlect">{product.TenSanPham}</h1> {/* Tên sản phẩm */}
              <div className="product-pricect">{formatPrice(product.Gia)}</div> {/* Giá sản phẩm, định dạng tiền tệ */}

              {/* Hiển thị đánh giá trung bình */}
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      fill={i < Math.floor(averageRating) ? '#D4AF37' : (i < averageRating ? '#D4AF37' : '#ddd')} // Hiển thị sao dựa trên điểm trung bình
                      className="bi bi-star-fill"
                      viewBox="0 0 16 16"
                    >
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                    </svg>
                  ))}
                </div>
                <div className="reviews-count">({reviews.length} đánh giá)</div> {/* Số lượng đánh giá */}
              </div>

              <p className="product-description">
                {product.MoTaNgan || 'Sản phẩm chất lượng cao từ thương hiệu uy tín'} {/* Mô tả ngắn gọn */}
              </p>

              {/* Thông tin chi tiết sản phẩm */}
              <div className="product-metact">
                <div className="meta-itemct">
                  <span className="meta-label">Danh mục:</span>
                  <span className="meta-value">{product.TenDanMuc || 'Trang sức'}</span>
                </div>
                <div className="meta-itemct">
                  <span className="meta-label">Chất liệu:</span>
                  <span className="meta-value">{product.ChatLieu}</span>
                </div>
                <div className="meta-itemct">
                  <span className="meta-label">Số lượng:</span>
                  <span className="meta-value">
                    {(product.SoLuong ?? 0) > 0 ? 'Còn hàng' : 'Hết hàng'} {/* Kiểm tra tồn kho */}
                  </span>
                </div>
              </div>

              {/* Bộ chọn số lượng */}
              <div className="meta-itemct">
                <span className="meta-label">Số lượng:</span>
                <div className="quantity-selector">
                  <button
                    className="quantity-btn minus"
                    onClick={() => handleQuantityChange('decrease')} // Giảm số lượng
                  >
                    -
                  </button>
                  <input
                    title='g'
                    type="text"
                    className="quantity-input"
                    value={quantity} // Hiển thị số lượng
                    readOnly
                  />
                  <button
                    className="quantity-btn plus"
                    onClick={() => handleQuantityChange('increase')} // Tăng số lượng
                  >
                    +
                  </button>
                </div>
                {/* Nút yêu thích */}
                <button
                  style={{ marginLeft: 10 }}
                  className={`btn-wishlist ${isFavorite ? 'active' : ''}`}
                  onClick={handleToggleFavorite} // Xử lý thêm/xóa yêu thích
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={20}
                    height={20}
                    fill={isFavorite ? 'red' : 'currentColor'} // Đổi màu khi yêu thích
                    className="bi bi-heart"
                    viewBox="0 0 16 16"
                    aria-label={isFavorite ? "Xóa khỏi danh sách yêu thích" : "Thêm vào danh sách yêu thích"}
                  >
                    <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                  </svg>
                </button>
              </div>

              {/* Bộ chọn kích thước */}
              {sizes.length > 0 && (
                <div className="size-selector">
                  <div className="size-title">Chọn kích thước:</div>
                  <div className="size-options">
                    {sizes.map((size, index) => (
                      <button
                        key={index}
                        className={`size-option ${selectedSize === size ? 'active' : ''}`} // Kích thước được chọn
                        onClick={() => setSelectedSize(size)} // Cập nhật kích thước được chọn
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Nút hành động */}
              <div className="product-actions">
                <button
                  className="btn-add-to-cart"
                  onClick={handleAddToCart} // Thêm vào giỏ hàng
                >
                  Thêm vào giỏ hàng
                </button>
                <button
                  className="btn-add-to-cart"
                  onClick={handleBuyNow} // Mua ngay
                >
                  <strong>Mua ngay</strong>
                  <br />
                  <span style={{ fontSize: "75%" }}>
                    (Giao hàng miễn phí tận nơi)
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Tab thông tin sản phẩm */}
          <div className="product-tabs">
            <div className="tabs-header">
              <button
                className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')} // Chuyển tab mô tả
              >
                Mô tả chi tiết
              </button>
              <button
                className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('specifications')} // Chuyển tab thông số
              >
                Thông số kỹ thuật
              </button>
              <button
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')} // Chuyển tab đánh giá
              >
                Đánh giá ({reviews.length})
              </button>
            </div>

            {/* Nội dung tab mô tả */}
            <div className={`tab-content ${activeTab === 'description' ? 'active' : ''}`} id="description">
              <div className="tab-description">
                <p>{product.NoiDungChiTiet || 'Chi tiết sản phẩm đang được cập nhật...'}</p>
              </div>
            </div>

            {/* Nội dung tab thông số kỹ thuật */}
            <div className={`tab-content ${activeTab === 'specifications' ? 'active' : ''}`} id="specifications">
              <div className="tab-description">
                <div className="meta-itemct">
                  <span className="meta-label">Chất liệu chính:</span>
                  <span className="meta-value">{product.ChatLieu}</span>
                </div>
                <div className="meta-itemct">
                  <span className="meta-label">Kích thước:</span>
                  <span className="meta-value">{product.Size || 'Đang cập nhật'}</span>
                </div>
                <div className="meta-itemct">
                  <span className="meta-label">Phân loại:</span>
                  <span className="meta-value">{product.PhanLoai || 'Unisex'}</span>
                </div>
                <div className="meta-itemct">
                  <span className="meta-label">Bảo hành:</span>
                  <span className="meta-value">Trọn đời</span>
                </div>
              </div>
            </div>

            {/* Nội dung tab đánh giá */}
            <div className={`tab-content ${activeTab === 'reviews' ? 'active' : ''}`} id="reviews">
              <div className="reviews-overview">
                <div className="overall-rating">
                  <div className="rating-score">{averageRating.toFixed(1)}</div> {/* Điểm trung bình */}
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        fill={i < Math.floor(averageRating) ? '#D4AF37' : (i < averageRating ? '#D4AF37' : '#ddd')} // Hiển thị sao
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    ))}
                  </div>
                  <div className="rating-count">{reviews.length} đánh giá</div> {/* Số lượng đánh giá */}
                </div>

                {/* Thanh phân phối đánh giá */}
                <div className="rating-bars">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div className="rating-bar" key={star}>
                      <div className="star-label">{star} sao</div>
                      <div className="bar-container">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${reviews.length > 0 ?
                              (ratingDistribution[5 - star] / reviews.length * 100) : 0}%` // Tính tỷ lệ phần trăm
                          }}
                        />
                      </div>
                      <div className="bar-value">
                        {reviews.length > 0 ?
                          `${Math.round(ratingDistribution[5 - star] / reviews.length * 100)}%` : '0%'} {/* Tỷ lệ phần trăm */}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Danh sách đánh giá */}
              <div className="reviews-list">
                {reviews.length > 0 ? (
                  reviews.map((review) => (
                    <div className="review-item" key={review.MaDanhGia}>
                      <div className="review-header">
                        <div className="review-author">
                          <img
                            src={review.avatar ? `http://localhost:3000/uploads/${review.avatar}` : '/default-avatar.jpg'} // Hình đại diện người đánh giá
                            alt={review.HoTen}
                            className="review-avatar-t"
                          />
                          <span>{review.HoTen}</span> {/* Tên người đánh giá */}
                        </div>
                        <div className="review-date">
                          {new Date(review.NgayDanhGia).toLocaleDateString('vi-VN')} {/* Ngày đánh giá */}
                        </div>
                      </div>
                      <div className="review-stars">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={16}
                            fill={i < review.SoSao ? '#D4AF37' : '#ddd'} // Hiển thị sao đánh giá
                            className="bi bi-star-fill"
                            viewBox="0 0 16 16"
                          >
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                          </svg>
                        ))}
                      </div>
                      <div className="review-text">
                        {review.BinhLuan} {/* Nội dung đánh giá */}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-reviews">Chưa có đánh giá nào cho sản phẩm này</div> 
                  // /* Thông báo nếu không có đánh giá */
                )}
              </div>

              {/* Form thêm đánh giá */}
              <div className="add-review">
                <h3>Thêm đánh giá của bạn</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div className="rating-input">
                    <label>Đánh giá của bạn:</label>
                    <div className="star-rating">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <div key={rating}>
                          <input
                            type="radio"
                            id={`star${rating}`}
                            name="rating"
                            value={rating}
                            checked={newReview.rating === rating} // Chọn số sao
                            onChange={() => setNewReview({ ...newReview, rating })} // Cập nhật số sao
                            className="visually-hidden"
                          />
                          <label
                            htmlFor={`star${rating}`}
                            title={`${rating} sao`}
                            aria-label={`${rating} sao`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={20}
                              height={20}
                              fill={rating <= newReview.rating ? '#D4AF37' : '#ddd'} // Hiển thị sao
                              className="bi bi-star-fill"
                              viewBox="0 0 16 16"
                            >
                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="review-text">Nội dung đánh giá:</label>
                    <textarea
                      id="review-text"
                      className="form-control"
                      placeholder="Hãy chia sẻ cảm nhận của bạn về sản phẩm"
                      value={newReview.comment} // Nội dung đánh giá
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })} // Cập nhật nội dung
                      required
                      minLength={10}
                      maxLength={500}
                      rows={4}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={!newReview.comment || newReview.comment.length < 10} // Vô hiệu hóa nếu nội dung không hợp lệ
                  >
                    Gửi đánh giá
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Phần sản phẩm liên quan */}
      <section className="related-products">
        <div className="container">
          <div className="section-title">
            <h2>Sản phẩm liên quan</h2>
            <p>Khám phá thêm các sản phẩm tương tự</p>
          </div>

          <div className="products-grid">
            {relatedProducts.map((product) => (
              <div className="product-card" key={product.MaSanPham}>
                <div className="product-image">
                  <img
                    src={product.Hinh ? `http://localhost:3000${product.Hinh}` : '/default-product.jpg'} // Hình ảnh sản phẩm
                    alt={product.TenSanPham}
                    className="product-detail-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/default-product.jpg'; // Xử lý lỗi tải ảnh
                    }}
                  />
                  <div className="product-actionssp">
                    <button className="action-btn" title="Yêu thích">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={16}
                        height={16}
                        fill="currentColor"
                        className="bi bi-heart"
                        viewBox="0 0 16 16"
                      >
                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                      </svg>
                    </button>
                    <button className="action-btn" title="Thêm vào giỏ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={16}
                        height={16}
                        fill="currentColor"
                        className="bi bi-bag-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <Link to={`/san-pham/${product.MaSanPham}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="product-info">
                    <span className="product-category">
                      {product.TenDanMuc || 'Trang sức'} {/* Danh mục sản phẩm */}
                    </span>
                    <h3 className="product-title">
                      {product.TenSanPham} {/* Tên sản phẩm */}
                    </h3>
                    <div className="product-price">
                      <span className="current-price">
                        {formatPrice(product.Gia)} {/* Giá sản phẩm */}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Sanphanct;