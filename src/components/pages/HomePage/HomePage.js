import React from 'react';
import './HomePage.css';
import HeroSection from '../../organisms/HeroSection/HeroSection';
import TrustBadges from '../../organisms/TrustBadges/TrustBadges';

const HomePage = () => {
  return (
    <div className="home-page" dir="rtl">
      <HeroSection />
      <TrustBadges />

      {/* يمكنك لاحقاً إضافة مكونات أخرى هنا مثل LatestProducts أو FeaturedCategories */}
    </div>
  );
};

export default HomePage;