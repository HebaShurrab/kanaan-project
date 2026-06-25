import './App.css';
import HomePage from './components/pages/HomePage/HomePage'; 
import ProductsPage from './components/pages/ProductsPage/ProductsPage';
import ProductDetails from './components/pages/ProductDetails/ProductDetails';
import AboutPage from './components/pages/AboutPage/AboutPage';
import ContactPage from './components/pages/ContactPage/ContactPage';
import MainLayout from './components/layouts/MainLayout';
import UserProfilePage from './components/pages/UserProfilePage/UserProfile';
import Signup from './components/pages/SignupPage/SignupPage';
import LoginPage from './components/pages/LoginPage/LoginPage';
import ForgotPasswordPage from './components/pages/ForgotPasswordPage/ForgotPasswordPage';
import NewPasswordPage from './components/pages/NewPasswordPage/NewPasswordPage';
import OTPPage from './components/pages/OTPPage/OTPPage';
import CartPage from './components/pages/CartPage/CartPage'; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext'; 
import useScrollToTop from './hooks/ScrollToTop';

import AdminLayout from './components/layouts/AdminLayout/AdminLayout';
import DashboardOverview from './components/pages/AdminPages/DashboardOverview/DashboardOverview';
import CategoryManagement from './components/pages/AdminPages/CategoryManagement/CategoryManagement';
import ProductManagement from './components/pages/AdminPages/ProductManagement/ProductManagement';
import OrderManagement from './components/pages/AdminPages/OrderManagement/OrderManagement';
import CustomerManagement from './components/pages/AdminPages/CustomerManagement/CustomerManagement';

import { Outlet } from 'react-router-dom';
function UserStoreLayout() {
  return (
    <MainLayout>
      <Outlet /> 
    </MainLayout>
  );
}

function AppContent() {
  useScrollToTop(); 

  return (
    <Routes>
      
      <Route element={<UserStoreLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:productId" element={<ProductDetails />} />     
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="/cart" element={<CartPage />} />
      </Route>
      
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<NewPasswordPage />} />
      <Route path="/otp" element={<OTPPage />} />
      
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardOverview />} /> 
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="products" element={<ProductManagement />} />
        <Route path="orders" element={<OrderManagement />} />
        <Route path="customers" element={<CustomerManagement />} />
      </Route>
      
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
