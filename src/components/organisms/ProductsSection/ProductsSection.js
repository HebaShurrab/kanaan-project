
import React, { useState } from 'react';
import ProductCard from '../../molecules/ProductCard/ProductCard';
import Button from '../../atoms/Button/Button';
import {  Package, Utensils, Gem ,Shirt,Spool} from "lucide-react";
import './ProductsSection.css';

// بيانات المنتجات (ممكن لاحقًا تتحول API)
const PRODUCTS = [
  { id: 1, name: "سوار تراثي مطرز",       price: 45,  category: "accessories", rating: 4.8, reviews: 24,
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&q=75&auto=format" },
  { id: 2, name: "حقيبة تطريز فلسطيني",   price: 120, category: "crafts",      rating: 4.9, reviews: 38,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=75&auto=format" },
  { id: 3, name: "زيت زيتون بكر",          price: 85,  category: "food",        rating: 5.0, reviews: 61,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=75&auto=format" },
  { id: 4, name: "صابون النابلسي",         price: 30,  category: "skincare",    rating: 4.7, reviews: 45,
    image: "https://images.unsplash.com/photo-1601612628452-9e99ced43524?w=400&q=75&auto=format" },
  { id: 5, name: "معمول بالتمر",           price: 55,  category: "food",        rating: 4.6, reviews: 19,
    image: "https://images.unsplash.com/photo-1590080874088-eec64895b423?w=400&q=75&auto=format" },
  { id: 6, name: "ثوب تطريز تقليدي",      price: 320, category: "crafts",      rating: 4.9, reviews: 12,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75&auto=format" },
  { id: 7, name: "طحينة سمسم",            price: 40,  category: "food",        rating: 4.8, reviews: 33,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=75&auto=format" },
  { id: 8, name: "عسل السدر الفلسطيني",  price: 150, category: "food",        rating: 5.0, reviews: 27,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=75&auto=format" },
];
const CATEGORIES = [
  { id: "all", label: "الكل", icon: <Package size={20} /> },
  { id: "food", label: "منتجات غذائية", icon: <Utensils size={20} /> },
  // { id: "skincare", label: "عناية بالبشرة", icon: <Sparkles size={20} /> },
  { id: "crafts", label: "حرف يدوية و أدوات", icon: <Spool size={20} /> },
  { id: "accessories", label: " اكسسوارات", icon: <Gem size={20} /> },
  { id: "clothing", label: "ملابس", icon: <Shirt size={20} /> },
];

export default function ProductsSection({ onAddToCart }) {
  const [active, setActive] = useState("all");

  const filtered = active === "all" 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.category === active);

  return (
    <section className="products-section" id="products">
      <div className="container">
        <header className="section-header">
          <h2>كل منتج حكاية... اكتشف جمال المنتجات الفلسطينية</h2>
        </header>

        <nav className="filter-nav">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id} variant={active === cat.id ? 'primary' : 'outline'}
              onClick={() => setActive(cat.id)}
            >
              {cat.icon} {cat.label}
            </Button>
          ))}
        </nav>

        <div className="products-grid">
          {filtered.map(product => (
            <ProductCard 
              key={product.id} product={product} onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}