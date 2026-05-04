// import logo from './logo.svg';
import './App.css';
import HomePage from './components/pages/HomePage/HomePage'; // تأكد من المسار حسب مجلداتك
import MainLayout from './components/layouts/MainLayout';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  return (
   <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/products" element={<ProductsPage />} /> */}
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
