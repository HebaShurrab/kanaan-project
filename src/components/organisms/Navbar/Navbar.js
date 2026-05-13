import { useState, useEffect } from "react";
import {  Search, User, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "../../molecules/SearchBar/SearchBar";
import CartIcon from "../../molecules/CartIcon/CartIcon";
import Button from "../../atoms/Button/Button";
import { useAuth } from "../../../context/AuthContext"; // 1. استدعاء الشنطة
import "./Navbar.css"; 

export default function Navbar({ cartCount = 0}) {
  const { isLoggedIn, user, logout } = useAuth(); // 2. سحب الحالة والدوال من الشنطة
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", path: "/" },
    { label: "منتجات", path: "/products" },
    { label: "مساعدك الذكي", path: "/c" },
    { label: "من نحن", path: "/about" },
    { label: "تواصل معنا", path: "/contact" },
  ];

  return (
    <header 
      dir="rtl" 
      className={`navbar-header ${scrolled ? 'scrolled' : 'not-scrolled'}`}
    >

      {searchOpen && (
        <SearchBar onClose={() => setSearchOpen(false)} />
      )}

      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center" }}>
          <img src="../assets/logo.png" alt="لوغو كنعان" className="logo-img" />
        </Link>

        {/* Desktop Links */}
        <nav className="desktop-nav hide-mobile">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className="nav-link"
                style={{ color: isActive ? "#2d6a2d" : "#444" }}
              >
                {link.label}
                <span 
                  className="link-underline" 
                  style={{ width: isActive ? "100%" : "0%" }} 
                />
              </Link>
            );
          })}
        </nav>

        {/* Icons */}
        {/* <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={() => setSearchOpen(true)} className="icon-btn-nav">
            <Search size={26} color="#1f4d1f" />
          </button>

          <button className="icon-btn-nav">
            <User size={26} color="#1f4d1f" />
          </button>


          <CartIcon count={cartCount} />

          <button 
            className="icon-btn show-mobile" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div> */}

        {/* Icons */}
<div style={{ display: "flex", alignItems: "center", gap: 14 }}>
  {/* زر البحث يبقى دائماً للجميع */}
  <button onClick={() => setSearchOpen(true)} className="icon-btn-nav">
    <Search size={26} color="#1f4d1f" />
  </button>

 {/* أيقونة السلة تبقى دائماً للجميع */}
  <CartIcon count={cartCount} />
  {/* المنطق الشرطي لتبديل أيقونة المستخدم بأزرار الدخول */}
  {isLoggedIn ? (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {/* أيقونة البروفايل تظهر عند تسجيل الدخول */}
              <Link to="/profile" className="icon-btn-nav" title={user?.name}>
                <User size={26} color="#1f4d1f" />
              </Link>
              
              {/* زر خروج سريع (اختياري) */}
              <Button onClick={logout} className="icon-btn-nav logout-btn" title="تسجيل خروج" variant="primary">

                {/* <LogOut size={22} color="#cc0000" /> */}
                تسجيل خروج
              </Button>
            </div>
  ) : (
    <div className="auth-actions" style={{ display: "flex", gap: "10px" }}>
      <Link to="/login" className="login-btn-nav"><Button variant="outline">تسجيل دخول</Button></Link>
      <Link to="/signup" className="signup-btn-nav"><Button variant="primary">إنشاء حساب</Button></Link>
    </div>
  )}

 

  {/* زر المنيو للموبايل */}
  <Button 
    className="icon-btn show-mobile"  
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? <X size={24} /> : <Menu size={24} />}
  </Button>
</div>
        
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="mobile-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}