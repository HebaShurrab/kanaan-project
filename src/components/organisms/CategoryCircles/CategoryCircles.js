import React, { useEffect, useState } from "react";
import CategoryItem from "../../molecules/CategoryItem/CategoryItem";
import "./CategoryCircles.css";

export default function CategoryCircles() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    {
      id: "food",
      label: "منتجات غذائية",
      image:
        "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&q=75&auto=format",
    },
    {
      id: "skincare",
      label: "عناية بالبشرة",
      image:
        "https://images.unsplash.com/photo-1601612628452-9e99ced43524?w=300&q=75&auto=format",
    },
    {
      id: "crafts",
      label: "حرف يدوية",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=75&auto=format",
    },
    {
      id: "accessories",
      label: "هدايا واكسسوارات",
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=75&auto=format",
    },
  ];

  return (
    <section className="category-section">
      <div className="category-section__glow" />

      <div className="category-section__container">
        {/* Title */}
        <div className={`category-section__header ${visible ? "visible" : ""}`}>
          <h2>اكتشف أجود المنتجات المصنوعة بأيدي غزية</h2>
        </div>

        {/* Grid */}
        <div className="category-section__grid">
          {categories.map((category, index) => (
            <CategoryItem
              key={category.id}
              category={category}
              visible={visible}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}