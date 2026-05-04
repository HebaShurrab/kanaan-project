import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import footerlogo from "../../../assets/footerlogo.png"; // تأكد من المسار حسب هيكلة src
import "./Footer.css";

export default function Footer() {
  const links = [
    { label: "الرئيسية", path: "/" },
    { label: "منتجات", path: "/products" },
    { label: "من نحن", path: "/about" },
    { label: "تواصل معنا", path: "/contact" },
  ];

  return (
    <footer dir="rtl" className="footer-main">
      <div className="footer-container">
        
        {/* قسم الشعار */}
        <div>
          <div className="footer-logo-wrapper">
            <img 
              src={footerlogo} 
              alt="لوغو كنعان" 
              className="footer-logo-img" 
            />
          </div>
          <p className="footer-text">
            منصة المنتجات الفلسطينية الأصيلة. ندعم الأسر المنتجة ونحافظ على التراث.
          </p>
        </div>

        {/* قسم الروابط */}
        <div>
          <h3 className="footer-title">روابط</h3>
          {links.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="footer-link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* قسم التواصل */}
        <div>
          <h3 className="footer-title">تواصل معنا</h3>
          <p className="footer-contact-info">📧 info@canaan.ps</p>
          <p className="footer-contact-info">📍 Palestine - Gaza</p>
        </div>

        {/* قسم السوشيال ميديا */}
        <div>
          <h3 className="footer-title">تابعنا</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon">
              <FaFacebookF size={22} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
              <FaInstagram size={22} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">
              <FaTwitter size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* الحقوق السفلى */}
      <div className="footer-bottom">
        © 2026 كنعان - جميع الحقوق محفوظة
      </div>
    </footer>
  );
}