

import { Link } from "react-router-dom";
import "./Footer.css";
import SocialIcons from "../../molecules/SocialIcons/SocialIcons";
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const links = [
    { label: "الرئيسية", path: "/" },
    { label: "منتجات", path: "/products" },
    { label: "من نحن", path: "/about" },
    { label: "تواصل معنا", path: "/contact" },
  ];

  return (
    <footer className="footer" dir="rtl">
      <div className="footer-container">

        {/* الشعار */}
        <div>
          <div className="logo-row">
            <img src="/assets/footerlogo.png" alt="لوغو كنعان" />
          </div>

          <p className="footer-text">
            منصة المنتجات الفلسطينية الأصيلة. ندعم الأسر المنتجة ونحافظ على التراث.
          </p>
        </div>

        {/* روابط */}
        <div>
          <h3 className="footer-title">روابط</h3>

          {links.map((l) => (
            <Link key={l.path} to={l.path} className="footer-link">
              {l.label}
            </Link>
          ))}
        </div>

        {/* تواصل */}
        <div>
          <h3 className="footer-title">تواصل معنا</h3>

          <p className="footer-text"><Mail size={22} color="#dbeedb" />  info@canaan.ps</p>
          <p className="footer-text"><MapPin size={22} color="#dbeedb" />  Palestine - Gaza</p>
        </div>

        {/* سوشيال */}
        <div>
          <h3 className="footer-title">تابعنا</h3>
          <SocialIcons />
        </div>

      </div>

      {/* bottom */}
      <div className="footer-bottom">
        © 2026 كنعان - جميع الحقوق محفوظة
      </div>
    </footer>
  );
}