import React, { useState } from 'react';
import { ShoppingCart, Eye } from "lucide-react"; 
import { useNavigate } from 'react-router-dom'; 
import Button from '../../atoms/Button/Button';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, onViewProduct }) => {
  const [added, setAdded] = useState(false);
  const navigate = useNavigate(); 

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

const handleView = () => {
  navigate(`/product/${product._id}`); 
  if (onViewProduct) {
    onViewProduct(product);
  }
};
  return (
    <article className="product-card" dir="rtl">
      
      <div className="image-container cursor-pointer" onClick={handleView}>
        <img 
          src={(product.images && product.images.length > 0) ? product.images[0] : "assets/h-st-tray.png"} 
          alt={product.name} 
          loading="lazy" 
        />
      </div>

      <div className="card-content">
        <h3 onClick={handleView} className="cursor-pointer hover:text-[#2a6c2d] transition-colors">
          {product.name}
        </h3>
        
        <div className="card-price-row">
          <span className="price">{((product.price || 0) / 100).toFixed(2)} ₪</span>
        </div>
        
        <div className="card-footer-buttons">
          <Button 
            variant="secondary" 
            onClick={handleView}
            className="view-product-btn"
          >
            <Eye size={16} />
            <span>عرض المنتج</span>
          </Button>

          <Button 
            variant={added ? 'success' : 'primary'} 
            onClick={handleAdd}
            className="add-to-cart-btn"
          >
            <ShoppingCart size={16} />
            <span>{added ? "أُضيف ✓" : "السلة"}</span>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;