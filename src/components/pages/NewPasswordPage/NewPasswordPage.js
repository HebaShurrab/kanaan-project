import React from 'react';
// import AuthLayout from '../../components/layouts/AuthLayout';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
// import NewPasswordForm from '../../components/organisms/NewPasswordForm';
import NewPasswordForm from '../../organisms/NewPasswordForm/NewPasswordForm';

const NewPasswordPage = () => {
  return (
    <AuthLayout>
      <NewPasswordForm />
    </AuthLayout>
  );
};

export default NewPasswordPage;