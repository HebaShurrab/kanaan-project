import React, { useState } from 'react';
import { validateSignup } from '../../../validations/authValidation';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
import SocialIcons from '../../molecules/SocialIcons/SocialIcons';
import Button from '../../atoms/Button/Button';
import AuthInput from '../../molecules/AuthInput/AuthInput';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../../../context/AuthContext'; 
import './SignupForm.css';

export default function SignupForm() {
  const { login } = useAuth(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', 
    phone: '',
    address: '',
    password: '',
    email: '',
    confirmPassword: '',
  });

const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

 const handleSubmit = (e) => {
    e.preventDefault();
    
    // استدعاء الـ validation
    const validationErrors = validateSignup(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      
      const registerRequestBody = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,       
        password: formData.password, 
        address: formData.address,   
      };

      // console.log("إرسال الطلب إلى /auth/register بالبيانات الكاملة:", registerRequestBody);

      localStorage.setItem("registered_user_test", JSON.stringify(registerRequestBody));
      const mockServerResponse = {
        userId: "mock_id_" + Date.now(),
        name: formData.name,
        email: formData.email,
        role: "customer", 
        token: "mock_jwt_token_for_testing_kanaan_platform...",
      };

      login(mockServerResponse);
      navigate("/");
    }
  };

  return (
    <AuthLayout title="تسجيل حساب">
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <AuthInput name="name" placeholder="اسم المستخدم" value={formData.name} onChange={handleChange} error={errors.name} />
          <AuthInput name="phone" placeholder="رقم الهاتف" value={formData.phone} onChange={handleChange} error={errors.phone} />
          <AuthInput name="address" placeholder="العنوان" value={formData.address} onChange={handleChange} error={errors.address} />
          <AuthInput type="password" name="password" placeholder="كلمة السر" value={formData.password} onChange={handleChange} error={errors.password} />
          <AuthInput type="email" name="email" placeholder="البريد الالكتروني" value={formData.email} onChange={handleChange} error={errors.email} />
          <AuthInput type="password" name="confirmPassword" placeholder="تأكيد كلمة المرور" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        </div>

        <div className="signup-btn-wrapper">
          <Button type="submit" variant="primary" className="signup-btn">تسجيل حساب</Button>
        </div>

        <div className="social-login-wrapper">
          <p className="social-login-text">تسجيل الدخول باستخدام</p>
          <SocialIcons onlyAuth={true} />
        </div>
      </form>
    </AuthLayout>
  );
}