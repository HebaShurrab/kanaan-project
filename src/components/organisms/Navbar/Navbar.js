import { useState, useEffect } from "react";
import { ShoppingCart, Search, User, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "../../molecules/SearchBar/SearchBar";
import "./Navbar.css"; 

export default function Navbar({ cartCount = 0 }) {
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
      {/* شريط البحث العلوي */}
      {/* {searchOpen && (
        <div className="search-overlay">
          <div className="search-container">
            <Search size={24} color="#1f4d1f" />
            <input
              type="text"
              className="search-input"
              placeholder="ابحث عن منتجات كنعان الأصيلة..."
              autoFocus
            />
            <button onClick={() => setSearchOpen(false)} className="icon-btn">
              <X size={28} color="#444" />
            </button>
          </div>
        </div>
      )} */}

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
                style={{ color: isActive ? "#1f4d1f" : "#444" }}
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
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={() => setSearchOpen(true)} className="icon-btn">
            <Search size={26} color="#1f4d1f" />
          </button>

          <button className="icon-btn">
            <User size={26} color="#1f4d1f" />
          </button>

          <button className="icon-btn">
            <ShoppingCart size={26} color="#1f4d1f" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button 
            className="icon-btn show-mobile" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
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