import React from 'react';
import { Truck, HandHeart, MapPin, BadgeCheck } from "lucide-react";
import TrustCard from '../../molecules/TrustCard/TrustCard';
import './TrustBadges.css';

export default function TrustBadges() {
  const badges = [
    { icon: <HandHeart size={32} color="#1f4d1f" />, text: "دعم للأسر المنتجة" },
    { icon: <Truck size={32} color="#1f4d1f" />, text: "توصيل داخل غزة" },
    { icon: <MapPin size={32} color="#1f4d1f" />, text: "منتجات محلية ١٠٠٪" },
    { icon: <BadgeCheck size={32} color="#1f4d1f" />, text: "جودة مضمونة" },
  ];

  return (
    <section className="trust-badges-section">
      <div className="trust-badges-container">
        {badges.map((badge, index) => (
          <TrustCard key={index} icon={badge.icon} text={badge.text} />
        ))}
      </div>
    </section>
  );
}