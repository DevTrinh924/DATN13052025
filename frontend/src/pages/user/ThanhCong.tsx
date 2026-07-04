import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../../assets/styles/user/ThanhCong.css';

const ThanhCong = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    Swal.fire({
      title: 'Thanh toán thành công!',
      text: `Đơn hàng ${orderId} của bạn đã được thanh toán thành công.`,
      icon: 'success',
      confirmButtonText: 'Đóng',
    }).then(() => {
      navigate('/profile');
    });
  }, [orderId, navigate]);

  return (
    <div className="success-container">
      <div className="success-content">
        <i className="fas fa-check-circle success-icon"></i>
        <h2 className="success-title">Thanh toán thành công</h2>
        <p className="success-message">Cảm ơn bạn đã mua hàng tại cửa hàng của chúng tôi</p>
        <p className="success-order-id">Mã đơn hàng: <strong>{orderId}</strong></p>
        <button 
          className="success-button"
          onClick={() => navigate('/profile')}
        >
          Xem đơn hàng
        </button>
      </div>
    </div>
  );
};

export default ThanhCong;