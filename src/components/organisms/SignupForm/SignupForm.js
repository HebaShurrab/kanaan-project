import React, { useState } from 'react';
import { validateSignup } from '../../../validations/authValidation';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
import SocialIcons from '../../molecules/SocialIcons/SocialIcons';
import Button from '../../atoms/Button/Button';
import AuthInput from '../../molecules/AuthInput/AuthInput';
import { useNavigate } from 'react-router-dom'; // 1. للاستخدام في التحويل بعد النجاح
import { useAuth } from '../../../context/AuthContext'; // 2. للوصول للشنطة
import './SignupForm.css';

export default function SignupForm() {
  const { login } = useAuth(); // سحب دالة التسجيل/الدخول من الشنطة
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', // تأكدي من مطابقة الاسم مع الـ input name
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
    
    // استدعاء الـ validation الذي سنقوم بتعديله أيضاً
    const validationErrors = validateSignup(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // لاحظي هنا نرسل البيانات كما هي لأن الأسماء أصبحت مطابقة للـ API
      console.log("إرسال الطلب إلى /auth/register بالبيانات:", formData);

      // const newUser = {
      //   id: Date.now(),
      //   name: formData.name,
      //   email: formData.email,
      //   address: formData.address,
      //   role: "customer" // دور افتراضي لمستخدمي المنصة
      // };

      const registeredUser = {
    email: formData.email,
    password: formData.password,
    name: formData.name
  };
localStorage.setItem("registered_user_test", JSON.stringify(registeredUser));
      // 4. تسجيل دخول المستخدم تلقائياً بعد إنشاء الحساب
      login(registeredUser);

      // 5. توجيه المستخدم للصفحة الرئيسية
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