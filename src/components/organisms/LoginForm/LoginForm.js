import React, { useState } from 'react';
import AuthInput from '../../molecules/AuthInput/AuthInput';
import { validateLogin } from '../../../validations/authValidation';

import Button from '../../atoms/Button/Button';
import { Link ,useNavigate} from "react-router-dom";
import { useAuth } from '../../../context/AuthContext'; // استدعاء الشنطة
import './LoginForm.css'

const LoginForm = () => {
  const { login } = useAuth(); // سحب دالة اللوجن من الشنطة
  const navigate = useNavigate(); // دالة التنقل بين الصفحات
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

const [errors, setErrors] = useState({});

  // 2. دالة التعامل مع التغيير (تحديث البيانات ومسح الخطأ عند الكتابة)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // 3. دالة معالجة الإرسال
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("بيانات تسجيل الدخول جاهزة للإرسال:", formData);
     // 1. جلب البيانات التي تم تخزينها عند "تسجيل الحساب"
  const savedUser = JSON.parse(localStorage.getItem("registered_user_test"));

  // 2. التحقق الديناميكي
  if (savedUser && formData.email === savedUser.email && formData.password === savedUser.password) {
    login(savedUser); // نجاح الدخول ببياناتك الخاصة
    navigate("/");
  } else {
    setErrors({ server: "البريد الإلكتروني أو كلمة المرور غير مطابقة لما سجلتِ به!" });
  }

    }
      // هنا ستتم المرحلة الثانية (الربط مع API تسجيل الدخول)
  //     if (formData.password !== "Heba1234") { 
  //     setErrors({ server: "كلمة المرور التي أدخلتها غير صحيحة!" });
  //   } else {
  //     const mockUserData = { 
  //         id: 1, 
  //         name: "Eng. Heba Shurrab", 
  //         email: formData.email,
  //         role: "admin" 
  //       };    
  //       login(mockUserData); // تخزين بيانات المستخدم في الشنطة
  //       navigate("/"); // التنقل إلى صفحة الملف الشخصي
  //     }

  // } else {
  //   setErrors(validationErrors);
  //   }
  };

  return (
    <form className="login-form-inner" onSubmit={handleSubmit} noValidate>
      <div className="inputs-group">
      <AuthInput 
          type="email" 
          name="email"
          placeholder="البريد الإلكتروني" 
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <AuthInput 
          type="password" 
          name="password"
          placeholder="كلمة المرور" 
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
      </div>

      <div className="login-extras">
        {/* <label className="remember-checkbox">
          <input 
            type="checkbox" 
            checked={formData.rememberMe}
            onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
          />
          <span>تذكرني</span>
        </label> */}

       <Link to="/forgot-password" className="forgot-link">
  هل نسيت كلمة المرور؟
    </Link>
      
      </div>
      {/* هاد رح يضل هيك للموك داتا  */}
      {errors.server && <p className="server-error-message">{errors.server}</p>}

      <Button type="submit" className="login-submit-btn">
        تسجيل دخول
      </Button>

      <p className="go-to-signup">
        ليس لديك حساب مسبقاً؟ <a href="/signup">إنشاء حساب</a>
      </p>
    </form>
  );
};

export default LoginForm;