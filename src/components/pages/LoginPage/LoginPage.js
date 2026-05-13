import React from 'react';
// import AuthLayout from '../../components/layouts/AuthLayout'; // تأكد من المسار الصحيح
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
// import LoginForm from '../../components/organisms/LoginForm';
import LoginForm from '../../organisms/LoginForm/LoginForm';

const LoginPage = () => {
  return (
    <AuthLayout title="تسجيل دخول">
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;