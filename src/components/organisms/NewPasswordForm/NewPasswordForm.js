import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import AuthInput from '../../molecules/AuthInput/AuthInput';
import Button from '../../atoms/Button/Button';
import { validateResetPassword } from '../../../validations/authValidation'; // استدعاء الدالة الجديدة
import './NewPasswordForm.css';

const NewPasswordForm = () => {
  const navigate = useNavigate();
  
  // --- 1. State Management ---
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // --- 2. Logic: دالة معالجة التغيير الموحدة ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({ ...prev, [name]: value }));
    
    // QA Tip: مسح الأخطاء فوراً عند بدء التصحيح لتحسين الـ UX
    if (errors[name] || errors.confirmPassword) {
      setErrors({});
    }
  };

  // --- 2. Logic: دالة الإرسال ---
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // استخدام التحقق المركزي
    const validationErrors = validateResetPassword(passwords);
    setErrors(validationErrors);

    // إذا كان كائن الأخطاء فارغاً (Object.keys(errors).length === 0)
    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);
      
      console.log("إرسال كلمة المرور الجديدة للسيرفر...");
      
      // محاكاة استجابة السيرفر
      setTimeout(() => {
        setIsLoading(false);
        // هنا يمكنك إضافة رسالة نجاح قبل التحويل
        navigate("/login");
      }, 1500);
    }
  };

  return (
    <form className="new-password-inner" onSubmit={handleSubmit} noValidate>
      <div className="reset-icon-wrapper">
        <img src="/assets/22.png" alt="Reset Password" />
      </div>

      <h2 className="new-password-title">إنشاء كلمة مرور جديدة</h2>
      <p className="new-password-desc">
        أدخل كلمة المرور الجديدة أدناه للحفاظ على أمان حسابك في منصة كنعان.
      </p>

      <div className="inputs-container">
        <AuthInput 
          type="password" 
          name="newPassword" // ضروري لعمل handleChange
          placeholder="كلمة المرور الجديدة" 
          value={passwords.newPassword}
          onChange={handleChange}
          error={errors.newPassword} // عرض الخطأ من الملف الموحد
        />
        <AuthInput 
          type="password" 
          name="confirmPassword" 
          placeholder="تأكيد كلمة المرور" 
          value={passwords.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
      </div>

      <Button type="submit" className="update-password-btn" disabled={isLoading}>
        {isLoading ? "جاري التحديث..." : "تحديث كلمة المرور"}
      </Button>

      <button 
        type="button" onClick={() => navigate("/login")}  className="back-to-login-link"
      >
        العودة لتسجيل الدخول
      </button>
    </form>
  );
};

export default NewPasswordForm;