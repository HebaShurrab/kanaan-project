import React, { useState } from 'react';
import { useLocation, NavLink, Outlet, useNavigate } from 'react-router-dom';
import Button from '../../atoms/Button/Button'; 
import './AdminLayout.css';
import { 
  LuLayoutDashboard, 
  LuBoxes, 
  LuShoppingBag, 
  LuPackageOpen, 
  LuUsers, 
  LuLogOut,
  LuMenu,
  LuX 
} from 'react-icons/lu';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    console.log("تسجيل الخروج من لوحة التحكم");
    navigate('/login');
  };

const getPageTitle = () => {
    switch (location.pathname) {
      case '/admin':
        return 'لوحة الإحصائيات العامة';
      case '/admin/categories':
        return 'إدارة التصنيفات المحلية';
      case '/admin/products':
        return 'إدارة قائمة المنتجات';
      case '/admin/orders':
        return 'إدارة طلبات الزبائن';
      case '/admin/customers': 
        return 'قائمة الزبائن المسجلين';
      default:
        return 'لوحة التحكم';
    }
  };

  return (
    <div className="admin-layout-container" dir="rtl">
      {isSidebarOpen && (
        <div className="admin-sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      <aside className={`admin-sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-logo">منصة كنعان</div>
          <button className="admin-sidebar-close-btn" onClick={() => setIsSidebarOpen(false)}>
            <LuX size={24} />
          </button>
        </div>
        
        <nav className="admin-sidebar-menu">
          <NavLink 
            to="/admin" 
            end 
            className={({ isActive }) => `admin-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <LuLayoutDashboard className="admin-sidebar-icon" size={20} />   
            <span className="admin-sidebar-text">الإحصائيات العامة</span>
          </NavLink>

          <NavLink 
            to="/admin/categories" 
            className={({ isActive }) => `admin-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <LuBoxes className="admin-sidebar-icon" size={20} />    
            <span className="admin-sidebar-text">إدارة التصنيفات</span>
          </NavLink>

          <NavLink 
            to="/admin/products" 
            className={({ isActive }) => `admin-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <LuShoppingBag className="admin-sidebar-icon" size={20} />
            <span className="admin-sidebar-text">إدارة المنتجات</span>
          </NavLink>

          <NavLink 
            to="/admin/orders" 
            className={({ isActive }) => `admin-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <LuPackageOpen className="admin-sidebar-icon" size={20} />
            <span className="admin-sidebar-text">إدارة الطلبات</span>
          </NavLink>

           <NavLink 
            to="/admin/customers" 
            className={({ isActive }) => `admin-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <LuUsers className="admin-sidebar-icon" size={20} />    
            <span className="admin-sidebar-text">إدارة الزبائن</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Button 
            variant="outline" 
            onClick={handleLogout}
            icon={LuLogOut}
            className="admin-logout-btn"
          >
            <span className="admin-sidebar-text">تسجيل الخروج</span>
          </Button>
        </div>
      </aside>

      <div className="admin-main-content">
        <header className="admin-header">
          <div className="admin-header-right-block">
            <button className="admin-menu-toggle-btn" onClick={() => setIsSidebarOpen(true)}>
              <LuMenu size={24} />
            </button>
            <div className="admin-header-title">
              <h1>{getPageTitle()}</h1>
            </div>
          </div>

          <div className="admin-header-left">
              <div className="admin-user-profile-trigger">
              <span className="admin-name">مدير النظام</span>
              </div>
          </div>
        </header>

        <main className="admin-page-body">
          <Outlet />
        </main>
      </div>
    </div>
  );
}