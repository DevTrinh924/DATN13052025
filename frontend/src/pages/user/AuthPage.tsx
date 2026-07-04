import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser, sendOTP, verifyOTP, resetPassword } from "../../services/api/ClientApi";
import logo from "../../assets/images/logo1.png";
import "../../assets/styles/auth/auth.css";

type StepType = 'login' | 'register' | 'forgot';

const AuthPage = () => {
  const [step, setStep] = useState<StepType>('login');
  const [forgotStep, setForgotStep] = useState<'email' | 'otp' | 'reset'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    HoTen: "",
    Email: "",
    MatKhau: "",
    SoDienThoai: "",
  });
  
  const [forgotData, setForgotData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // Validation functions
  const validateName = (name: string): string => {
    if (!name.trim()) return "Họ và tên không được để trống";
    if (name.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return "";
  };
  
  const validateEmail = (email: string): string => {
    if (!email.trim()) return "Email không được để trống";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Email không hợp lệ";
    return "";
  };
  
  const validatePhone = (phone: string): string => {
    if (!phone.trim()) return "Số điện thoại không được để trống";
    if (!/^[0-9]+$/.test(phone)) return "Số điện thoại chỉ được chứa số";
    if (phone.length < 10) return "Số điện thoại phải có ít nhất 10 số";
    return "";
  };
  
  const validatePassword = (password: string): string => {
    if (!password) return "Mật khẩu không được để trống";
    if (password.length < 8) return "Mật khẩu phải có ít nhất 8 ký tự";
    return "";
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  // Handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    const emailError = validateEmail(formData.Email);
    if (emailError) {
      setErrors({ Email: emailError });
      setLoading(false);
      return;
    }
    
    if (!formData.MatKhau) {
      setErrors({ MatKhau: "Mật khẩu không được để trống" });
      setLoading(false);
      return;
    }
    
    try {
      const response = await loginUser({
        Email: formData.Email,
        MatKhau: formData.MatKhau,
      });
      
      if (response?.success && response.token && response.user) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        
        if (response.user.VaiTro === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        showMessage('error', response?.message || "Đăng nhập thất bại");
      }
    } catch (err) {
      showMessage('error', "Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };
  
  // Handle register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    const newErrors: Record<string, string> = {};
    const nameError = validateName(formData.HoTen);
    if (nameError) newErrors.HoTen = nameError;
    const emailError = validateEmail(formData.Email);
    if (emailError) newErrors.Email = emailError;
    const phoneError = validatePhone(formData.SoDienThoai);
    if (phoneError) newErrors.SoDienThoai = phoneError;
    const passwordError = validatePassword(formData.MatKhau);
    if (passwordError) newErrors.MatKhau = passwordError;
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }
    
    try {
      const response = await registerUser(formData);
      
      if (response?.success && response.token && response.user) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        showMessage('success', 'Đăng ký thành công!');
        setTimeout(() => navigate("/"), 1000);
      } else {
        showMessage('error', response?.message || "Đăng ký thất bại");
      }
    } catch (err) {
      showMessage('error', "Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };
  
  // Send OTP
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    const emailError = validateEmail(forgotData.email);
    if (emailError) {
      setErrors({ email: emailError });
      setLoading(false);
      return;
    }
    
    try {
      const response = await sendOTP(forgotData.email);
      if (response?.success) {
        setForgotStep('otp');
        showMessage('success', 'Mã OTP đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư (cả spam)!');
      } else {
        showMessage('error', response?.message || 'Gửi OTP thất bại');
      }
    } catch (err) {
      showMessage('error', "Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };
  
  // Verify OTP
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    if (!forgotData.otp) {
      setErrors({ otp: "Vui lòng nhập mã OTP" });
      setLoading(false);
      return;
    }
    
    try {
      const response = await verifyOTP({
        email: forgotData.email,
        otp: forgotData.otp
      });
      
      if (response?.success) {
        setForgotStep('reset');
        showMessage('success', 'Xác nhận OTP thành công! Vui lòng tạo mật khẩu mới.');
      } else {
        showMessage('error', response?.message || 'OTP không đúng hoặc đã hết hạn');
      }
    } catch (err) {
      showMessage('error', "Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };
  
  // Reset password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    const passwordError = validatePassword(forgotData.newPassword);
    if (passwordError) {
      setErrors({ newPassword: passwordError });
      setLoading(false);
      return;
    }
    
    if (forgotData.newPassword !== forgotData.confirmPassword) {
      setErrors({ confirmPassword: "Mật khẩu xác nhận không khớp" });
      setLoading(false);
      return;
    }
    
    try {
      const response = await resetPassword({
        email: forgotData.email,
        newPassword: forgotData.newPassword
      });
      
      if (response?.success) {
        showMessage('success', 'Đặt lại mật khẩu thành công! Vui lòng đăng nhập.');
        setTimeout(() => {
          setStep('login');
          setForgotStep('email');
          setForgotData({ email: "", otp: "", newPassword: "", confirmPassword: "" });
          setFormData({ ...formData, MatKhau: "" });
        }, 2000);
      } else {
        showMessage('error', response?.message || 'Đặt lại mật khẩu thất bại');
      }
    } catch (err) {
      showMessage('error', "Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };
  
  const handleForgotInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForgotData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };
  
  const renderLoginForm = () => (
    <form onSubmit={handleLogin}>
      <div className="form-group">
        <label htmlFor="Email" className="form-label">Email</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-envelope" /></div>
          <input
            type="email"
            id="Email"
            className={`form-control ${errors.Email ? 'error' : ''}`}
            placeholder="Nhập email của bạn"
            value={formData.Email}
            onChange={handleInputChange}
          />
        </div>
        {errors.Email && <div className="error-message">{errors.Email}</div>}
      </div>
      
      <div className="form-group">
        <label htmlFor="MatKhau" className="form-label">Mật khẩu</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-lock" /></div>
          <input
            type={showPassword ? "text" : "password"}
            id="MatKhau"
            className={`form-control ${errors.MatKhau ? 'error' : ''}`}
            placeholder="Nhập mật khẩu"
            value={formData.MatKhau}
            onChange={handleInputChange}
          />
          <div className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
          </div>
        </div>
        {errors.MatKhau && <div className="error-message">{errors.MatKhau}</div>}
      </div>
      
      <div className="remember-forgot">
        <div className="remember-me">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Ghi nhớ đăng nhập</label>
        </div>
        <a href="#" className="forgot-password" onClick={(e) => {
          e.preventDefault();
          setStep('forgot');
          setForgotStep('email');
          setErrors({});
        }}>
          Quên mật khẩu?
        </a>
      </div>
      
      <button type="submit" className="btn-auth" disabled={loading}>
        {loading ? "Đang xử lý..." : "Đăng nhập"}
      </button>
    </form>
  );
  
  const renderRegisterForm = () => (
    <form onSubmit={handleRegister}>
      <div className="form-group">
        <label htmlFor="HoTen" className="form-label">Họ và tên</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-user" /></div>
          <input
            type="text"
            id="HoTen"
            className={`form-control ${errors.HoTen ? 'error' : ''}`}
            placeholder="Nhập họ và tên"
            value={formData.HoTen}
            onChange={handleInputChange}
          />
        </div>
        {errors.HoTen && <div className="error-message">{errors.HoTen}</div>}
      </div>
      
      <div className="form-group">
        <label htmlFor="Email" className="form-label">Email</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-envelope" /></div>
          <input
            type="email"
            id="Email"
            className={`form-control ${errors.Email ? 'error' : ''}`}
            placeholder="Nhập email của bạn"
            value={formData.Email}
            onChange={handleInputChange}
          />
        </div>
        {errors.Email && <div className="error-message">{errors.Email}</div>}
      </div>
      
      <div className="form-group">
        <label htmlFor="SoDienThoai" className="form-label">Số điện thoại</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-phone" /></div>
          <input
            type="tel"
            id="SoDienThoai"
            className={`form-control ${errors.SoDienThoai ? 'error' : ''}`}
            placeholder="Nhập số điện thoại"
            value={formData.SoDienThoai}
            onChange={handleInputChange}
          />
        </div>
        {errors.SoDienThoai && <div className="error-message">{errors.SoDienThoai}</div>}
      </div>
      
      <div className="form-group">
        <label htmlFor="MatKhau" className="form-label">Mật khẩu</label>
        <div className="input-wrapper">
          <div className="input-icon"><i className="fas fa-lock" /></div>
          <input
            type={showPassword ? "text" : "password"}
            id="MatKhau"
            className={`form-control ${errors.MatKhau ? 'error' : ''}`}
            placeholder="Tạo mật khẩu (tối thiểu 8 ký tự)"
            value={formData.MatKhau}
            onChange={handleInputChange}
          />
          <div className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
          </div>
        </div>
        {errors.MatKhau && <div className="error-message">{errors.MatKhau}</div>}
      </div>
      
      <div className="remember-forgot">
        <div className="remember-me">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">
            Tôi đồng ý với <a href="#" style={{ color: "var(--gold)", fontWeight: 500 }}>Điều khoản & Chính sách</a>
          </label>
        </div>
      </div>
      
      <button type="submit" className="btn-auth" disabled={loading}>
        {loading ? "Đang xử lý..." : "Đăng ký"}
      </button>
    </form>
  );
  
  const renderForgotForm = () => (
    <>
      <div className="form-header">
        <h2>Quên mật khẩu</h2>
        <p>Nhập email để nhận mã OTP đặt lại mật khẩu</p>
      </div>
      
      {forgotStep === 'email' && (
        <form onSubmit={handleSendOTP}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <div className="input-wrapper">
              <div className="input-icon"><i className="fas fa-envelope" /></div>
              <input
                type="email"
                id="email"
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="Nhập email của bạn"
                value={forgotData.email}
                onChange={handleForgotInputChange}
              />
            </div>
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>
          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Đang gửi..." : "Gửi OTP"}
          </button>
        </form>
      )}
      
      {forgotStep === 'otp' && (
        <form onSubmit={handleVerifyOTP}>
          <div className="form-group">
            <label htmlFor="otp" className="form-label">Mã OTP</label>
            <div className="input-wrapper">
              <div className="input-icon"><i className="fas fa-key" /></div>
              <input
                type="text"
                id="otp"
                className={`form-control ${errors.otp ? 'error' : ''}`}
                placeholder="Nhập mã OTP 6 số"
                value={forgotData.otp}
                onChange={handleForgotInputChange}
                maxLength={6}
              />
            </div>
            {errors.otp && <div className="error-message">{errors.otp}</div>}
          </div>
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            <small>Không nhận được mã? <a href="#" onClick={(e) => {
              e.preventDefault();
              handleSendOTP(e as any);
            }}>Gửi lại</a></small>
          </div>
          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Đang xác nhận..." : "Xác nhận OTP"}
          </button>
        </form>
      )}
      
      {forgotStep === 'reset' && (
        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label htmlFor="newPassword" className="form-label">Mật khẩu mới</label>
            <div className="input-wrapper">
              <div className="input-icon"><i className="fas fa-lock" /></div>
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                className={`form-control ${errors.newPassword ? 'error' : ''}`}
                placeholder="Nhập mật khẩu mới (tối thiểu 8 ký tự)"
                value={forgotData.newPassword}
                onChange={handleForgotInputChange}
              />
              <div className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
              </div>
            </div>
            {errors.newPassword && <div className="error-message">{errors.newPassword}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">Xác nhận mật khẩu</label>
            <div className="input-wrapper">
              <div className="input-icon"><i className="fas fa-lock" /></div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Nhập lại mật khẩu mới"
                value={forgotData.confirmPassword}
                onChange={handleForgotInputChange}
              />
              <div className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                <i className={`fas ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`} />
              </div>
            </div>
            {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
          </div>
          
          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Đang xử lý..." : "Đặt lại mật khẩu"}
          </button>
        </form>
      )}
      
      <div className="form-footer">
        <p>
          <a href="#" onClick={(e) => {
            e.preventDefault();
            setStep('login');
            setForgotStep('email');
            setForgotData({ email: "", otp: "", newPassword: "", confirmPassword: "" });
            setErrors({});
          }}>
            Quay lại đăng nhập
          </a>
        </p>
      </div>
    </>
  );
  
  return (
    <div className="auth-container1">
      <div className="auth-container">
        {/* Decoration Section */}
        <div className="auth-decoration">
          <div className="decoration-pattern" />
          <div className="decoration-content">
            <div className="decoration-logo">
              <img src={logo} alt="Logo" style={{ width: "150px", height: "80px" }} />
            </div>
            <h2 className="decoration-title">Sang Trọng &amp; Thanh Lịch</h2>
            <p className="decoration-text">
              Khám phá bộ sưu tập trang sức cao cấp của chúng tôi - nơi mỗi món đồ
              là một tác phẩm nghệ thuật tinh xảo. Tận hưởng trải nghiệm mua sắm độc
              quyền với dịch vụ chăm sóc khách hàng đẳng cấp.
            </p>
            <div className="jewelry-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
              </svg>
              <a href="/trangchu">Quay lại trang chủ</a>
            </div>
          </div>
        </div>
        
        {/* Forms Section */}
        <div className="auth-forms">
          <div className="auth-content">
            <div className="form-header">
              <h2>{step === 'login' ? "Chào mừng trở lại" : step === 'register' ? "Tạo tài khoản mới" : "Quên mật khẩu"}</h2>
              <p>
                {step === 'login' && "Đăng nhập để tiếp tục trải nghiệm thế giới trang sức cao cấp"}
                {step === 'register' && "Đăng ký để khám phá thế giới trang sức cao cấp"}
                {step === 'forgot' && "Nhập email để nhận mã OTP đặt lại mật khẩu"}
              </p>
            </div>
            
            {message && (
              <div className={`toast toast-${message.type === 'success' ? 'success' : 'danger'} show`}>
                {message.text}
              </div>
            )}
            
            {step !== 'forgot' && (
              <div className="form-toggle">
                <button
                  className={`toggle-btn ${step === 'login' ? "active" : ""}`}
                  onClick={() => setStep('login')}
                >
                  Đăng nhập
                </button>
                <button
                  className={`toggle-btn ${step === 'register' ? "active" : ""}`}
                  onClick={() => setStep('register')}
                >
                  Đăng ký
                </button>
              </div>
            )}
            
            <div className="form-content active">
              {step === 'login' && renderLoginForm()}
              {step === 'register' && renderRegisterForm()}
              {step === 'forgot' && renderForgotForm()}
            </div>
            
            {step !== 'forgot' && (
              <div className="form-footer">
                <p>
                  {step === 'login' ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
                  <a href="#" onClick={(e) => {
                    e.preventDefault();
                    setStep(step === 'login' ? 'register' : 'login');
                  }}>
                    {step === 'login' ? "Tạo tài khoản" : "Đăng nhập ngay"}
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;