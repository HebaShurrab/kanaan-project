import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './AuthInput.css';

export default function AuthInput({
  type = 'text',
  name,
  placeholder,
  value,
  onChange,
  error, // 1. أضفنا الـ error هنا
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';

  return (
    <div className="auth-input-wrapper">
      <input
        type={
          isPasswordField
            ? showPassword
              ? 'text'
              : 'password'
            : type
        }
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        // 2. أضفنا كلاس خاص إذا كان هناك خطأ (اختياري للتحكم بالتصميم من CSS)
        className={`auth-input ${error ? 'input-error' : ''}`}
      />

      {isPasswordField && (
        <button
          type="button"
          className="eye-btn"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}

      {/* 3. عرض رسالة الخطأ إذا وجدت */}
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}

// import React, { useState } from 'react';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// import './AuthInput.css';

// export default function AuthInput({
//   type = 'text',
//   name,
//   placeholder,
//   value,
//   onChange,
// }) {
//   const [showPassword, setShowPassword] = useState(false);
//   // حالة إضافية للتحكم في حقل التاريخ عند التركيز
//   const [isFocused, setIsFocused] = useState(false);

//   const isPasswordField = type === 'password';
//   const isDateField = type === 'date';

//   return (
//     <div className="auth-input-wrapper">
//       <input
//         // المنطق الجديد للـ type:
//         // 1. إذا كان كلمة سر، يعتمد على حالة إظهار العين.
//         // 2. إذا كان تاريخ: يظهر كـ 'text' ليسمح بظهور الـ placeholder العربي، 
//         // ويتحول لـ 'date' فقط إذا كان الحقل يحتوي قيمة أو كان المستخدم يكتب فيه (Focused).
//         type={
//           isPasswordField
//             ? showPassword ? 'text' : 'password'
//             : (isDateField && !isFocused && !value) ? 'text' : type
//         }
//         name={name}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//         className="auth-input"
//         // لضمان دعم العربية على مستوى المتصفح
//         dir="rtl"
//       />

//       {isPasswordField && (
//         <button
//           type="button"
//           className="eye-btn"
//           onClick={() => setShowPassword(!showPassword)}
//         >
//           {showPassword ? <FaEyeSlash /> : <FaEye />}
//         </button>
//       )}
//     </div>
//   );
// }