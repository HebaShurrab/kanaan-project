// import React, { useState, useEffect } from 'react';
// import { useNavigate } from "react-router-dom";
// import Button from '../../atoms/Button/Button';
// import { MdOutlineMailOutline } from "react-icons/md";
// import './OTPVerificationForm.css';

// const OTPVerificationForm = () => {
//   const navigate = useNavigate();
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [timer, setTimer] = useState(58);

//   // منطق العداد التنازلي
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (timer > 0) setTimer(timer - 1);
//     }, 1000);
//     return () => clearInterval(interval);
//   }, [timer]);

//   // منطق التنقل بين الحقول تلقائياً
// //   const handleChange = (element, index) => {
// //     if (isNaN(element.value)) return false;
// //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// //     if (element.nextSibling) {
// //       element.nextSibling.focus();
// //     }
// //   };

// const handleChange = (element, index) => {
//     if (isNaN(element.value)) return false;

//     const newOtp = [...otp];
//     newOtp[index] = element.value;
//     setOtp(newOtp);

//     // إذا تم إدخال رقم، انتقل للحقل التالي تلقائياً
//     if (element.value !== "" && element.nextSibling) {
//       element.nextSibling.focus();
//     }
//   };

//   // الدالة الجديدة لمعالجة الحذف (Backspace)
//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace") {
//       // إذا كان المربع الحالي فارغاً، ارجع للمربع السابق واحذف قيمته
//       if (otp[index] === "" && e.target.previousSibling) {
//         e.target.previousSibling.focus();
//       }
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("OTP Entered:", otp.join(""));
//     // الانتقال لصفحة تعيين كلمة المرور الجديدة بعد التحقق
//     navigate("/reset-password");
//   };

//   return (
//     <form className="otp-form-inner" onSubmit={handleSubmit}>
//       <div className="otp-icon-wrapper">
//         <MdOutlineMailOutline size={60} className="mail-otp-icon" />
//       </div>

//       <p className="otp-status-text">تم إرسال كود التحقق إلى بريدك الإلكتروني</p>

//       <div className="otp-inputs-container">
//         {otp.map((data, index) => (
//           <input
//             key={index}
//             type="text"
//             maxLength="1"
//             className="otp-input-field"
//             value={data}
//             onChange={(e) => handleChange(e.target, index)}
//             onKeyDown={(e) => handleKeyDown(e, index)}
//             onFocus={(e) => e.target.select()}
//           />
//         ))}
//       </div>

//       <div className="resend-timer-section">
//         {timer > 0 ? (
//           <p>لم يصلك الكود؟ إعادة إرسال الكود بعد <span className="timer-count">00:{timer < 10 ? `0${timer}` : timer}</span></p>
//         ) : (
//           <button type="button" className="resend-active-btn" onClick={() => setTimer(58)}>إعادة إرسال الكود</button>
//         )}
//       </div>

//       <Button type="submit" className="verify-code-btn" >
//         تحقق من الكود
//       </Button>

//       <button 
//         type="button" 
//         onClick={() => navigate("/login")} 
//         className="back-login-otp"
//       >
//         هل تذكرت كلمة مرورك؟ العودة لتسجيل الدخول
//       </button>
//     </form>
//   );
// };

// export default OTPVerificationForm;


import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Button from '../../atoms/Button/Button';
import { MdOutlineMailOutline } from "react-icons/md";
import './OTPVerificationForm.css';

const OTPVerificationForm = () => {
  const navigate = useNavigate();
  
  // --- 1. State Management ---
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(58);
  const [error, setError] = useState(""); // حالة لتخزين أخطاء التحقق
  const [isLoading, setIsLoading] = useState(false); // حالة التحميل أثناء الربط

  // --- 2. Logic: العداد التنازلي ---
  useEffect(() => {
    const interval = setInterval(() => {
      if (timer > 0) setTimer(timer - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // --- 2. Logic: معالجة الإدخال والتنقل التلقائي ---
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // مسح الخطأ بمجرد البدء في الكتابة
    if (error) setError("");

    // الانتقال للحقل التالي
    if (element.value !== "" && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  // --- 2. Logic: دعم خاصية اللصق (Paste) ---
  const handlePaste = (e) => {
    const data = e.clipboardData.getData("text");
    if (!/^\d{6}$/.test(data)) return; // التحقق أنها 6 أرقام فقط

    const pasteData = data.split("");
    setOtp(pasteData);
    
    // توجيه التركيز لآخر حقل
    const inputs = document.querySelectorAll('.otp-input-field');
    inputs[5].focus();
  };

  // --- 2. Logic: معالجة الحذف (Backspace) ---
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
    }
  };

  // --- 2. Logic: التحقق النهائي والإرسال ---
  const handleSubmit = (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");

    // Validation قبل الإرسال
    if (fullOtp.length < 6) {
      setError("يرجى إدخال الكود كاملاً (6 أرقام)");
      return;
    }

    setIsLoading(true);
    console.log("إرسال الكود للباك اند:", fullOtp);

    // محاكاة استجابة الباك اند (Mocking)
    setTimeout(() => {
      setIsLoading(false);
      navigate("/reset-password");
    }, 1500);
  };

  return (
    <form className="otp-form-inner" onSubmit={handleSubmit} noValidate>
      <div className="otp-icon-wrapper">
        <MdOutlineMailOutline size={60} className="mail-otp-icon" />
      </div>

      <p className="otp-status-text">تم إرسال كود التحقق إلى بريدك الإلكتروني</p>

      <div className="otp-inputs-container">
        {otp.map((data, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            className={`otp-input-field ${error ? 'input-error' : ''}`}
            value={data}
            onChange={(e) => handleChange(e.target, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>

      {/* عرض رسالة الخطأ إن وجدت */}
      {error && <p className="otp-error-msg">{error}</p>}

      <div className="resend-timer-section">
        {timer > 0 ? (
          <p>لم يصلك الكود؟ إعادة إرسال الكود بعد <span className="timer-count">
            00:{timer < 10 ? `0${timer}` : timer}
          </span></p>
        ) : (
          <button type="button" className="resend-active-btn" onClick={() => setTimer(58)}>
            إعادة إرسال الكود
          </button>
        )}
      </div>

      <Button type="submit" className="verify-code-btn" disabled={isLoading}>
        {isLoading ? "جاري التحقق..." : "تحقق من الكود"}
      </Button>

      <button type="button" onClick={() => navigate("/login")} className="back-login-otp">
        هل تذكرت كلمة مرورك؟ العودة لتسجيل الدخول
      </button>
    </form>
  );
};

export default OTPVerificationForm;