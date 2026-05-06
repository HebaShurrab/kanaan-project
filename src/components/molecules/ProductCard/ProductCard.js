// src/components/molecules/ProductCard/ProductCard.js
import React, { useState } from 'react';
import {  Star, ShoppingCart } from "lucide-react";
import Button from '../../atoms/Button/Button';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const [added, setAdded] = useState(false);
//   const [liked, setLiked] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="product-card">
      <div className="image-container">
        <img src={product.image} alt={product.name} loading="lazy" />
        {/* <button className="wishlist-btn" onClick={() => setLiked(!liked)}>
          <Heart size={16} fill={liked ? "#e05555" : "none"} color={liked ? "#e05555" : "#888"} />
        </button> */}
      </div>

      <div className="card-content">
        <h3>{product.name}</h3>
        <div className="rating">
          <Star size={12} fill="#f5b942" color="#f5b942" />
          <span>{product.rating} ({product.reviews})</span>
        </div>
        <div className="card-footer">
          <span className="price">{product.price}₪</span>
          <Button 
            variant={added ? 'success' : 'primary'} 
            onClick={handleAdd}
            className="add-to-cart-btn"
          >
            <ShoppingCart size={18} />
            {added ? "أُضيف ✓" : "أضف للسلة"}
          </Button>
        </div>
      </div>
    </article>
  );
};
export default ProductCard;