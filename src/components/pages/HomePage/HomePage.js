import React from 'react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page" dir="rtl">
      <section className="hero-section">
        <h1 className="hero-title">أهلاً بك في كنعان</h1>
        <p className="hero-subtitle">
          اكتشف عبق الأرض الفلسطينية من خلال منتجاتنا الأصيلة. 
          نحن نجمع لك أجود ما تنتجه الأيدي الفلسطينية لنضعه بين يديك.
        </p>
        <button className="explore-button">استعرض المنتجات</button>
      </section>

      {/* يمكنك لاحقاً إضافة مكونات أخرى هنا مثل LatestProducts أو FeaturedCategories */}
    </div>
  );
};

export default HomePage;