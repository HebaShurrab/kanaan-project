import React from 'react';
// import Button from '../../atoms/Button';
import Button from '../../atoms/Button/Button';
import { useNavigate } from "react-router-dom";
import { MdMarkEmailRead } from "react-icons/md"; // أيقونة الإيميل مع علامة الصح
// import './styles.css';
import './EmailSentConfirmation.css';

const EmailSentConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="email-sent-inner">
      {/* أيقونة الإيميل مع علامة الصح */}
      <div className="success-icon-wrapper">
        <div className="icon-circle">
          <MdMarkEmailRead size={80} className="mail-icon" />
          {/* <div className="check-badge">✓</div> */}
        </div>
      </div>

      <h2 className="success-title">تفقد بريدك الإلكتروني</h2>
      
      <div className="description-text">
        <p>لقد أرسلنا لك للتو رابطاً فريداً لتغيير كلمة المرور الخاصة بك على</p>
        <p className="brand-name">[اسم الخدمة/كنعان].</p>
        <p className="instruction">
          يرجى التحقق من بريدك الوارد (ومجلد الرسائل غير المرغوب فيها)
          والضغط على الرابط للمتابعة.
        </p>
      </div>

      <Button 
        onClick={() => navigate("/login")} 
        className="back-login-btn"
      >
        العودة لتسجيل الدخول
      </Button>

      <div className="resend-section">
        <span>لم يصلك الرابط؟</span>
        <button className="resend-link">إعادة الإرسال</button>
      </div>
    </div>
  );
};

export default EmailSentConfirmation;