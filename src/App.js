// import logo from './logo.svg';
import './App.css';
import HomePage from './components/pages/HomePage/HomePage'; 
import MainLayout from './components/layouts/MainLayout';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn] = useState(false);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };
  return (
   <Router>
      <MainLayout cartCount={cartCount} isLoggedIn={isLoggedIn}>
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
       <Route path="/login" element={<div style={{padding: "100px"}}>صفحة تسجيل الدخول قيد الإنشاء 🏗️</div>} />
  <Route path="/signup" element={<div style={{padding: "100px"}}>صفحة إنشاء حساب قيد الإنشاء 🏗️</div>} />
  <Route path="/profile" element={<div style={{padding: "100px"}}>صفحة الشخصية قيد الإنشاء 🏗️</div>} />
  <Route path="/cart" element={<div style={{padding: "100px"}}>صفحة السلة قيد الإنشاء 🏗️</div>} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
