import { useState } from 'react'; // Thêm import useState
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const AdminLayout = () => {
  // State để quản lý trạng thái mở/đóng sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Hàm để toggle sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Header onToggleSidebar={toggleSidebar} />
        <Outlet />
      </div>
      {/* Overlay khi sidebar mở trên mobile */}
      {sidebarOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;