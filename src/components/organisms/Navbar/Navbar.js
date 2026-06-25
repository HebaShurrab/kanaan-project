import { useState, useEffect } from "react";
import { Search, User, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "../../molecules/SearchBar/SearchBar";
import CartIcon from "../../molecules/CartIcon/CartIcon";
import Button from "../../atoms/Button/Button";
import { useAuth } from "../../../context/AuthContext"; 
import { useCart } from "../../../context/CartContext"; 
import "./Navbar.css";

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth(); 
  const { cartItems } = useCart(); 
  
  const totalItemsCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

        {/* روابط الديسكتوب - تأخذ كلاس hide-mobile لتختفي في الشاشات الصغيرة */}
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

        {/* صف الأيقونات والأزرار */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* زر البحث */}
          <button onClick={() => setSearchOpen(true)} className="icon-btn-nav">
            <Search size={26} color="#1f4d1f" />
          </button>

          {/* أيقونة السلة */}
          <Link to="/cart" style={{ display: "flex", alignItems: "center", position: "relative" }}>
            <CartIcon count={totalItemsCount} />
          </Link>

          {/* أزرار تسجيل الدخول وحساب المستخدم */}
         {isLoggedIn ? (
  <div
    className="hide-mobile"
    style={{ display: "flex", alignItems: "center", gap: "10px" }}
  >
    <Link to="/profile" className="icon-btn-nav" title={user?.name}>
      <User size={26} color="#1f4d1f" />
    </Link>

    <Button
      onClick={logout}
      className="icon-btn-nav logout-btn"
      title="تسجيل خروج"
      variant="primary"
    >
      تسجيل خروج
    </Button>
  </div>
) : (
            <div className="auth-actions hide-mobile" style={{ display: "flex", gap: "10px" }}>
              <Link to="/login" className="login-btn-nav"><Button variant="outline">تسجيل دخول</Button></Link>
              <Link to="/signup" className="signup-btn-nav"><Button variant="primary">إنشاء حساب</Button></Link>
            </div>
          )}

          {/* زر المنيو للموبايل */}
          <button 
            className="icon-btn-nav show-mobile"  
            style={{ color: "#1f4d1f" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
  {navLinks.map((link) => (
    <Link
      key={link.path}
      to={link.path}
      className="mobile-link"
    >
      {link.label}
    </Link>
  ))}

  {isLoggedIn && (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        paddingTop: "15px",
        borderTop: "1px solid #eee",
      }}
    >
    <Link to="/profile" style={{ width: "100%" }}>
  <Button variant="outline" className="sidebar-btn">
    حسابي
  </Button>
</Link>

<Button
  variant="primary"
  className="sidebar-btn"
  onClick={logout}
>
  تسجيل خروج
</Button>
    </div>
  )}
</div>
      {menuOpen && <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}