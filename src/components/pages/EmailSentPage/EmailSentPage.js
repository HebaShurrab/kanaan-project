import React from 'react';
// import AuthLayout from '../../components/layouts/AuthLayout';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
// import EmailSentConfirmation from '../../components/organisms/EmailSentConfirmation';
import EmailSentConfirmation from '../../organisms/EmailSentConfirmation/EmailSentConfirmation';

const EmailSentPage = () => {
  return (
    <AuthLayout>
      <EmailSentConfirmation />
    </AuthLayout>
  );
};

export default EmailSentPage;