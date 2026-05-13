// // import logo from './logo.svg';
// import './App.css';
// import HomePage from './components/pages/HomePage/HomePage'; 
// import MainLayout from './components/layouts/MainLayout';
// import Signup from './components/pages/SignupPage/SignupPage';
// import LoginPage from './components/pages/LoginPage/LoginPage';
// import ForgotPasswordPage from './components/pages/ForgotPasswordPage/ForgotPasswordPage';
// import NewPasswordPage from './components/pages/NewPasswordPage/NewPasswordPage';
// // import EmailSentConfirmation from './components/organisms/EmailSentConfirmation/EmailSentConfirmation';
// // import EmailSentPage from './components/pages/EmailSentPage/EmailSentPage';
// import OTPPage from './components/pages/OTPPage/OTPPage';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import {AuthProvider} from './context/AuthContext'

// function App() {
//   const [cartCount, setCartCount] = useState(0);
//   // const [isLoggedIn] = useState(false);

//   const handleAddToCart = () => {
//     setCartCount(prev => prev + 1);
//   };
//   return (
//    <Router>
//     <AuthProvider>

//       <MainLayout cartCount={cartCount} >
//         <Routes>
//           <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
//        {/* <Route path="/login" element={<LoginPage />} /> */}
//        <Route path="/profile" element={<div style={{padding: "100px"}}>صفحة الشخصية قيد الإنشاء 🏗️</div>} />
//        <Route path="/cart" element={<div style={{padding: "100px"}}>صفحة السلة قيد الإنشاء 🏗️</div>} />


//         </Routes>
//       </MainLayout>
//       <Routes>
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/forgot-password" element={<ForgotPasswordPage />} />
//         <Route path="/reset-password" element={<NewPasswordPage />} />
// <Route path="/otp" element={<OTPPage />} />
//       </Routes>
//     </AuthProvider>
//     </Router>
//   );
// }

// export default App;

import './App.css';
import HomePage from './components/pages/HomePage/HomePage'; 
import MainLayout from './components/layouts/MainLayout';
import Signup from './components/pages/SignupPage/SignupPage';
import LoginPage from './components/pages/LoginPage/LoginPage';
import ForgotPasswordPage from './components/pages/ForgotPasswordPage/ForgotPasswordPage';
import NewPasswordPage from './components/pages/NewPasswordPage/NewPasswordPage';
import OTPPage from './components/pages/OTPPage/OTPPage';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { AuthProvider } from './context/AuthContext';

// مكون فرعي للتحكم في عرض الـ Layout
function AppContent({ cartCount, handleAddToCart }) {
  const location = useLocation();
  
  // المسارات التي لا نريد إظهار النافبار والفوتر فيها
  const noLayoutRoutes = ['/signup', '/login', '/forgot-password', '/reset-password', '/otp'];
  const showLayout = !noLayoutRoutes.includes(location.pathname);

  const routes = (
    <Routes>
      <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<NewPasswordPage />} />
      <Route path="/otp" element={<OTPPage />} />
      <Route path="/profile" element={<div style={{padding: "100px"}}>صفحة الشخصية قيد الإنشاء 🏗️</div>} />
      <Route path="/cart" element={<div style={{padding: "100px"}}>صفحة السلة قيد الإنشاء 🏗️</div>} />
    </Routes>
  );

  // إذا كانت الصفحة تتطلب Layout، نغلف الرووتس بـ MainLayout
  return showLayout ? (
    <MainLayout cartCount={cartCount}>{routes}</MainLayout>
  ) : (
    <>{routes}</>
  );
}

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <Router>
      <AuthProvider>
        <AppContent cartCount={cartCount} handleAddToCart={handleAddToCart} />
      </AuthProvider>
    </Router>
  );
}

export default App;
