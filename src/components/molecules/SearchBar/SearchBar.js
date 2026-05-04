import React from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onClose }) => {
  return (
    <div className="search-overlay">
      <div className="search-container">
        {/* أيقونة البحث الجانبية */}
        <Search size={24} color="#1f4d1f" />
        
        {/* حقل الإدخال */}
        <input
          type="text"
          className="search-input"
          placeholder="ابحث عن منتجات كنعان الأصيلة..."
          autoFocus
        />

        {/* زر إغلاق البحث */}
        <button onClick={onClose} className="icon-btn-close">
          <X size={28} color="#444" />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;