import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../../assets/styles/user/ThatBai.css';

const ThatBai = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    Swal.fire({
      title: 'Thanh toán không thành công',
      text: `Đơn hàng ${orderId} chưa được thanh toán. Vui lòng thử lại.`,
      icon: 'error',
      confirmButtonText: 'Đóng',
    }).then(() => {
      navigate('/giohang');
    });
  }, [orderId, navigate]);

  return (
    <div className="failure-container">
      <div className="failure-content">
        <i className="fas fa-times-circle failure-icon"></i>
        <h2 className="failure-title">Thanh toán không thành công</h2>
        <p className="failure-message">Đã xảy ra lỗi trong quá trình thanh toán đơn hàng <strong className="failure-order-id">{orderId}</strong></p>
        <button 
          className="failure-button"
          onClick={() => navigate('/giohang')}
        >
          Quay lại giỏ hàng
        </button>
      </div>
    </div>
  );
};

export default ThatBai;