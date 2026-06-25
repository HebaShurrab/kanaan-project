import React, { useState } from 'react';
import AuthInput from '../../molecules/AuthInput/AuthInput';
import { validateLogin } from '../../../validations/authValidation';
import Button from '../../atoms/Button/Button';
import { Link ,useNavigate} from "react-router-dom";
import { useAuth } from '../../../context/AuthContext'; 
import './LoginForm.css'

const LoginForm = () => {
  const { login } = useAuth(); 
  const navigate = useNavigate(); 
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // console.log("بيانات تسجيل الدخول جاهزة للإرسال:", formData);
      const savedUser = JSON.parse(localStorage.getItem("registered_user_test"));
      if (formData.email === "heba@kanaan.ps" && formData.password === "Heba1234") {
        const mockAdminData = { 
          id: "admin_01", 
          name: "Eng. Heba Shurrab", 
          email: formData.email,
          role: "admin", 
          token: "mock_jwt_admin_token_kanaan_..."
        };    
        
        login(mockAdminData); 
        console.log("تم تسجيل الدخول بصلاحيات: الأدمن (Admin)");
        navigate("/");
        
      } 
      else if (savedUser && formData.email === savedUser.email && formData.password === savedUser.password) {
        
        const mockCustomerData = {
          id: "customer_" + Date.now(),
          name: savedUser.name,
          email: savedUser.email,
          role: "customer", 
          token: "mock_jwt_customer_token_kanaan_..."
        };

        login(mockCustomerData); 
        console.log("تم تسجيل الدخول بصلاحيات: زبون عادي (Customer)");
        navigate("/");

      } else {
        setErrors({ server: "البريد الإلكتروني أو كلمة المرور غير مطابقة للبيانات المسجلة!" });
      }
    }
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
       <Link to="/forgot-password" className="forgot-link">
  هل نسيت كلمة المرور؟
    </Link>
      
      </div>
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