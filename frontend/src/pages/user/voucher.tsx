import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPromotions } from "../../services/api/PromotionApi";
import { formatDate } from "../../utils/formatDate";
import { copyToClipboard } from "../../utils/copyToClipboard";
import Swal from "sweetalert2";
import "../../assets/styles/user/voucher.css";

export interface Promotion {
  MaKhuyenMai: number;
  TenKhuyenMai: string;
  MoTa?: string;
  hinh_TM?: string;
  MaVoucher?: string;
  NgayBatDau: string;
  NgayKetThuc: string;
  DieuKienApDung?: string;
  TrangThai?: string;
  PhanTramGiam: number;
}

const Voucher = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPromotions();
      setPromotions(data);
    } catch (error) {
      console.error("Lỗi khi tải khuyến mãi:", error);
      setError("Không thể tải danh sách khuyến mãi. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPromotions();
  }, []);

  const handleCopyCode = (code: string) => {
    if (!code) {
      Swal.fire({
        title: "Lỗi",
        text: "Mã khuyến mãi không hợp lệ",
        icon: "error",
        confirmButtonText: "Đóng",
      });
      return;
    }

    copyToClipboard(code);
    Swal.fire({
      title: "Thành công",
      text: `Đã sao chép mã ${code}`,
      icon: "success",
      confirmButtonText: "Đóng",
      timer: 1500,
    });
  };

  const getPromotionStatus = (startDate: string, endDate: string) => {
    try {
      const now = new Date();
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (now < start) return "Sắp áp dụng";
      if (now > end) return "Đã hết hạn";
      return "Đang áp dụng";
    } catch (error) {
      console.error("Lỗi khi xác định trạng thái khuyến mãi:", error);
      return "Không xác định";
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Đang tải khuyến mãi...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <p>{error}</p>
          <button 
            className="btn-retry"
            onClick={() => window.location.reload()}
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  const faqData = [
    {
      question: "Mã giảm giá có áp dụng cho tất cả sản phẩm không?",
      answer: "Mỗi mã giảm giá có điều kiện áp dụng khác nhau. Bạn vui lòng kiểm tra điều kiện sử dụng của từng mã trong phần mô tả chi tiết. Một số mã chỉ áp dụng cho sản phẩm nhất định hoặc đơn hàng đạt giá trị tối thiểu."
    },
    {
      question: "Tôi có thể sử dụng nhiều mã giảm giá cùng lúc không?",
      answer: "Hiện tại hệ thống chỉ cho phép áp dụng 1 mã giảm giá cho mỗi đơn hàng. Bạn có thể chọn mã mang lại ưu đãi tốt nhất cho mình."
    },
    {
      question: "Mã giảm giá có thời hạn bao lâu?",
      answer: "Mỗi mã giảm giá có thời hạn sử dụng khác nhau, thường từ 1-3 tháng kể từ ngày phát hành. Bạn có thể kiểm tra thông tin 'HSD' (hạn sử dụng) của từng mã trong danh sách trên."
    },
    {
      question: "Tôi không thể áp dụng mã giảm giá, phải làm sao?",
      answer: "Nếu gặp khó khăn khi áp dụng mã, bạn vui lòng kiểm tra lại: (1) Mã có còn hạn sử dụng, (2) Đơn hàng có đạt điều kiện tối thiểu, (3) Mã có áp dụng cho sản phẩm trong giỏ hàng. Nếu vẫn không được, hãy liên hệ bộ phận CSKH của chúng tôi để được hỗ trợ."
    }
  ];

  return (
    <>
      <section className="breadcrumlh">
        <div className="container">
          <div className="breadcrumlh-content">
            <Link to="/trangchu">Trang chủ</Link>
            <span className="breadcrumlh-separator">/</span>
            <span className="breadcrumlh-current">Mã Khuyến Mãi</span>
          </div>
        </div>
      </section>

      <section className="voucher-hero">
        <div className="hero-content">
          <h1>Mã Khuyến Mãi</h1>
          <p>Những ưu đãi đặc biệt dành riêng cho bạn</p>
        </div>
      </section>

      <section className="voucher-section">
        <div className="container">
          <div className="section-title">
            <h2>Ưu Đãi Đặc Biệt</h2>
            <p>Những mã giảm giá hấp dẫn đang chờ đón bạn</p>
          </div>
          {promotions.length === 0 ? (
            <div className="empty-promotions">
              <p>Hiện không có khuyến mãi nào</p>
              <Link to="/sanpham" className="btn-luxury">
                Tiếp tục mua sắm
              </Link>
            </div>
          ) : (
            <div className="voucher-grid">
              {promotions.map((promo) => {
                const status = getPromotionStatus(promo.NgayBatDau, promo.NgayKetThuc);
                const isActive = status === "Đang áp dụng";

                return (
                  <div className="voucher-card" key={promo.MaKhuyenMai}>
                    {status === "Sắp áp dụng" && (
                      <div className="voucher-ribbon">Sắp diễn ra</div>
                    )}
                    {status === "Đang áp dụng" && (
                      <div className="voucher-ribbon">Hot</div>
                    )}
                    {status === "Đã hết hạn" && (
                      <div className="voucher-ribbon expired">Hết hạn</div>
                    )}

                    <div className="voucher-header">
                      <h3>Giảm {promo.PhanTramGiam}%</h3>
                      <p>{promo.TenKhuyenMai}</p>
                    </div>
                    <div className="voucher-body">
                      <div className="voucher-code">{promo.MaVoucher || "KHÔNG CÓ MÃ"}</div>
                      <p className="voucher-desc">
                        {promo.DieuKienApDung || "Áp dụng cho tất cả sản phẩm"}
                      </p>
                      <p className="voucher-valid">
                        HSD: {formatDate(promo.NgayKetThuc, "dd/MM/yyyy")}
                      </p>
                      <button
                        className={`voucher-btn ${!isActive ? "disabled" : ""}`}
                        onClick={() => isActive && handleCopyCode(promo.MaVoucher || "")}
                        disabled={!isActive}
                      >
                        {isActive ? "Sao chép mã" : status}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="how-to-use">
        <div className="container">
          <div className="section-title">
            <h2>Cách Sử Dụng Mã Giảm Giá</h2>
            <p>Hướng dẫn đơn giản để nhận ưu đãi</p>
          </div>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Chọn sản phẩm yêu thích</h3>
                <p>
                  Truy cập trang sản phẩm và chọn những món trang sức bạn yêu thích,
                  thêm vào giỏ hàng.
                </p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Sao chép mã giảm giá</h3>
                <p>
                  Chọn mã giảm giá phù hợp từ danh sách trên và nhấn nút "Sao chép
                  mã".
                </p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Áp dụng mã khi thanh toán</h3>
                <p>
                  Trong trang thanh toán, dán mã vào ô "Mã khuyến mãi" và nhấn áp
                  dụng để nhận ưu đãi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="section-title">
            <h2>Câu Hỏi Thường Gặp</h2>
            <p>Những thắc mắc phổ biến về mã khuyến mãi</p>
          </div>
          <div className="faq-container">
            {faqData.map((faq, index) => (
              <div 
                className={`faq-item ${activeFaq === index ? 'active' : ''}`} 
                key={index} >
                <div  className="faq-question"onClick={() => toggleFaq(index)}>
                  <span>{faq.question}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={20}
                    height={20}
                    fill="currentColor"
                    className="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                    />
                  </svg>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Voucher;