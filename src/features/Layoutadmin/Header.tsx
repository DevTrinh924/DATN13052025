import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../services/api/ClientApi';
import { getProducts } from '../../services/api/ProductsApi';
import type { Product } from '../../types/models';

interface HeaderProps {
  onToggleSidebar: () => void;
}

interface Client {
  HoTen: string;
  avatar?: string;
}

const Header = ({ onToggleSidebar }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<Client | null>(null);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Lấy thông tin user hiện tại
  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (token) {
        try {
          const response = await getCurrentUser(token);
          if (response.success && response.user) {
            setUser(response.user);
            localStorage.setItem('user', JSON.stringify(response.user));
          } else {
            setUser(null);
            localStorage.removeItem('user');
          }
        } catch (error) {
          console.error('Lỗi khi lấy thông tin người dùng:', error);
          setUser(null);
          localStorage.removeItem('user');
        }
      } else {
        setUser(null);
        localStorage.removeItem('user');
      }
    };

    fetchCurrentUser();
  }, [token]);

  // Load tất cả sản phẩm cho tính năng tìm kiếm
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await getProducts();
        setAllProducts(products);
      } catch (error) {
        console.error('Lỗi khi tải sản phẩm:', error);
      }
    };

    loadProducts();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      const results = allProducts.filter(product =>
        product.TenSanPham.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results.slice(0, 5)); // Hiển thị tối đa 5 kết quả
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/admin/sanpham?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setShowResults(false);
    }
  };

  const handleResultClick = (productId: number) => {
    navigate(`/admin/san-pham/${productId}`);
    setSearchQuery('');
    setShowResults(false);
  };

  return (
    <header className="header">
      <button
        className="button-bar"
        onClick={onToggleSidebar}
        aria-label="Mở menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={16}
          height={16}
          fill="currentColor"
          className="bi bi-list"
          viewBox="0 0 16 16"
        >
          <path
            fillRule="evenodd"
            d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
          />
        </svg>
      </button>

      <div className="search-container" style={{ position: 'relative' }}>
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            className="search-input"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => searchQuery.length > 0 && setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
          />
          <button type="submit" className="search-button" title="Tìm kiếm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={16}
              height={16}
              fill="#D4AF37"
              className="bi bi-search"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
          </button>
        </form>
        
        {showResults && searchResults.length > 0 && (
          <div className="search-results-dropdown" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            border: '1px solid #eee',
            borderRadius: '5px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
            zIndex: 1000,
            maxHeight: '400px',
            width: '100%',
            overflowY: 'auto',
            marginTop: '5px'
          }}>
            {searchResults.map((product) => (
              <a href={`/san-pham/${product.MaSanPham}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div 
                key={product.MaSanPham} 
                className="search-result-item"
                onClick={() => handleResultClick(product.MaSanPham)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  borderBottom: '1px solid #f5f5f5'
                }}
              >
                <div className="search-result-image" style={{
                  width: '50px',
                  height: '50px',
                  marginRight: '15px'
                }}>
                  <img
                    src={product.Hinh ? `http://localhost:3000${product.Hinh}` : '/default-product.jpg'}
                    alt={product.TenSanPham}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '3px'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/default-product.jpg';
                    }}
                  />
                </div>
                <div className="search-result-info">
                  <h4 style={{
                    fontSize: '0.9rem',
                    marginBottom: '5px',
                    color: '#333',
                    fontWeight: 500
                  }}>{product.TenSanPham}</h4>
                  <p style={{
                    fontSize: '0.85rem',
                    color: '#D4AF37',
                    fontWeight: 600,
                    margin: 0
                  }}>{product.Gia.toLocaleString('vi-VN')}₫</p>
                </div>
              </div>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="user-info">
        {user ? (
          <>
            <img
              src={user.avatar ? `http://localhost:3000${user.avatar}` : '/default-avatar.jpg'}
              alt={user.HoTen}
              className="avatar-img"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1605100804763-247f67b3557e";
                target.onerror = null;
              }}
              style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', marginRight: '10px' }}
            />
            <span>{user.HoTen}</span>
          </>
        ) : (
          <span>Khách</span>
        )}
      </div>
    </header>
  );
};

export default Header;